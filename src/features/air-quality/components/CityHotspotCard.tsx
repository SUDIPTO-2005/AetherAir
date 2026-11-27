import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { DataSourceBadge } from "@/components/ui/DataSourceBadge";
import { AirQualitySnapshot } from "@/lib/types";
import { getAQICategoryInfo } from "@/lib/aqi";
import { HotspotCityConfig } from "../hooks/useCityHotspots";
import { ArrowRight, Wind, CloudSun, Gauge } from "lucide-react";
import { clsx } from "clsx";

interface CityHotspotCardProps {
  city: HotspotCityConfig;
  snapshot: AirQualitySnapshot;
}

/**
 * Card rendering city AQI category, pollutant metrics, and dashboard link with modern styling.
 */
export function CityHotspotCard({ city, snapshot }: CityHotspotCardProps) {
  const categoryInfo = getAQICategoryInfo(snapshot.aqi, snapshot.standard);

  return (
    <Card className="hover:border-purple-500/80 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-4 flex flex-col justify-between group bg-white dark:bg-slate-900 border-slate-200/80">
      <div className="space-y-3.5">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors">
              {city.name}
            </h3>
            <span className="text-xs font-medium text-slate-500">
              {city.context} &bull; {city.country}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              className={clsx(
                "px-3 py-1 rounded-full text-xs font-black text-white shadow-xs tracking-tight flex items-center gap-1",
                snapshot.aqi <= 50 && "bg-purple-600 shadow-purple-500/30",
                snapshot.aqi > 50 && snapshot.aqi <= 100 && "bg-amber-600 shadow-amber-500/30",
                snapshot.aqi > 100 && snapshot.aqi <= 150 && "bg-orange-600 shadow-orange-500/30",
                snapshot.aqi > 150 && snapshot.aqi <= 200 && "bg-rose-600 shadow-rose-500/30",
                snapshot.aqi > 200 && snapshot.aqi <= 300 && "bg-purple-800 shadow-purple-500/30",
                snapshot.aqi > 300 && "bg-red-950 shadow-rose-900/50"
              )}
            >
              <Gauge className="w-3 h-3" />
              <span>AQI {snapshot.aqi}</span>
            </span>
            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
              {categoryInfo.label}
            </span>
          </div>
        </div>

        <div>
          <DataSourceBadge origin={snapshot.dataSource} updatedAt={snapshot.updatedAt} />
        </div>

        <div className="p-3.5 bg-slate-50/80 dark:bg-slate-800/40 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-2">
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="text-slate-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              PM2.5 Level:
            </span>
            <span className="font-bold font-mono text-slate-900 dark:text-white">
              {snapshot.pollutants.pm2_5.value} µg/m³
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-teal-600" />
              Surface Wind:
            </span>
            <span className="font-bold font-mono text-slate-900 dark:text-white">
              {snapshot.weather.windSpeed} km/h
            </span>
          </div>
          <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
            <span className="text-slate-500 flex items-center gap-1.5">
              <CloudSun className="w-3.5 h-3.5 text-amber-500" />
              Atmosphere:
            </span>
            <span className="font-semibold text-purple-700 dark:text-purple-300">
              {snapshot.weather.conditionText}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {categoryInfo.summary}
        </p>
      </div>

      <Link
        href={`/dashboard?city=${encodeURIComponent(city.name)}&lat=${city.lat}&lon=${city.lon}`}
        className="w-full text-xs font-bold flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white rounded-xl py-2.5 px-4 min-h-[44px] text-slate-800 dark:text-slate-100 bg-slate-50/50 dark:bg-slate-800/50 transition-all duration-200"
        aria-label={`View live city dashboard for ${city.name}`}
      >
        <span>View {city.name} Dashboard</span>
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </Card>
  );
}
