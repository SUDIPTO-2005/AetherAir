import { IndoorScoreResult } from "@/lib/indoor";
import { Card } from "@/components/ui/Card";
import { AlertCircle, Gauge } from "lucide-react";
import { clsx } from "clsx";

interface AssessmentScoreCardProps {
  result: IndoorScoreResult;
  outdoorAqi: number;
}

function getScoreStyle(score: number) {
  if (score >= 85)
    return {
      text: "text-purple-700 dark:text-purple-300",
      bg: "bg-purple-500/10 border-purple-500/30",
      accent: "bg-purple-500",
    };
  if (score >= 65)
    return {
      text: "text-teal-700 dark:text-teal-300",
      bg: "bg-teal-500/10 border-teal-500/30",
      accent: "bg-teal-500",
    };
  if (score >= 45)
    return {
      text: "text-amber-700 dark:text-amber-300",
      bg: "bg-amber-500/10 border-amber-500/30",
      accent: "bg-amber-500",
    };
  return {
    text: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-500/10 border-rose-500/30",
    accent: "bg-rose-500",
  };
}

/**
 * Visual score indicator and sub-breakdown metric progress bars.
 */
export function AssessmentScoreCard({ result, outdoorAqi }: AssessmentScoreCardProps) {
  const style = getScoreStyle(result.score);

  return (
    <Card className="lg:col-span-5 flex flex-col justify-between space-y-4 border-slate-200/80">
      <div className="space-y-5">
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Gauge className="w-4 h-4 text-purple-600" />
            <span>Indoor Air Quality Score</span>
          </h3>
          <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {result.rating.replace("_", " ")}
          </span>
        </div>

        <div className="text-center py-3">
          <div
            className={clsx(
              "w-28 h-28 rounded-full border-4 mx-auto flex flex-col items-center justify-center font-black shadow-inner transition-all",
              style.bg,
              style.text
            )}
            aria-label={`Indoor clean air score: ${result.score} out of 100`}
          >
            <span className="text-4xl tracking-tight">{result.score}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">/ 100</span>
          </div>
          <p className="text-xs text-slate-500 mt-2.5 font-medium">
            Outdoor AQI Baseline: <span className="font-mono font-bold">{outdoorAqi}</span>
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <div className="flex justify-between text-slate-700 dark:text-slate-300 mb-1 font-medium">
              <span>Source Reduction</span>
              <span className="font-bold font-mono">
                {result.breakdown.sourceReductionScore} / 30
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-purple-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(result.breakdown.sourceReductionScore / 30) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-slate-700 dark:text-slate-300 mb-1 font-medium">
              <span>Active Filtration</span>
              <span className="font-bold font-mono">{result.breakdown.filtrationScore} / 30</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-teal-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(result.breakdown.filtrationScore / 30) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-slate-700 dark:text-slate-300 mb-1 font-medium">
              <span>Ventilation Strategy</span>
              <span className="font-bold font-mono">{result.breakdown.ventilationScore} / 25</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-sky-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(result.breakdown.ventilationScore / 25) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-slate-700 dark:text-slate-300 mb-1 font-medium">
              <span>Cleaning & Dust Control</span>
              <span className="font-bold font-mono">{result.breakdown.cleaningScore} / 15</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(result.breakdown.cleaningScore / 15) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {result.priorityActions.length > 0 && (
          <div className="p-3.5 bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl space-y-1.5 text-xs">
            <strong className="block text-amber-900 dark:text-amber-200 font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>Top Priority Improvement:</span>
            </strong>
            <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
              {result.priorityActions[0]}
            </p>
          </div>
        )}
      </div>

      <p className="text-[10px] text-slate-400 leading-tight italic pt-3 border-t border-slate-100 dark:border-slate-800">
        {result.heuristicDisclaimer}
      </p>
    </Card>
  );
}
