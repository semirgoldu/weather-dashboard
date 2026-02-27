"use client";

import { CurrentWeather, GeoLocation } from "@/lib/weather";

interface Props {
  current: CurrentWeather;
  location: GeoLocation;
}

function WeatherIcon({ code, isDay }: { code: number; isDay: boolean }) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if (code <= 2) return isDay ? "⛅" : "🌤️";
  if (code === 3) return "☁️";
  if (code <= 49) return "🌫️";
  if (code <= 69) return "🌧️";
  if (code <= 79) return "❄️";
  if (code <= 82) return "🌦️";
  return "⛈️";
}

export default function CurrentWeatherCard({ current, location }: Props) {
  return (
    <div className="rounded-2xl p-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">{location.name}</h2>
          <p className="text-blue-100 text-sm">{location.country}</p>
          <p className="mt-2 text-blue-100">{current.condition}</p>
        </div>
        <span className="text-6xl">
          <WeatherIcon code={current.conditionCode} isDay={current.isDay} />
        </span>
      </div>

      <div className="mt-4">
        <span className="text-7xl font-thin">{current.temperature}°</span>
        <span className="text-2xl">C</span>
      </div>

      <p className="text-blue-100 text-sm mt-1">Feels like {current.feelsLike}°C</p>

      <div className="grid grid-cols-3 gap-4 mt-6 border-t border-blue-400 pt-4">
        <div>
          <p className="text-blue-200 text-xs">Humidity</p>
          <p className="font-semibold">{current.humidity}%</p>
        </div>
        <div>
          <p className="text-blue-200 text-xs">Wind</p>
          <p className="font-semibold">{current.windSpeed} km/h</p>
        </div>
        <div>
          <p className="text-blue-200 text-xs">UV Index</p>
          <p className="font-semibold">{current.uvIndex}</p>
        </div>
      </div>
    </div>
  );
}
