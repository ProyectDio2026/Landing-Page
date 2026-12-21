import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const port = 4174;
const base = `http://127.0.0.1:${port}`;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "dio-landing-leads-"));
const leadsFile = path.join(dataDir, "leads.jsonl");

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const response = await fetch(`${base}/`);
      if (response.ok) return;
    } catch {
      // Retry until the local server accepts connections.
    }
    await wait(150);
  }
  throw new Error("El servidor de la landing no respondió");
}

async function expectPage(pathname, snippet) {
  const response = await fetch(`${base}${pathname}`);
  const body = await response.text();
  if (!response.ok) {
    throw new Error(`${pathname} respondió ${response.status}`);
  }
  if (!body.includes(snippet)) {
    throw new Error(`${pathname} no contiene: ${snippet}`);
  }
}

const child = spawn(process.execPath, ["serve.mjs"], {
  cwd: root,
  env: { ...process.env, PORT: String(port), DATA_DIR: dataDir },
  stdio: ["ignore", "pipe", "pipe"],
});

let failed = false;

try {
  await waitForServer();
  await expectPage("/", "Sistemas EAS que escalan");
  await expectPage("/", "Ingresar al portal");
  await expectPage("/privacidad", "Política de tratamiento de datos personales");
  await expectPage("/gracias", "Solicitud recibida");
  await expectPage("/robots.txt", "Disallow: /gracias");
  await expectPage("/sitemap.xml", "/privacidad");

  const missing = await fetch(`${base}/no-existe`);
  const missingBody = await missing.text();
  if (missing.status !== 404 || !missingBody.includes("Esta página no existe")) {
    throw new Error("La ruta desconocida no devolvió la página 404");
  }

  const invalid = await fetch(`${base}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: "Prueba" }),
  });
  if (invalid.status !== 400) {
    throw new Error("El lead incompleto no fue rechazado");
  }

  const before = fs.existsSync(leadsFile) ? fs.readFileSync(leadsFile, "utf8") : "";
  const created = await fetch(`${base}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: "Lead de prueba",
      correo: "lead@dio.test",
      empresa: "DIO QA",
      cargo: "Operaciones",
      modulos: ["ERP", "HCM"],
      modalidad: "gradual",
      privacidad: true,
      origen: "smoke-test",
    }),
  });
  const createdBody = await created.json();
  if (!created.ok || createdBody.ok !== true) {
    throw new Error("El lead válido no se registró");
  }
  const after = fs.readFileSync(leadsFile, "utf8");
  if (!after.includes("Lead de prueba") || after === before) {
    throw new Error("El lead no quedó escrito en data/leads.jsonl");
  }

  console.log("Smoke test de la landing: ok");
} catch (error) {
  failed = true;
  console.error(error instanceof Error ? error.message : error);
} finally {
  child.kill();
  fs.rmSync(dataDir, { recursive: true, force: true });
}

process.exit(failed ? 1 : 0);
