import { useState } from "react";
import { StructuredRecommendation } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import { clsx } from "clsx";

interface RecommendationCardProps {
  recommendation: StructuredRecommendation;
  onToggleComplete?: (id: string) => void;
}

export function RecommendationCard({ recommendation, onToggleComplete }: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      className={clsx(
        "transition-all duration-200 border-l-4",
        recommendation.completed
          ? "border-l-purple-500 bg-purple-50/30 dark:bg-purple-950/20"
          : "border-l-teal-600 bg-white dark:bg-slate-900 border-slate-200/80"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          {onToggleComplete && (
            <button
              type="button"
              onClick={() => onToggleComplete(recommendation.id)}
              className="mt-0.5 text-slate-400 hover:text-purple-600 focus:outline-purple-600 rounded-lg p-0.5 transition-colors"
              aria-label={
                recommendation.completed
                  ? `Mark "${recommendation.action}" as incomplete`
                  : `Mark "${recommendation.action}" as completed`
              }
            >
              <CheckCircle2
                className={clsx(
                  "w-5 h-5 transition-colors",
                  recommendation.completed
                    ? "text-purple-600 fill-purple-100 dark:fill-purple-950"
                    : "text-slate-300"
                )}
                aria-hidden="true"
              />
            </button>
          )}

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20">
                {recommendation.category}
              </span>
              <span className="text-xs font-medium text-slate-500">
                Confidence: {Math.round(recommendation.confidence * 100)}%
              </span>
              {recommendation.isGeneral && (
                <span className="text-[10px] text-slate-400 italic">(General guidance)</span>
              )}
            </div>

            <h4
              className={clsx(
                "text-sm font-bold text-slate-900 dark:text-white leading-snug",
                recommendation.completed && "line-through text-slate-500 dark:text-slate-400"
              )}
            >
              {recommendation.action}
            </h4>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {recommendation.reason}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 self-start transition-colors"
          aria-expanded={expanded}
          aria-label="Toggle details: evidence and expected benefit"
        >
          <ChevronDown
            className={clsx("w-4 h-4 transition-transform duration-200", expanded && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Expanded Grounded Evidence & Benefit */}
      {expanded && (
        <div className="mt-3.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs animate-in fade-in duration-200">
          <div className="bg-slate-50/80 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <strong className="block text-slate-700 dark:text-slate-300 mb-1 font-semibold">
              Grounded Data Evidence:
            </strong>
            <span className="text-slate-600 dark:text-slate-400 font-mono text-[11px]">
              {recommendation.evidence}
            </span>
          </div>

          <div className="bg-purple-50/70 dark:bg-purple-950/30 p-3 rounded-xl border border-purple-200/70 dark:border-purple-800/60">
            <div className="flex items-center gap-1.5 text-purple-800 dark:text-purple-300 mb-1 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <strong>Expected Benefit:</strong>
            </div>
            <span className="text-purple-900 dark:text-purple-200 text-[11px] leading-relaxed">
              {recommendation.expectedBenefit}
            </span>
          </div>
        </div>
      )}
    </Card>
  );
}
