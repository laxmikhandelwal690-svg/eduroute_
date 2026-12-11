import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import path from "node:path";
async function load(mode) {
  const result = await build({
    stdin: {
      contents: `export * from './collegeMode'; export * from './collegeDemoAuth'; export * from './collegeFetch'; export * from './rbacAuth';`,
      resolveDir: path.resolve("src/utils"),
      sourcefile: "demo-test.ts",
      loader: "ts",
    },
    bundle: true,
    format: "esm",
    platform: "browser",
    write: false,
    define: {
      "import.meta.env": JSON.stringify({
        VITE_COLLEGE_DEMO_MODE: mode,
        DEV: false,
      }),
    },
  });
  return import(
    "data:text/javascript;base64," +
      Buffer.from(result.outputFiles[0].text).toString("base64")
  );
}
test("College demo accepts arbitrary identifiers, never stores passwords, and cannot send backend requests; flag off rejects demo sessions", async () => {
  const savedWindow = globalThis.window,
    savedFetch = globalThis.fetch;
  const storage = new Map();
  let calls = 0;
  globalThis.window = {
    localStorage: {
      getItem: (k) => storage.get(k) || null,
      setItem: (k, v) => storage.set(k, v),
      removeItem: (k) => storage.delete(k),
    },
  };
  globalThis.fetch = async () => {
    calls++;
    return new Response("{}", {
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    const on = await load("true");
    assert.equal(on.COLLEGE_DEMO_MODE, true);
    on.enterCollegeDemo("student", "not-an-email", "Local Demo");
    assert.equal(on.isAuthenticated(), true);
    assert.equal(on.getAuthUser().email, "not-an-email");
    assert.ok(on.getAuthToken().startsWith(on.COLLEGE_DEMO_TOKEN_PREFIX));
    assert.ok(![...storage.values()].join("").includes("password"));
    await assert.rejects(on.collegeFetch("/api/auth/login"), /paused/);
    assert.equal(calls, 0);
    const off = await load("false");
    assert.equal(off.COLLEGE_DEMO_MODE, false);
    assert.equal(off.getAuthToken(), "");
    assert.equal(off.getAuthUser(), null);
    assert.equal(off.isAuthenticated(), false);
    assert.throws(() => off.enterCollegeDemo(), /disabled/);
    off.saveAuthSession("real-server-token", {
      id: "real",
      name: "Real",
      email: "x@example.com",
      role: "student",
    });
    assert.equal(off.isAuthenticated(), true);
    await off.collegeFetch("/api/test");
    assert.equal(calls, 1);
    const production = await load(undefined);
    assert.equal(production.COLLEGE_DEMO_MODE, false);
  } finally {
    globalThis.window = savedWindow;
    globalThis.fetch = savedFetch;
  }
});
