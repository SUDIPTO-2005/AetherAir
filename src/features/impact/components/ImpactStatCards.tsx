import { Card } from "@/components/ui/Card";
import { CheckCircle2, Wind, Award, Flame } from "lucide-react";
import { PersonalImpactResult } from "@/lib/sustainability";

interface ImpactStatCardsProps {
  impact: PersonalImpactResult;
}

/**
 * Overview cards displaying user actions logged, avoided CO2e, PM2.5, and streak days.
 */
export function ImpactStatCards({ impact }: ImpactStatCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="p-5 bg-purple-500/5 dark:bg-purple-950/30 border-purple-500/25 flex items-center gap-4 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-purple-600/20">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
            Actions Logged
          </span>
          <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {impact.totalCompleted}
          </span>
        </div>
      </Card>

      <Card className="p-5 bg-teal-500/5 dark:bg-teal-950/30 border-teal-500/25 flex items-center gap-4 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-teal-600/20">
          <Wind className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
            Avoided Emissions
          </span>
          <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {impact.totalEmissionsSavedKg}{" "}
            <span className="text-xs font-semibold text-slate-500">kg CO2e</span>
          </span>
        </div>
      </Card>

      <Card className="p-5 bg-sky-500/5 dark:bg-sky-950/30 border-sky-500/25 flex items-center gap-4 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-600/20">
          <Award className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
            Avoided PM2.5
          </span>
          <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {impact.totalPmAvoidedGrams}{" "}
            <span className="text-xs font-semibold text-slate-500">grams</span>
          </span>
        </div>
      </Card>

      <Card className="p-5 bg-amber-500/5 dark:bg-amber-950/30 border-amber-500/25 flex items-center gap-4 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-600/20">
          <Flame className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
            Active Days Streak
          </span>
          <span className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {impact.streakDays || 1}{" "}
            <span className="text-xs font-semibold text-slate-500">days</span>
          </span>
        </div>
      </Card>
    </div>
  );
}
