import { PollutantDetail } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck } from "lucide-react";
import { clsx } from "clsx";

interface PollutantGridProps {
  pollutants: {
    pm2_5: PollutantDetail;
    pm10: PollutantDetail;
    no2?: PollutantDetail;
    ozone?: PollutantDetail;
    so2?: PollutantDetail;
    co?: PollutantDetail;
  };
}

export function PollutantGrid({ pollutants }: PollutantGridProps) {
  const items = [
    { key: "pm2_5", data: pollutants.pm2_5, primary: true },
    { key: "pm10", data: pollutants.pm10, primary: true },
    ...(pollutants.no2 ? [{ key: "no2", data: pollutants.no2, primary: false }] : []),
    ...(pollutants.ozone ? [{ key: "ozone", data: pollutants.ozone, primary: false }] : []),
    ...(pollutants.so2 ? [{ key: "so2", data: pollutants.so2, primary: false }] : []),
  ];

  return (
    <Card className="border-slate-200/80">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800 mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Individual Pollutant Breakdown
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time concentration levels vs. WHO guidelines
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-purple-600" />
          <span>WHO 24h Guidelines</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
        {items.map(({ key, data, primary }) => {
          const ratio = Math.min(2.5, data.value / (data.safeLimit || 1));
          const percent = Math.min(100, Math.round((ratio / 2.5) * 100));

          return (
            <div
              key={key}
              className={clsx(
                "p-4 rounded-2xl border transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 flex flex-col justify-between space-y-3",
                primary
                  ? "bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80 shadow-2xs"
                  : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800"
              )}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {data.label}
                  </span>
                  <Badge variant={data.status}>{data.status.toUpperCase()}</Badge>
                </div>

                <div className="flex items-baseline gap-1.5 my-1">
                  <span className="text-2xl font-black text-slate-900 dark:text-white font-mono tracking-tight">
                    {data.value}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{data.unit}</span>
                </div>
              </div>

              {/* Progress bar vs safe limit */}
              <div className="space-y-1.5 pt-1">
                <div className="w-full bg-slate-200/90 dark:bg-slate-700/80 h-2 rounded-full overflow-hidden">
                  <div
                    className={clsx(
                      "h-full rounded-full transition-all duration-500",
                      data.status === "good"
                        ? "bg-purple-500"
                        : data.status === "moderate"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                    )}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-semibold text-slate-500">
                  <span>0</span>
                  <span>
                    Limit: {data.safeLimit} {data.unit}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
