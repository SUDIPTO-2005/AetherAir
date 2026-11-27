import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RotateCcw, Sparkles } from "lucide-react";

interface RoutineHeaderProgressProps {
  locationName: string;
  aqiContext: number;
  summary: string;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  isRegenerating?: boolean;
  onRegenerate: () => void;
}

/**
 * Top card showing routine metadata, completion progress bar, and regenerate button with modern styling.
 */
export function RoutineHeaderProgress({
  locationName,
  aqiContext,
  summary,
  completedCount,
  totalCount,
  progressPercent,
  isRegenerating,
  onRegenerate,
}: RoutineHeaderProgressProps) {
  return (
    <Card className="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-950 text-white border border-purple-500/30 rounded-3xl shadow-xl p-6 sm:p-7 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10 relative z-10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" aria-hidden="true" />
            <span className="text-xs uppercase font-extrabold tracking-wider text-purple-300">
              Personalized Clean-Air Day
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30 font-bold">
              AQI {aqiContext}
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">{locationName} Routine Schedule</h2>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">{summary}</p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onRegenerate}
          isLoading={isRegenerating}
          className="text-white border-purple-500/40 hover:bg-purple-900/60 self-start sm:self-auto text-xs font-bold gap-2"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Regenerate Routine</span>
        </Button>
      </div>

      <div className="pt-4 space-y-2 relative z-10">
        <div className="flex justify-between text-xs text-purple-200 font-semibold">
          <span>Daily Routine Completion</span>
          <span className="font-mono">
            {completedCount} of {totalCount} completed ({progressPercent}%)
          </span>
        </div>
        <div className="w-full bg-slate-800/80 h-2.5 rounded-full overflow-hidden border border-white/10">
          <div
            className="bg-gradient-to-r from-purple-500 to-teal-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
