import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "site");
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
};

const routes = {
  "/": "/index.html",
  "/privacidad": "/privacidad.html",
  "/gracias": "/gracias.html",
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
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
    if (err) {
      fs.readFile(path.join(root, "404.html"), (missingErr, notFound) => {
        if (missingErr) {
          send(res, 404, "Not found");
          return;
        }
        send(res, 404, notFound, mime[".html"]);
      });
      return;
    }
    const type = mime[path.extname(filePath)] || "application/octet-stream";
    send(res, 200, content, type);
  });
});

server.listen(port, () => {
  console.log(`Landing Dio en http://localhost:${port}`);
});
