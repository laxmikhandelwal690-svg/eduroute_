export type WeatherCityId = "kota" | "new-delhi" | "mumbai" | "bengaluru" | "chennai";

export type WeatherSnapshot = {
  cityId: WeatherCityId;
  city: string;
  latitude: number;
  longitude: number;
  temperatureC: number;
  rainfallMm: number;
  windKmh: number;
  cloudCoverPct: number;
  weatherCode: number;
  condition: "clear" | "cloudy" | "rain" | "storm";
  source: "live" | "offline";
  observedAt: string;
};

export type WeatherCityPreset = {
  id: WeatherCityId;
  name: string;
  latitude: number;
  longitude: number;
  offline: Omit<WeatherSnapshot, "cityId" | "city" | "latitude" | "longitude" | "source" | "observedAt">;
};

export const WEATHER_CITIES: WeatherCityPreset[] = [
  {
    id: "kota",
    name: "Kota",
    latitude: 25.2138,
    longitude: 75.8648,
    offline: { temperatureC: 34, rainfallMm: 0.2, windKmh: 11, cloudCoverPct: 20, weatherCode: 1, condition: "clear" },
  },
  {
    id: "new-delhi",
    name: "New Delhi",
    latitude: 28.6139,
    longitude: 77.209,
    offline: { temperatureC: 33, rainfallMm: 0.0, windKmh: 9, cloudCoverPct: 25, weatherCode: 2, condition: "clear" },
  },
  {
    id: "mumbai",
    name: "Mumbai",
    latitude: 19.076,
    longitude: 72.8777,
    offline: { temperatureC: 30, rainfallMm: 3.6, windKmh: 18, cloudCoverPct: 78, weatherCode: 61, condition: "rain" },
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    offline: { temperatureC: 24, rainfallMm: 0.8, windKmh: 14, cloudCoverPct: 62, weatherCode: 3, condition: "cloudy" },
  },
  {
    id: "chennai",
    name: "Chennai",
    latitude: 13.0827,
    longitude: 80.2707,
    offline: { temperatureC: 32, rainfallMm: 1.2, windKmh: 16, cloudCoverPct: 55, weatherCode: 51, condition: "rain" },
  },
];

export function getWeatherCity(id: WeatherCityId) {
  return WEATHER_CITIES.find((city) => city.id === id) ?? WEATHER_CITIES[0];
}

export function conditionFromWeatherCode(code: number, rainfallMm: number): WeatherSnapshot["condition"] {
  if (code >= 95 || rainfallMm >= 20) return "storm";
  if ((code >= 51 && code <= 82) || (code >= 95 && code <= 99) || rainfallMm >= 1) return "rain";
  if (code >= 2 || code === 45 || code === 48) return "cloudy";
  return "clear";
}

export function offlineWeatherSnapshot(id: WeatherCityId, now = new Date()): WeatherSnapshot {
  const city = getWeatherCity(id);
  return {
    cityId: city.id,
    city: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    ...city.offline,
    source: "offline",
    observedAt: now.toISOString(),
  };
}

export function normalizeOpenMeteoCurrent(
  id: WeatherCityId,
  current: Record<string, unknown>,
  now = new Date(),
): WeatherSnapshot {
  const city = getWeatherCity(id);
  const temperatureC = finiteNumber(current.temperature_2m, city.offline.temperatureC);
  const rainfallMm = Math.max(0, finiteNumber(current.rain, city.offline.rainfallMm));
  const windKmh = Math.max(0, finiteNumber(current.wind_speed_10m, city.offline.windKmh));
  const cloudCoverPct = clamp(finiteNumber(current.cloud_cover, city.offline.cloudCoverPct), 0, 100);
  const weatherCode = Math.round(finiteNumber(current.weather_code, city.offline.weatherCode));
  return {
    cityId: city.id,
    city: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    temperatureC,
    rainfallMm,
    windKmh,
    cloudCoverPct,
    weatherCode,
    condition: conditionFromWeatherCode(weatherCode, rainfallMm),
    source: "live",
    observedAt: now.toISOString(),
  };
}

export async function fetchLiveWeather(
  id: WeatherCityId,
  signal?: AbortSignal,
  fetcher: typeof fetch = fetch,
): Promise<WeatherSnapshot> {
  const city = getWeatherCity(id);
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}` +
    "&current=temperature_2m,rain,wind_speed_10m,cloud_cover,weather_code&timezone=auto";
  const response = await fetcher(url, { signal, headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Weather unavailable (${response.status})`);
  const data = (await response.json()) as { current?: Record<string, unknown> };
  if (!data.current || typeof data.current !== "object") throw new Error("Weather payload missing current data");
  return normalizeOpenMeteoCurrent(id, data.current);
}

export type SimulationWeatherEffect = {
  rainIntensity: number; // 0..1
  windIntensity: number; // 0..1
  solarIntensity: number; // 0..1
  inflowMultiplier: number; // 0.6..1.8
  evaporationLoss: number; // 0..0.2
  gridCoolingStress: number; // 0..1
};

export function weatherToSimulationEffect(weather: WeatherSnapshot): SimulationWeatherEffect {
  const rainIntensity = clamp(weather.rainfallMm / 18, 0, 1);
  const windIntensity = clamp(weather.windKmh / 45, 0, 1);
  const solarIntensity = clamp(1 - weather.cloudCoverPct / 100, 0, 1);
  const inflowMultiplier = clamp(0.75 + rainIntensity * 0.9 - solarIntensity * 0.1, 0.6, 1.8);
  const evaporationLoss = clamp((weather.temperatureC - 20) / 120 + solarIntensity * 0.04, 0, 0.2);
  const gridCoolingStress = clamp((weather.temperatureC - 24) / 30, 0, 1);
  return { rainIntensity, windIntensity, solarIntensity, inflowMultiplier, evaporationLoss, gridCoolingStress };
}

function finiteNumber(value: unknown, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
