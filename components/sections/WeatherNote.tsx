import type { VerifiedWeather } from "@/lib/weather";
export function WeatherNote({ weather }: { weather: VerifiedWeather | null }) {
  if (!weather) return null;
  return <aside className="weather-note" aria-label="Verified historical weather">
    <p>{weather.description}{weather.temperatureC !== undefined && Number.isFinite(weather.temperatureC) ? ` · ${weather.temperatureC}°C` : ""}</p>
    <p className="small">{weather.measurement} · <a href="/sources#weather">Weather source</a></p>
  </aside>;
}
