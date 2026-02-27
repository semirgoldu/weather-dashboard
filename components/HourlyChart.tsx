"use client";

import { HourlyForecast } from "@/lib/weather";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  hourly: HourlyForecast[];
}

export default function HourlyChart({ hourly }: Props) {
  const data = hourly.map((h) => ({
    time: new Date(h.time).getHours() + ":00",
    temp: h.temperature,
  }));

  return (
    <div className="rounded-2xl p-6 bg-card border shadow-sm">
      <h3 className="text-sm font-semibold text-muted-foreground mb-4">
        24-HOUR FORECAST
      </h3>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fontSize: 11 }}
            interval={3}
            tickLine={false}
            axisLine={false}
          />
          <YAxis hide domain={["dataMin - 2", "dataMax + 2"]} />
          <Tooltip
            formatter={(value) => [`${value}°C`, "Temp"]}
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
          />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#tempGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
