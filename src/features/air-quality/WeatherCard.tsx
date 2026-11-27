import { WeatherCondition } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Wind, Thermometer, Droplets, CloudSun, AlertTriangle } from "lucide-react";

interface WeatherCardProps {
  weather: WeatherCondition;
}

export function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <Card className="border-slate-200/80">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800 mb-5 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <CloudSun className="w-4 h-4 text-purple-600" aria-hidden="true" />
          <span>Local Atmospheric Conditions</span>
        </h3>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          {weather.conditionText}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3.5 text-center">
        {/* Temperature */}
        <div className="p-4 bg-slate-50/80 dark:bg-slate-800/40 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 shadow-2xs space-y-1">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center mx-auto mb-1.5">
            <Thermometer className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-semibold text-slate-500 block">Temperature</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {weather.temperature}°C
          </span>
        </div>

        {/* Humidity */}
        <div className="p-4 bg-slate-50/80 dark:bg-slate-800/40 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 shadow-2xs space-y-1">
          <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center mx-auto mb-1.5">
            <Droplets className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-semibold text-slate-500 block">Humidity</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {weather.humidity}%
          </span>
        </div>

        {/* Wind Speed */}
        <div className="p-4 bg-slate-50/80 dark:bg-slate-800/40 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 shadow-2xs space-y-1">
          <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 flex items-center justify-center mx-auto mb-1.5">
            <Wind className="w-4 h-4" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-semibold text-slate-500 block">Wind Velocity</span>
          <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {weather.windSpeed} km/h
          </span>
        </div>
      </div>

      {weather.isTemperatureInversionLikely && (
        <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 text-xs flex items-start gap-3 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="text-amber-900 dark:text-amber-200 leading-relaxed text-xs">
            <strong className="font-bold">Thermal Inversion Flag:</strong> Surface air is cold (
            {weather.temperature}°C) with low wind velocity ({weather.windSpeed} km/h), creating
            atmospheric trapping of particulate emissions near ground level.
          </p>
        </div>
      )}
    </Card>
  );
}
