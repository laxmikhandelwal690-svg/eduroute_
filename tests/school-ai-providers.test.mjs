import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { build } from "esbuild";
const require = createRequire(import.meta.url);
const { handler: buddy } = require("../netlify/functions/school-buddy.js");
const { schoolCompletion } = require("../netlify/functions/_lib/schoolAi.js");
async function load(path) {
  const r = await build({
    entryPoints: [path],
    bundle: true,
    write: false,
    platform: "node",
    format: "esm",
  });
  return import(
    "data:text/javascript;base64," +
      Buffer.from(r.outputFiles[0].text).toString("base64")
  );
}
const { handler: lesson } = await load(
  "netlify/functions/school-visual-lesson.ts",
);
const { cachedLessons } = await load("src/school/visualLessonData.ts");
const keys = [
  "SCHOOL_AI_PROVIDER",
  "GROQ_API_KEY",
  "XAI_API_KEY",
  "GEMINI_API_KEY",
  "GROQ_SCHOOL_MODEL",
  "GROK_SCHOOL_MODEL",
  "GEMINI_SCHOOL_MODEL",
];
test("School Grok/Gemini/Groq: correct server requests, validation and safe failure", async () => {
  const env = Object.fromEntries(keys.map((k) => [k, process.env[k]]));
  const originalFetch = globalThis.fetch;
  try {
    for (const k of keys) delete process.env[k];
    for (const provider of ["grok", "gemini", "groq"]) {
      process.env.SCHOOL_AI_PROVIDER = provider;
      const keyName = {
        grok: "XAI_API_KEY",
        gemini: "GEMINI_API_KEY",
        groq: "GROQ_API_KEY",
      }[provider];
      process.env[keyName] = "mock-secret";
      for (const visual of [false, true]) {
        let calls = 0;
        const expected = visual
          ? JSON.stringify(cachedLessons.water)
          : "What evidence would you look for?";
        globalThis.fetch = async (url, options) => {
          calls++;
          const payload = JSON.parse(options.body);
          assert.ok(options.signal instanceof AbortSignal);
          assert.ok(!url.includes("mock-secret"));
          assert.equal(
            payload.messages?.[1]?.content ||
              payload.contents?.[0]?.parts?.[0]?.text,
            "water",
          );
          if (provider === "gemini") {
            assert.equal(
              new URL(url).hostname,
              "generativelanguage.googleapis.com",
            );
            assert.equal(options.headers["x-goog-api-key"], "mock-secret");
            assert.ok(
              payload.systemInstruction.parts[0].text.includes(
                visual ? "safe educational" : "Socratic",
              ),
            );
            assert.equal(
              payload.generationConfig.responseMimeType,
              visual ? "application/json" : undefined,
            );
            return {
              ok: true,
              json: async () => ({
                candidates: [
                  {
                    content: {
                      parts: [
                        { text: "hidden thinking", thought: true },
                        { text: expected },
                      ],
                    },
                  },
                ],
              }),
            };
          }
          assert.equal(
            new URL(url).hostname,
            provider === "grok" ? "api.x.ai" : "api.groq.com",
          );
          assert.equal(options.headers.Authorization, "Bearer mock-secret");
          assert.equal(
            payload.response_format?.type,
            visual ? "json_object" : undefined,
          );
          return {
            ok: true,
            json: async () => ({
              choices: [{ message: { content: expected } }],
            }),
          };
        };
        const request = {
          httpMethod: "POST",
          body: JSON.stringify(
            visual
              ? { topic: "water", grade: 6 }
              : { message: "water", grade: 6, stream: "Science" },
          ),
        };
        const response = await (visual ? lesson : buddy)(request);
        assert.equal(response.statusCode, 200);
        assert.equal(calls, 1);
        assert.ok(!response.body.includes("mock-secret"));
        assert.deepEqual(
          JSON.parse(response.body),
          visual ? { lesson: cachedLessons.water } : { reply: expected },
        );
      }
      delete process.env[keyName];
    }
    let calls = 0;
    globalThis.fetch = async () => {
      calls++;
      throw new Error("mock-secret upstream details");
    };
    process.env.SCHOOL_AI_PROVIDER = "invalid";
    process.env.GEMINI_API_KEY = "mock-secret";
    await assert.rejects(schoolCompletion({ system: "safe", user: "water" }));
    assert.equal(calls, 0);
    process.env.SCHOOL_AI_PROVIDER = "grok";
    await assert.rejects(schoolCompletion({ system: "safe", user: "water" }));
    assert.equal(
      calls,
      0,
      "explicit provider must not silently send to Gemini",
    );
    process.env.SCHOOL_AI_PROVIDER = "gemini";
    const request = {
      httpMethod: "POST",
      body: JSON.stringify({ message: "water", grade: 6, stream: "Science" }),
    };
    const failed = await buddy(request);
    assert.equal(failed.statusCode, 503);
    assert.ok(!failed.body.includes("mock-secret"));
    assert.equal(calls, 1);
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({ candidates: [{ finishReason: "SAFETY" }] }),
    });
    assert.equal((await buddy(request)).statusCode, 503);
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: '{"steps":[]}' }] } }],
      }),
    });
    assert.equal(
      (
        await lesson({
          httpMethod: "POST",
          body: JSON.stringify({ topic: "water", grade: 6 }),
        })
      ).statusCode,
      502,
    );
    globalThis.fetch = async () => ({ ok: false, status: 429 });
    assert.equal((await buddy(request)).statusCode, 503);
    process.env.SCHOOL_AI_PROVIDER = "auto";
    globalThis.fetch = async (url) => {
      assert.equal(new URL(url).hostname, "generativelanguage.googleapis.com");
      return {
        ok: true,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: "Hint" }] } }],
        }),
      };
    };
    assert.equal((await buddy(request)).statusCode, 200);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) {
      if (env[k] === undefined) delete process.env[k];
      else process.env[k] = env[k];
    }
  }
});
