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
