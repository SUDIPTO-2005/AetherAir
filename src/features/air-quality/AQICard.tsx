import { AirQualitySnapshot } from "@/lib/types";
import { getAQICategoryInfo } from "@/lib/aqi";
import { Card } from "@/components/ui/Card";
import { DataSourceBadge } from "@/components/ui/DataSourceBadge";
import { ShieldAlert, AlertTriangle, CheckCircle, Info, HeartPulse } from "lucide-react";

interface AQICardProps {
  snapshot: AirQualitySnapshot;
}

export function AQICard({ snapshot }: AQICardProps) {
  const categoryInfo = getAQICategoryInfo(snapshot.aqi, snapshot.standard);

  const getStatusIcon = () => {
    switch (categoryInfo.key) {
      case "good":
        return <CheckCircle className="w-5 h-5 text-purple-500" aria-hidden="true" />;
      case "moderate":
        return <Info className="w-5 h-5 text-amber-500" aria-hidden="true" />;
      case "sensitive":
      case "unhealthy":
        return <AlertTriangle className="w-5 h-5 text-orange-500" aria-hidden="true" />;
      case "very_unhealthy":
      case "hazardous":
        return <ShieldAlert className="w-5 h-5 text-rose-600" aria-hidden="true" />;
    }
  };

  // Calculate circular gauge stroke offset (0 - 500 AQI scale)
  const aqiPercentage = Math.min(100, Math.max(5, (snapshot.aqi / 350) * 100));
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (aqiPercentage / 100) * circumference;

  return (
    <Card className="border border-slate-200/80 dark:border-slate-800 shadow-md overflow-hidden relative bg-white dark:bg-slate-900">
      {/* Background atmospheric ambient gradient */}
      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ backgroundColor: categoryInfo.color }}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Current Air Quality Index &bull;{" "}
            {snapshot.standard === "US_AQI" ? "US EPA Standard" : "European Standard"}
          </span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <span>{snapshot.location.name}</span>
            {snapshot.location.country && (
              <span className="text-sm font-medium text-slate-500">
                ({snapshot.location.country})
              </span>
            )}
          </h2>
        </div>
        <DataSourceBadge origin={snapshot.dataSource} updatedAt={snapshot.updatedAt} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-center">
        {/* Large Radial/Circular AQI Gauge Meter */}
        <div className="md:col-span-5 flex items-center gap-6">
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            {/* SVG Radial Meter */}
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth="9"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke={categoryInfo.color}
                strokeWidth="9"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Inner Center Display */}
            <div
              className="absolute inset-2.5 rounded-full flex flex-col items-center justify-center font-bold shadow-inner"
              style={{ backgroundColor: `${categoryInfo.color}15` }}
              aria-label={`AQI Value: ${snapshot.aqi}`}
            >
              <span
                className="text-3xl font-black tracking-tight"
                style={{ color: categoryInfo.color }}
              >
                {snapshot.aqi}
              </span>
              <span className="text-[9px] font-extrabold tracking-widest uppercase text-slate-500">
                AQI
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              {getStatusIcon()}
              <span
                className="text-xl font-black tracking-tight"
                style={{ color: categoryInfo.color }}
              >
                {categoryInfo.label}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              {categoryInfo.summary}
            </p>
          </div>
        </div>

        {/* Health Implications & Context */}
        <div className="md:col-span-7 bg-slate-50/80 dark:bg-slate-800/40 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
              <HeartPulse className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="space-y-1.5 text-xs">
              <strong className="text-slate-900 dark:text-slate-100 font-bold text-sm block">
                What this means for your household:
              </strong>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {categoryInfo.healthImplications}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
