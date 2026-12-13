// School-only provider adapter. Keys never enter browser bundles or responses.
// Explicit selection fails closed; auto chooses one configured provider, never
// retries a student's prompt with a different company after an upstream failure.
function configuration() {
  const requested = (process.env.SCHOOL_AI_PROVIDER || "auto")
    .trim()
    .toLowerCase();
  const configs = {
    groq: {
      key: process.env.GROQ_API_KEY,
      model: process.env.GROQ_SCHOOL_MODEL || "llama-3.3-70b-versatile",
    },
    grok: {
      key: process.env.XAI_API_KEY,
      model: process.env.GROK_SCHOOL_MODEL || "grok-3-mini",
    },
    gemini: {
      key: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_SCHOOL_MODEL || "gemini-2.5-flash",
    },
  };
  const provider =
    requested === "auto"
      ? ["groq", "grok", "gemini"].find((name) => configs[name].key?.trim())
      : requested;
  if (!Object.hasOwn(configs, provider || ""))
    throw new Error("School AI is not configured");
  const config = configs[provider];
  if (!config.key?.trim() || !/^[a-zA-Z0-9._-]{1,100}$/.test(config.model))
    throw new Error("School AI configuration unavailable");
  return { provider, ...config, key: config.key.trim() };
}
async function schoolCompletion({
  system,
  user,
  signal,
  json = false,
  maxTokens = 350,
  temperature = 0.4,
}) {
  const { provider, key, model } = configuration();
  let url, headers, body;
  if (provider === "gemini") {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    headers = { "Content-Type": "application/json", "x-goog-api-key": key };
    body = {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        maxOutputTokens: maxTokens,
        temperature,
        ...(json ? { responseMimeType: "application/json" } : {}),
        // Keep the tight School latency/output budget for the default Flash model.
        ...(model.startsWith("gemini-2.5-flash")
          ? { thinkingConfig: { thinkingBudget: 0 } }
          : {}),
      },
    };
  } else {
    url =
      provider === "grok"
        ? "https://api.x.ai/v1/chat/completions"
        : "https://api.groq.com/openai/v1/chat/completions";
    headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    };
    body = {
      model,
      temperature,
      max_tokens: maxTokens,
      ...(json ? { response_format: { type: "json_object" } } : {}),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    };
  }
  const response = await fetch(url, {
    method: "POST",
    signal,
    headers,
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error("School AI temporarily unavailable");
  const raw = await response.json();
  const content =
    provider === "gemini"
      ? (raw.candidates?.[0]?.content?.parts || [])
          .filter((part) => !part.thought && typeof part.text === "string")
          .map((part) => part.text)
          .join("")
      : raw.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim() || content.length > 24000)
    throw new Error("Invalid School AI response");
  return content;
}
module.exports = { schoolCompletion };
