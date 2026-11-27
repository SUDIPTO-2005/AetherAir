import { DataSourceOrigin } from "@/lib/types";
import { Activity, Database, AlertCircle } from "lucide-react";
import { clsx } from "clsx";

interface DataSourceBadgeProps {
  origin: DataSourceOrigin;
  updatedAt?: string;
  className?: string;
}

export function DataSourceBadge({ origin, updatedAt, className }: DataSourceBadgeProps) {
  const formattedTime = updatedAt
    ? new Date(updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  if (origin === "live") {
    return (
      <div
        className={clsx(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-700 border border-purple-500/30 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800/60 shadow-2xs backdrop-blur-xs",
          className
        )}
        title="Live real-time feed from Open-Meteo"
        aria-label="Data source: Live Open-Meteo feed"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
        </span>
        <Activity className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" aria-hidden="true" />
        <span className="tracking-wide font-mono text-[11px] font-bold">LIVE DATA</span>
        {formattedTime && (
          <span className="text-slate-500 dark:text-slate-400 font-normal">{formattedTime}</span>
        )}
      </div>
    );
  }

  if (origin === "cached") {
    return (
      <div
        className={clsx(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-700 border border-sky-500/30 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60 shadow-2xs",
          className
        )}
        title="Cached air quality data from recent request"
        aria-label="Data source: Cached feed"
      >
        <Database className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
        <span className="tracking-wide font-mono text-[11px] font-bold">CACHED DATA</span>
        {formattedTime && (
          <span className="text-slate-500 dark:text-slate-400 font-normal">({formattedTime})</span>
        )}
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40 shadow-2xs",
        className
      )}
      title="Demo simulation data because live meteorological API was unreachable or demo mode enabled."
      aria-label="Data source: DEMO SIMULATION DATA"
    >
      <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
      <span className="tracking-wide font-mono text-[11px]">DEMO DATA (SIMULATED)</span>
    </div>
  );
}
