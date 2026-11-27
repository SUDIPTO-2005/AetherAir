import { StructuredRecommendation } from "@/lib/types";
import { RecommendationCard } from "@/features/air-quality/RecommendationCard";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

interface DashboardHealthGuidanceProps {
  pm25Value: number;
  recommendations: StructuredRecommendation[];
}

/**
 * Health recommendations section with link to smart routine planner.
 */
export function DashboardHealthGuidance({
  pm25Value,
  recommendations,
}: DashboardHealthGuidanceProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-600" aria-hidden="true" />
            <span>Today&apos;s Personalized Health Guidance</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Grounded in current PM2.5 levels ({pm25Value} µg/m³) and your household profile
          </p>
        </div>

        <Link
          href="/planner"
          className="text-xs font-bold text-purple-700 dark:text-purple-400 hover:text-purple-800 flex items-center gap-1.5 self-start sm:self-auto group"
          aria-label="View Full Day Schedule in Smart Routine Planner"
        >
          <span>View Full Day Schedule</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {recommendations.slice(0, 4).map((rec) => (
          <RecommendationCard key={rec.id} recommendation={rec} />
        ))}
      </div>
    </div>
  );
}
