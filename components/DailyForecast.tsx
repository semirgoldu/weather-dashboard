"use client";

import { DailyForecast } from "@/lib/weather";

interface Props {
  daily: DailyForecast[];
}

function WeatherIcon({ code }: { code: number }) {
  if (code === 0) return "☀️";
  if (code <= 2) return "⛅";
  if (code === 3) return "☁️";
  if (code <= 49) return "🌫️";
  if (code <= 69) return "🌧️";
  if (code <= 79) return "❄️";
  if (code <= 82) return "🌦️";
  return "⛈️";
}

function formatDay(dateStr: string, index: number) {
  if (index === 0) return "Today";
  return new Date(dateStr).toLocaleDateString("en-US", { weekday: "short" });
}

export default function DailyForecastComponent({ daily }: Props) {
  return (
    <div className="rounded-2xl p-6 bg-card border shadow-sm">
      <h3 className="text-sm font-semibold text-muted-foreground mb-4">
        7-DAY FORECAST
      </h3>
      <div className="space-y-3">
        {daily.map((day, i) => (
          <div key={day.date} className="flex items-center justify-between">
            <span className="w-16 text-sm font-medium">{formatDay(day.date, i)}</span>
            <span className="text-xl">{WeatherIcon({ code: day.conditionCode })}</span>
            <span className="text-sm text-muted-foreground flex-1 text-center">
              {day.condition}
            </span>
            <div className="flex gap-2 text-sm font-medium">
              <span>{day.maxTemp}°</span>
              <span className="text-muted-foreground">{day.minTemp}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
