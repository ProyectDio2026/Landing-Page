import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Compilación de Angular con las páginas prerenderizadas (npm run build).
const root = path.join(__dirname, "dist", "landing", "browser");
const dataDir = process.env.DATA_DIR || path.join(__dirname, "data");
const leadsFile = path.join(dataDir, "leads.jsonl");
const port = Number(process.env.PORT || 4173);
const hits = new Map();

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".png": "image/png",
};

const routes = {
  "/": "/index.html",
  "/privacidad": "/privacidad/index.html",
  "/privacidad.html": "/privacidad/index.html",
  "/gracias": "/gracias/index.html",
  "/gracias.html": "/gracias/index.html",
};
const notFoundPage = path.join(root, "404", "index.html");

if (!fs.existsSync(path.join(root, "index.html"))) {
  console.error("No hay compilación de la landing. Ejecuta primero: npm run build");
  process.exit(1);
}

function send(res, status, body, type = "text/plain; charset=utf-8", extra = {}) {
  res.writeHead(status, {
    ...extra,
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  res.end(body);
}

function limited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 8) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 20_000) {
        reject(new Error("too_large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  if (req.method === "POST" && url.pathname === "/api/leads") {
    const ip = req.socket.remoteAddress || "unknown";
    if (limited(ip)) {
      send(res, 429, JSON.stringify({ ok: false, error: "rate_limited" }), mime[".json"]);
      return;
    }
    try {
      const raw = await readBody(req);
      const data = JSON.parse(raw || "{}");
      if (data.sitio) {
        send(res, 200, JSON.stringify({ ok: true }), mime[".json"]);
        return;
      }
      const required = ["nombre", "empresa", "correo"];
      if (required.some((key) => !String(data[key] || "").trim()) || !data.privacidad) {
        send(res, 400, JSON.stringify({ ok: false, error: "invalid" }), mime[".json"]);
        return;
      }
      fs.mkdirSync(dataDir, { recursive: true });
      const record = {
        ...data,
        sitio: undefined,
        ip,
        receivedAt: new Date().toISOString(),
      };
      fs.appendFileSync(leadsFile, `${JSON.stringify(record)}\n`, "utf8");
      send(res, 200, JSON.stringify({ ok: true }), mime[".json"]);
    } catch {
      send(res, 400, JSON.stringify({ ok: false, error: "bad_request" }), mime[".json"]);
    }
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method not allowed");
    return;
  }

  let pathname = decodeURIComponent(url.pathname);
  pathname = routes[pathname] || pathname;
  const filePath = path.normalize(path.join(root, pathname));
  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err || pathname.endsWith("/")) {
      fs.readFile(notFoundPage, (missingErr, notFound) => {
        if (missingErr) {
          send(res, 404, "Not found");
          return;
        }
        send(res, 404, notFound, mime[".html"]);
      });
      return;
    }
    const type = mime[path.extname(filePath)] || "application/octet-stream";
    // Los archivos con hash en el nombre nunca cambian: caché de un año.
    const hashed = /-[A-Z0-9]{8}\.(js|css|woff2?)$/.test(filePath);
    const cache = hashed ? "public, max-age=31536000, immutable" : "no-cache";
    send(res, 200, content, type, { "Cache-Control": cache });
  });
});

server.listen(port, () => {
  console.log(`Landing Dio en http://localhost:${port}`);
});
