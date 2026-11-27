"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { HourlyForecastItem } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Table, BarChart2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TrendDataTable } from "./components/TrendDataTable";

interface TrendChartProps {
  data: HourlyForecastItem[];
}

/**
 * Visual 24-hour pollution trajectory chart with interactive accessible tabular toggle.
 */
export function TrendChart({ data }: TrendChartProps) {
  const [showTable, setShowTable] = useState(false);

  const validItems = data.filter((d) => d && typeof d.aqi === "number");
  const aqiValues = validItems.map((d) => d.aqi);
  const maxAqi = Math.max(...aqiValues, 0);
  const minAqi = Math.min(...aqiValues, 0);
  const avgAqi = Math.round(aqiValues.reduce((acc, v) => acc + v, 0) / (aqiValues.length || 1));

  return (
    <Card className="space-y-5 border-slate-200/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <h3
              id="trend-chart-title"
              className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200"
            >
              24-Hour Pollution & AQI Forecast Trend
            </h3>
          </div>
          <p id="trend-chart-desc" className="text-xs text-slate-500 mt-1">
            Projected AQI trajectory across today and tomorrow. Peak AQI is {maxAqi}, minimum is{" "}
            {minAqi}, average is {avgAqi}.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Quick Metrics Badges */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-bold mr-2">
            <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300">
              Avg: {avgAqi}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-700 dark:text-rose-300">
              Peak: {maxAqi}
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTable(!showTable)}
            className="text-xs flex items-center gap-1.5 font-bold"
            aria-expanded={showTable}
            aria-controls="trend-data-table"
          >
            {showTable ? (
              <>
                <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show Chart</span>
              </>
            ) : (
              <>
                <Table className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Data Table</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {showTable ? (
        <TrendDataTable items={validItems} />
      ) : (
        <div
          className="h-72 w-full pt-2"
          aria-describedby="trend-chart-desc"
          role="img"
          aria-label={`24-hour AQI graph showing values from ${minAqi} to ${maxAqi}`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={validItems} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(148, 163, 184, 0.2)"
              />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} interval={3} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" domain={[0, "auto"]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0]?.payload as HourlyForecastItem;
                    return (
                      <div className="bg-slate-900/95 backdrop-blur-md text-white p-3 rounded-xl text-xs shadow-xl border border-slate-700 space-y-1">
                        <div className="font-bold text-slate-300">{d.time}</div>
                        <div className="font-bold text-purple-400 font-mono text-sm">
                          AQI: {d.aqi}
                        </div>
                        {d.pm2_5 !== undefined && (
                          <div className="text-[11px] text-slate-400">PM2.5: {d.pm2_5} µg/m³</div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="aqi"
                stroke="#10B981"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#aqiGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
