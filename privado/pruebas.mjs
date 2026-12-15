import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { start } from "./servidor.mjs";
test("Sesiones, roles, datos, control de versiones y salida", async (t) => {
  const admin = randomBytes(30).toString("hex"),
    viewer = randomBytes(30).toString("hex");
  const server = start({ path: ":memory:", port: 0, admin, viewer });
  t.after(() => server.close());
  await once(server, "listening");
  const origin = "http://127.0.0.1:" + server.address().port;
  const call = (url, method = "GET", cookie = "", body, headers = {}) =>
    fetch(origin + url, {
      method,
      redirect: "manual",
      headers: { origin, cookie, ...headers },
      body,
    });
  const login = async (role, password) => {
    const r = await call(
      "/login",
      "POST",
      "",
      new URLSearchParams({ role, password }),
    );
    assert.equal(r.status, 303);
    return r.headers.get("set-cookie").split(";")[0];
  };
  assert.equal((await call("/api/state")).status, 401);
  assert.equal((await call("/privado/summa.sqlite")).status, 404);
  const a = await login("administracion", admin),
    v = await login("consulta", viewer);
  assert.match(
    await (await call("/app.js")).text(),
    /function start\(remote\)/,
  );
  assert.match(await (await call("/", "GET", a)).text(), /data-privado/);
  const { datos, revision } = await (await call("/api/state", "GET", a)).json();
  const db = JSON.parse(datos);
  const put = async (cookie, db) =>
    (
      await call(
        "/api/state",
        "PUT",
        cookie,
        JSON.stringify({ db, revision }),
        { "Content-Type": "application/json" },
      )
    ).status;
  assert.equal(await put(a, { members: [] }), 422);
  db.members.push({
    id: 101,
    name: "Ejemplo",
    phone: "",
    end: "2026-12-14",
    plan: 0,
    archived: false,
  });
  assert.equal(await put(v, db), 403);
  assert.equal(await put(a, db), 200);
  assert.equal(await put(a, db), 409);
  const read = await (await call("/api/state", "GET", v)).json();
  assert.deepEqual(JSON.parse(read.datos), db);
  assert.equal((await call("/logout", "POST", a)).status, 303);
  assert.equal((await call("/api/state", "GET", a)).status, 401);
});

test("Acepta planes nuevos y conserva el historial tras una baja", async (t) => {
  const password = randomBytes(20).toString("hex");
  const server = start({ path: ":memory:", port: 0, admin: password });
  t.after(() => server.close());
  await once(server, "listening");
  const origin = "http://127.0.0.1:" + server.address().port;
  const login = await fetch(origin + "/login", {
    method: "POST", redirect: "manual", headers: { origin },
    body: new URLSearchParams({ role: "administracion", password }),
  });
  assert.equal(login.status, 303);
  const cookie = login.headers.get("set-cookie").split(";")[0];
  const get = async () => (await fetch(origin + "/api/state", { headers: { cookie } })).json();
  const put = ({ db, revision }) => fetch(origin + "/api/state", {
    method: "PUT", headers: { origin, cookie, "Content-Type": "application/json" },
    body: JSON.stringify({ db, revision }),
  });
  const first = await get(), db = JSON.parse(first.datos);
  db.planNames = ["Musculación", "Clases", "Pase libre", "Prueba"];
  db.fees.push(15000);
  db.members.push({ id: 101, plan: 3, name: "Socio ficticio", phone: "", end: "2099-12-31" });
  db.visits.push({ id: 101, day: "2026-12-15", time: "09:00", plan: "Prueba" });
  db.payments.push({ id: 101, day: "2026-12-15", end: "2099-12-31", method: "Efectivo", amount: 15000 });
  assert.equal((await put({ db, revision: first.revision })).status, 200);
  const revision = first.revision + 1;
  db.planNames[3] = "MUSCULACION";
  assert.equal((await put({ db, revision })).status, 422);
  db.planNames[3] = "Otro nombre";
  db.removedMembers = [{ id: 101, name: "Socio ficticio" }];
  db.members.length = 0;
  assert.equal((await put({ db, revision })).status, 200);
  const stored = JSON.parse((await get()).datos);
  assert.equal(stored.visits[0].plan, "Prueba");
  assert.equal(stored.payments.length, 1);
  assert.equal(stored.members.length, 0);
  assert.equal(stored.removedMembers[0].id, 101);
  assert.equal((await fetch(origin + "/app.js?v=2")).status, 200);
});
