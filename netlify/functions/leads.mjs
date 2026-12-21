// Formulario de contacto de la landing en Netlify: guarda cada interesado en Supabase
// (tabla landing.leads, se crea sola). En local lo atiende serve.mjs.
//
// Variables en Netlify (Site configuration → Environment variables):
//   LANDING_DATABASE_URL       postgresql://usuario@host:5432/postgres?sslmode=require (sin contraseña)
//   LANDING_DATABASE_PASSWORD  contraseña de la base

import pg from "pg";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = 300; // largo máximo por campo de texto

let pool;
let ready;

function db() {
  if (!pool) {
    const { LANDING_DATABASE_URL: raw, LANDING_DATABASE_PASSWORD: password } = process.env;
    if (!raw || !password) throw new Error("Faltan LANDING_DATABASE_URL o LANDING_DATABASE_PASSWORD");
    const url = new URL(raw);
    const ssl = url.searchParams.get("sslmode") !== "disable";
    url.searchParams.delete("sslmode");
    url.password = encodeURIComponent(password);
    pool = new pg.Pool({ connectionString: url.toString(), ssl: ssl && { rejectUnauthorized: false }, max: 1 });
    ready = pool.query(`
      CREATE SCHEMA IF NOT EXISTS landing;
      REVOKE ALL ON SCHEMA landing FROM PUBLIC;
      CREATE TABLE IF NOT EXISTS landing.leads (
        id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        nombre      text NOT NULL,
        correo      text NOT NULL,
        empresa     text NOT NULL,
        cargo       text,
        modalidad   text,
        modulos     text[] NOT NULL DEFAULT '{}',
        origen      text,
        ip          text,
        recibido_en timestamptz NOT NULL DEFAULT now()
      );
    `);
  }
  return ready.then(() => pool);
}

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

const text = (v) => String(v ?? "").trim().slice(0, MAX);

export default async (req, context) => {
  if (req.method !== "POST") return json(405, { ok: false, error: "method_not_allowed" });
  let data;
  try {
    data = await req.json();
  } catch {
    return json(400, { ok: false, error: "bad_request" });
  }
  // Campo trampa: los bots lo llenan, las personas no lo ven.
  if (data.sitio) return json(200, { ok: true });

  const lead = {
    nombre: text(data.nombre),
    correo: text(data.correo).toLowerCase(),
    empresa: text(data.empresa),
    cargo: text(data.cargo) || null,
    modalidad: text(data.modalidad) || null,
    modulos: Array.isArray(data.modulos) ? data.modulos.map(text).filter(Boolean).slice(0, 10) : [],
    origen: text(data.origen) || "landing",
  };
  if (!lead.nombre || !lead.empresa || !EMAIL.test(lead.correo) || !data.privacidad) {
    return json(400, { ok: false, error: "invalid" });
  }

  try {
    const client = await db();
    await client.query(
      `INSERT INTO landing.leads (nombre, correo, empresa, cargo, modalidad, modulos, origen, ip)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [lead.nombre, lead.correo, lead.empresa, lead.cargo, lead.modalidad, lead.modulos, lead.origen, context?.ip ?? null],
    );
    return json(200, { ok: true });
  } catch (err) {
    console.error("No se pudo guardar el interesado:", err.message);
    return json(500, { ok: false, error: "server_error" });
  }
};

