export type VoiceIntent =
  | { kind: "set_rainfall"; level: "light" | "medium" | "heavy" }
  | { kind: "set_temperature"; valueC: number }
  | { kind: "set_wind"; valueKmh: number }
  | { kind: "set_angle"; valueDeg: number }
  | { kind: "set_refractive_index"; value: number }
  | { kind: "set_focal_length"; valueCm: number }
  | { kind: "set_frequency"; valueHz: number }
  | { kind: "set_amplitude"; value: number }
  | { kind: "set_city"; cityId: "kota" | "new-delhi" | "mumbai" | "bengaluru" | "chennai" }
  | { kind: "set_weather_mode"; mode: "clear" | "monsoon" | "overcast" }
  | { kind: "run_simulation" }
  | { kind: "reset_simulation" }
  | { kind: "toggle_live_weather" }
  | { kind: "set_circuit_load"; mode: "double" | "normal" | "half" }
  | { kind: "set_priority"; first: string }
  | { kind: "unknown"; text: string };

const CITY_ALIASES: Record<string, VoiceIntent & { kind: "set_city" }> = {
  kota: { kind: "set_city", cityId: "kota" },
  delhi: { kind: "set_city", cityId: "new-delhi" },
  "new delhi": { kind: "set_city", cityId: "new-delhi" },
  mumbai: { kind: "set_city", cityId: "mumbai" },
  bombay: { kind: "set_city", cityId: "mumbai" },
  bengaluru: { kind: "set_city", cityId: "bengaluru" },
  bangalore: { kind: "set_city", cityId: "bengaluru" },
  chennai: { kind: "set_city", cityId: "chennai" },
  madras: { kind: "set_city", cityId: "chennai" },
};

