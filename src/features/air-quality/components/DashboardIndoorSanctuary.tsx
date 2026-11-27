import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FamilyChecklist } from "@/features/air-quality/FamilyChecklist";
import { IndoorScoreResult } from "@/lib/indoor";
import Link from "next/link";
import { Home, Lightbulb, ArrowRight } from "lucide-react";

interface DashboardIndoorSanctuaryProps {
  indoorScore: IndoorScoreResult;
}

/**
 * Indoor air sanctuary card alongside family vulnerability checklist.
 */
export function DashboardIndoorSanctuary({ indoorScore }: DashboardIndoorSanctuaryProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <Card className="lg:col-span-6 flex flex-col justify-between space-y-4 border-slate-200/80">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Home className="w-4 h-4 text-purple-600" aria-hidden="true" />
              <span>Indoor Clean-Air Status</span>
            </h3>
            <span className="text-xs px-3 py-1 rounded-full font-bold uppercase bg-purple-500/15 text-purple-800 dark:text-purple-300 border border-purple-500/25">
              Score: {indoorScore.score}/100
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Based on your current filtration and ventilation timing, your home indoor air quality
            rating is{" "}
            <strong className="text-purple-700 dark:text-purple-400 font-bold uppercase">
              {indoorScore.rating.replace("_", " ")}
            </strong>
            .
          </p>

          {indoorScore.priorityActions.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 text-xs flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200 block mb-0.5">
                  Recommended Hack:
                </span>
                <span className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {indoorScore.priorityActions[0]}
                </span>
              </div>
            </div>
          )}
        </div>

        <Link
          href="/indoor-lab"
          className="block pt-2"
          aria-label="Run full room assessment in Indoor Lab"
        >
          <Button variant="outline" size="sm" className="w-full text-xs font-bold gap-1.5">
            <span>Run Full Room Assessment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </Card>

      <div className="lg:col-span-6">
        <FamilyChecklist />
      </div>
    </div>
  );
}
