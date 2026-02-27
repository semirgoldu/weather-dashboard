"use client";

import { useState } from "react";
import { fetchWeather, WeatherData, GeoLocation } from "@/lib/weather";
import SearchBar from "@/components/SearchBar";
import ThemeToggle from "@/components/ThemeToggle";
import CurrentWeatherCard from "@/components/CurrentWeatherCard";
import HourlyChart from "@/components/HourlyChart";
import DailyForecastComponent from "@/components/DailyForecast";
import WeatherSkeleton from "@/components/WeatherSkeleton";

function getBackground(code: number, isDay: boolean): string {
  if (code === 0) return isDay ? "from-sky-400 to-blue-600" : "from-indigo-900 to-slate-900";
  if (code <= 2) return "from-slate-400 to-blue-500";
  if (code === 3) return "from-slate-500 to-slate-700";
  if (code <= 49) return "from-gray-400 to-gray-600";
  if (code <= 69) return "from-slate-600 to-blue-800";
  if (code <= 79) return "from-blue-100 to-slate-400";
  return "from-gray-700 to-slate-900";
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (location: GeoLocation) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(location);
      setWeather(data);
    } catch {
      setError("Failed to fetch weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const bg = weather
    ? getBackground(weather.current.conditionCode, weather.current.isDay)
    : "from-slate-800 to-slate-900";

  return (
    <main className={`min-h-screen bg-gradient-to-br ${bg} transition-all duration-1000 p-6`}>
      <div className="max-w-2xl mx-auto space-y-4">

        {/* Header */}
        <div className="flex flex-col items-center gap-4 py-6">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">Weather Dashboard</h1>
            <ThemeToggle />
          </div>
          <SearchBar onSelect={handleSelect} />
        </div>

        {/* Loading */}
        {loading && <WeatherSkeleton />}

        {/* Error */}
        {error && (
          <div className="rounded-2xl p-4 bg-red-500/20 border border-red-400 text-white text-sm">
            {error}
          </div>
        )}

        {/* Weather data */}
        {weather && !loading && (
          <>
            <CurrentWeatherCard current={weather.current} location={weather.location} />
            <HourlyChart hourly={weather.hourly} />
            <DailyForecastComponent daily={weather.daily} />
          </>
        )}

        {/* Empty state */}
        {!weather && !loading && !error && (
          <div className="text-center text-white/60 py-16">
            <p className="text-6xl mb-4">🌍</p>
            <p className="text-lg">Search for a city to see the weather</p>
          </div>
        )}
      </div>
    </main>
  );
}