export function parseVoiceIntent(raw: string): VoiceIntent {
  const text = normalize(raw);
  if (!text) return { kind: "unknown", text: raw };

  if (/\b(run|start|simulate|chalao|chalayo|test karo|run karo|simulation)\b/.test(text)) {
    // Avoid stealing "run" from "rain" in short forms by checking context.
    if (/\b(run|start|simulate|chalao|chalayo|test karo|run karo)\b/.test(text)) {
      return { kind: "run_simulation" };
    }
  }
  if (/\b(reset|clear|wapas|phir se|dobara|restart)\b/.test(text)) return { kind: "reset_simulation" };
  if (/\b(live weather|weather live|mausam live|live mausam|toggle weather)\b/.test(text)) return { kind: "toggle_live_weather" };

  const city = matchCity(text);
  if (city) return city;

  const rain = parseRain(text);
  if (rain) return rain;

  if (/\b(overcast|badal|cloudy|dhundla)\b/.test(text)) return { kind: "set_weather_mode", mode: "overcast" };
  if (/\b(monsoon|baarish|barish|rainy)\b/.test(text)) return { kind: "set_weather_mode", mode: "monsoon" };
  if (/\b(clear|sunny|dhoop|saaf)\b/.test(text)) return { kind: "set_weather_mode", mode: "clear" };

  const load = parseLoad(text);
  if (load) return load;

  const angle = parseNumberIntent(text, [/\b(angle|kona|kon|incidence)\b/], "deg");
  if (angle != null) return { kind: "set_angle", valueDeg: clamp(angle, 0, 90) };

  const temp = parseNumberIntent(text, [/\b(temperature|temp|tapman|garmi)\b/], "c");
  if (temp != null) return { kind: "set_temperature", valueC: clamp(temp, -10, 55) };

  const wind = parseNumberIntent(text, [/\b(wind|hawa|speed)\b/], "kmh");
  if (wind != null) return { kind: "set_wind", valueKmh: clamp(wind, 0, 120) };

  const refractive = parseNumberIntent(text, [/\b(refractive|index|refraction|apvartan)\b/], "");
  if (refractive != null) return { kind: "set_refractive_index", value: clamp(refractive, 1, 3) };

  const focal = parseNumberIntent(text, [/\b(focal|focus|lens)\b/], "cm");
  if (focal != null) return { kind: "set_focal_length", valueCm: clamp(focal, 5, 50) };

  const freq = parseNumberIntent(text, [/\b(frequency|freq|tarang|wave)\b/], "hz");
  if (freq != null) return { kind: "set_frequency", valueHz: clamp(freq, 0.1, 10) };

  const amp = parseNumberIntent(text, [/\b(amplitude|amp|height|unchai)\b/], "");
  if (amp != null) return { kind: "set_amplitude", value: clamp(amp, 1, 100) };

  const priority = parsePriority(text);
  if (priority) return priority;

  // If the command says "run simulation" in a mixed phrase we didn't catch above.
  if (/\b(run|start|simulate|chalao|chalayo|test)\b/.test(text) && /\b(simulation|sim|lab|model|experiment)\b/.test(text)) {
    return { kind: "run_simulation" };
  }

  return { kind: "unknown", text: raw };
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchCity(text: string): VoiceIntent | null {
  for (const [alias, intent] of Object.entries(CITY_ALIASES)) {
    if (text.includes(alias)) return intent;
  }
  return null;
}

function parseRain(text: string): VoiceIntent | null {
  if (!/\b(rain|rainfall|baarish|barish|varsha|paani|water)\b/.test(text)) return null;
  if (/\b(heavy|tez|bahut|jyada|jyaada|high|storm|flood)\b/.test(text)) return { kind: "set_rainfall", level: "heavy" };
  if (/\b(medium|normal|beech|mid|moderate|theek)\b/.test(text)) return { kind: "set_rainfall", level: "medium" };
  if (/\b(light|kam|low|halka|halki|slow)\b/.test(text)) return { kind: "set_rainfall", level: "light" };
  // "monsoon" is handled as mode, but "rain heavy" covered; plain "rain" defaults to medium.
  if (/\b(set|karo|kar do|banao|make)\b/.test(text)) return { kind: "set_rainfall", level: "medium" };
  return null;
}

function parseLoad(text: string): VoiceIntent | null {
  if (!/\b(load|circuit|bijli|power|grid)\b/.test(text)) return null;
  if (/\b(double|doubling|do guna|2x|twice|dugna)\b/.test(text)) return { kind: "set_circuit_load", mode: "double" };
  if (/\b(half|aadha|aadhi|50|kam)\b/.test(text)) return { kind: "set_circuit_load", mode: "half" };
  if (/\b(normal|reset|regular|theek)\b/.test(text)) return { kind: "set_circuit_load", mode: "normal" };
  return null;
}

function parsePriority(text: string): VoiceIntent | null {
  if (!/\b(priority|pehle|first|upar|top)\b/.test(text)) return null;
  if (/\b(hospital|icu|aspatal)\b/.test(text)) return { kind: "set_priority", first: "Hospital ICU" };
  if (/\b(metro|transit|train)\b/.test(text)) return { kind: "set_priority", first: "Metro Transit" };
  if (/\b(streetlight|street light|light)\b/.test(text)) return { kind: "set_priority", first: "Streetlights" };
  if (/\b(ev|charger|charging)\b/.test(text)) return { kind: "set_priority", first: "EV Chargers" };
  return null;
}

function parseNumberIntent(text: string, keywords: RegExp[], _unitHint: string): number | null {
  const hasKeyword = keywords.some((pattern) => pattern.test(text));
  if (!hasKeyword) return null;
  // prefer explicit number in the command
  const match = text.match(/(-?\d+(?:\.\d+)?)/);
  if (match) return Number(match[1]);
  // common word numbers for small set
  const words: Record<string, number> = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, ten: 10, twenty: 20, thirty: 30, forty: 40, fortyfive: 45, fifty: 50, sixty: 60, ninety: 90 };
  for (const [word, value] of Object.entries(words)) if (text.includes(word)) return value;
  return null;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function describeIntent(intent: VoiceIntent, language: "en" | "hi"): string {
  const hi = language === "hi";
  switch (intent.kind) {
    case "set_rainfall":
      return hi
        ? `Theek hai — rainfall ${intent.level === "heavy" ? "tez" : intent.level === "medium" ? "medium" : "halka"} kar diya.`
        : `Okay — rainfall set to ${intent.level}.`;
    case "set_temperature":
      return hi ? `Temperature ${Math.round(intent.valueC)}°C set kar diya.` : `Temperature set to ${Math.round(intent.valueC)}°C.`;
    case "set_wind":
      return hi ? `Wind speed ${Math.round(intent.valueKmh)} km/h set kar diya.` : `Wind speed set to ${Math.round(intent.valueKmh)} km/h.`;
    case "set_angle":
      return hi ? `Angle ${Math.round(intent.valueDeg)} degree set kar diya.` : `Angle set to ${Math.round(intent.valueDeg)}°.`;
    case "set_refractive_index":
      return hi ? `Refractive index ${intent.value.toFixed(2)} set kar diya.` : `Refractive index set to ${intent.value.toFixed(2)}.`;
    case "set_focal_length":
      return hi ? `Focal length ${Math.round(intent.valueCm)} cm set kar diya.` : `Focal length set to ${Math.round(intent.valueCm)} cm.`;
    case "set_frequency":
      return hi ? `Frequency ${intent.valueHz.toFixed(1)} Hz set kar diya.` : `Frequency set to ${intent.valueHz.toFixed(1)} Hz.`;
    case "set_amplitude":
      return hi ? `Amplitude ${Math.round(intent.value)} set kar diya.` : `Amplitude set to ${Math.round(intent.value)}.`;
    case "set_city":
      return hi ? `City ${labelCity(intent.cityId)} select kar di.` : `Selected city ${labelCity(intent.cityId)}.`;
    case "set_weather_mode":
      return hi ? `Weather mode ${intent.mode} kar diya.` : `Weather mode set to ${intent.mode}.`;
    case "run_simulation":
      return hi ? "Simulation chala raha hoon. Dekho kya hota hai!" : "Running the simulation. Watch what happens!";
    case "reset_simulation":
      return hi ? "Simulation reset kar diya." : "Simulation reset.";
    case "toggle_live_weather":
      return hi ? "Live weather toggle kar diya." : "Toggled live weather.";
    case "set_circuit_load":
      return hi ? `Circuit load ${intent.mode} kar diya.` : `Circuit load set to ${intent.mode}.`;
    case "set_priority":
      return hi ? `${intent.first} ko top priority par rakha.` : `Moved ${intent.first} to top priority.`;
    case "unknown":
      return hi
        ? "Samajh nahi aaya. Try: 'rainfall heavy karo', 'angle 60 degree', ya 'run simulation'."
        : "I didn't catch that. Try: 'set rainfall to heavy', 'angle 60 degrees', or 'run simulation'.";
  }
}

function labelCity(id: string) {
  return ({ kota: "Kota", "new-delhi": "New Delhi", mumbai: "Mumbai", bengaluru: "Bengaluru", chennai: "Chennai" } as Record<string, string>)[id] ?? id;
}
