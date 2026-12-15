import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const hash = (password, salt) => scryptSync(password, salt, 64);
const random = () => randomBytes(32).toString("hex");
const roles = ["administracion", "consulta"];
const amount = (x) => Number.isSafeInteger(x) && x > 0 && x < 100000000;
const date = (x) =>
  typeof x === "string" &&
  /^\d{4}-\d\d-\d\d$/.test(x) &&
  Number.isFinite(Date.parse(x)) &&
  new Date(x).toISOString().slice(0, 10) === x;
const time = (x) =>
  typeof x === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
const text = (x, n = 55) =>
  typeof x === "string" && x.trim().length > 0 && x.length <= n;
const unique = (a) => new Set(a).size === a.length;
function validate(db) {
  try {
    const { members, visits, payments, classes, fees, planNames, removedMembers = [] } = db;
    const nameKey = (s) => s.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (
      ![members, visits, payments, classes, fees, removedMembers].every(Array.isArray) ||
      !fees.every(amount) ||
      (planNames === undefined ? fees.length !== 3 :
        !Array.isArray(planNames) || planNames.length < 1 || planNames.length > 50 ||
        planNames.length !== fees.length || !planNames.every((n) => text(n, 45)) ||
        !unique(planNames.map(nameKey)))
    )
      return false;
    const ids = new Set([...members, ...removedMembers].map((m) => m.id));
    return (
      ids.size === members.length + removedMembers.length &&
      removedMembers.every((m) => Number.isSafeInteger(m.id) && m.id > 0 && text(m.name)) &&
      members.every(
        (m) =>
          Number.isSafeInteger(m.id) &&
          m.id > 0 &&
          text(m.name) &&
          (m.archived === undefined || typeof m.archived === "boolean") &&
          typeof m.phone === "string" &&
          m.phone.length <= 22 &&
          date(m.end) &&
          Number.isInteger(m.plan) && m.plan >= 0 && m.plan < fees.length,
      ) &&
      unique(visits.map((v) => v.id + "-" + v.day)) &&
      visits.every((v) => ids.has(v.id) && date(v.day) && time(v.time) &&
        (v.plan === undefined || text(v.plan, 45))) &&
      payments.every(
        (p) =>
          ids.has(p.id) &&
          date(p.day) &&
          date(p.end) &&
          amount(p.amount) &&
          ["Efectivo", "Transferencia", "Tarjeta"].includes(p.method),
      ) &&
      unique(classes.map((c) => c.id)) &&
      unique(classes.map((c) => c.day + " " + c.time)) &&
      classes.every(
        (c) =>
          Number.isSafeInteger(c.id) &&
          date(c.day) &&
          time(c.time) &&
          text(c.name, 40) &&
          text(c.coach, 40) &&
          amount(c.cap) &&
          c.cap <= 200 &&
          Array.isArray(c.ids) &&
          c.ids.length <= c.cap &&
          unique(c.ids) &&
          c.ids.every((i) => ids.has(i)),
      )
    );
  } catch {
    return false;
  }
}
export function start({ path, admin, viewer, port = 3100 }) {
  if (
    !admin ||
    admin.length < 14 ||
    (viewer && (viewer.length < 14 || viewer === admin))
  )
    throw Error(
      "Definí SUMMA_ADMIN con al menos 14 caracteres. SUMMA_CONSULTA es opcional y debe ser distinta y de al menos 14 caracteres.",
    );
  const passwords = [admin, viewer].map((password) => {
    const salt = random();
    return { salt, value: hash(password || random(), salt) };
  });
  const sessions = new Map();
  const sql = new DatabaseSync(path);
  sql.exec(
    "PRAGMA busy_timeout=3000;CREATE TABLE IF NOT EXISTS estado (id INTEGER PRIMARY KEY CHECK(id=1),revision INTEGER NOT NULL,datos TEXT NOT NULL); CREATE TABLE IF NOT EXISTS registro (revision INTEGER PRIMARY KEY, cuenta TEXT NOT NULL, fecha TEXT DEFAULT CURRENT_TIMESTAMP);",
  );
  sql.prepare("INSERT OR IGNORE INTO estado VALUES (1,0,?)").run(
    JSON.stringify({
      fees: [27000, 25000, 34000],
      members: [],
      visits: [],
      classes: [],
      payments: [],
    }),
  );
  const read = sql.prepare("SELECT revision,datos FROM estado WHERE id=1");
  const update = sql.prepare(
    "UPDATE estado SET revision=revision+1,datos=? WHERE id=1 AND revision=?",
  );
  const audit = sql.prepare(
    "INSERT INTO registro(revision,cuenta) VALUES (?,?)",
  );
  const mime = {
    css: "text/css",
    js: "text/javascript",
    jpg: "image/jpeg",
    woff2: "font/woff2",
  };
  let failures = [];
  const server = createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; frame-ancestors 'none'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'",
    );
    const send = (code, data = "", type = "application/json") => {
      res.writeHead(code, { "Content-Type": type });
      res.end(
        Buffer.isBuffer(data) || typeof data === "string"
          ? data
          : JSON.stringify(data),
      );
    };
    const redirect = () => {
      res.writeHead(303, { Location: "/" });
      res.end();
    };
    const host = "127.0.0.1:" + server.address().port;
    if (
      req.headers.host !== host ||
      (req.method !== "GET" && req.headers.origin !== "http://" + host)
    )
      return send(403);
    const token = req.headers.cookie?.match(
      /(?:^|;\s*)summa=([a-f0-9]{64})(?:;|$)/,
    )?.[1];
    const now = Date.now();
    for (const [t, s] of sessions) if (s.until <= now) sessions.delete(t);
    const account = sessions.get(token)?.role;
    const url = req.url.split("?", 1)[0];
    try {
      if (req.method === "GET") {
        if (url === "/") {
          let html = readFileSync(
            join(root, account ? "index.html" : "privado/login.html"),
            "utf8",
          );
          if (account) html = html.replace("<html ", '<html data-privado="1" ');
          return send(200, html, "text/html; charset=utf-8");
        }
        if (url === "/api/state")
          return account ? send(200, { account, ...read.get() }) : send(401);
        if (
          url === "/style.css" ||
          url === "/app.js" ||
          /^\/assets\/[\w-]+\.(jpg|woff2)$/.test(url)
        )
          return send(
            200,
            readFileSync(join(root, url)),
            mime[url.split(".").pop()],
          );
        return send(404);
      }
      if (req.method === "POST" && url === "/logout") {
        sessions.delete(token);
        res.setHeader(
          "Set-Cookie",
          "summa=; HttpOnly; Path=/; SameSite=Strict; Max-Age=0",
        );
        return redirect();
      }
      const login = req.method === "POST" && url === "/login";
      if (
        !login &&
        (!account ||
          account !== "administracion" ||
          url !== "/api/state" ||
          req.method !== "PUT")
      )
        return send(403);
      let chunks = [],
        size = 0;
      for await (const buf of req) {
        size += buf.length;
        if (size > (login ? 4096 : 4000000)) return send(413);
        chunks.push(buf);
      }
      const body = Buffer.concat(chunks).toString();
      if (login) {
        failures = failures.filter((t) => now - t < 60000);
        if (failures.length >= 8)
          return send(
            429,
            "Esperá un minuto antes de volver a intentar.",
            "text/plain; charset=utf-8",
          );
        const form = new URLSearchParams(body),
          role = form.get("role"),
          user = passwords[roles.indexOf(role)];
        if (
          !user ||
          !timingSafeEqual(
            hash(form.get("password") || "", user.salt),
            user.value,
          )
        ) {
          failures.push(now);
          return send(
            401,
            "Datos incorrectos. Volvé para reintentar.",
            "text/plain; charset=utf-8",
          );
        }
        const id = random();
        sessions.delete(token);
        sessions.set(id, { role, until: now + 8 * 3600000 });
        res.setHeader(
          "Set-Cookie",
          "summa=" + id + "; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800",
        );
        return redirect();
      }
      if (!req.headers["content-type"]?.startsWith("application/json"))
        return send(415);
      const { db, revision } = JSON.parse(body);
      if (!Number.isSafeInteger(revision) || !validate(db)) return send(422);
      sql.exec("BEGIN IMMEDIATE");
      try {
        if (!update.run(JSON.stringify(db), revision).changes) {
          sql.exec("ROLLBACK");
          return send(409);
        }
        audit.run(revision + 1, account);
        sql.exec("COMMIT");
      } catch (e) {
        sql.exec("ROLLBACK");
        throw e;
      }
      send(200, { revision: revision + 1 });
    } catch (e) {
      send(e instanceof SyntaxError ? 400 : 500);
    }
  });
  server.once("close", () => sql.close());
  return server.listen(port, "127.0.0.1");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.umask(0o077);
  const server = start({
    path: process.env.SUMMA_DB || join(root, "privado/summa.sqlite"),
    admin: process.env.SUMMA_ADMIN,
    viewer: process.env.SUMMA_CONSULTA,
  });
  server.on("listening", () =>
    console.log("Summa privado en http://127.0.0.1:3100"),
  );
}
