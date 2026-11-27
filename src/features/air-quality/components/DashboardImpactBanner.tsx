import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Award, ArrowRight, Sparkles } from "lucide-react";

interface DashboardImpactBannerProps {
  totalCompleted: number;
  totalEmissionsSavedKg: number;
}

/**
 * Banner highlighting personal emissions avoided and actions logged.
 */
export function DashboardImpactBanner({
  totalCompleted,
  totalEmissionsSavedKg,
}: DashboardImpactBannerProps) {
  return (
    <Card className="bg-gradient-to-r from-slate-950 via-slate-900 to-purple-950 text-white p-6 sm:p-7 border border-purple-500/30 rounded-3xl shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Your Clean-Air Contribution</span>
          </div>
          <h3 className="text-xl font-black tracking-tight">
            {totalCompleted} sustainable actions logged &bull;{" "}
            <span className="text-purple-400 font-mono">{totalEmissionsSavedKg} kg CO2e</span>{" "}
            avoided
          </h3>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Every reduced cold start and anti-idling habit decreases ground-level PM2.5 in your
            neighborhood and protects vulnerable lungs.
          </p>
        </div>

        <Link
          href="/impact"
          className="self-start sm:self-auto shrink-0"
          aria-label="View personal Environmental Impact Tracker"
        >
          <Button size="md" className="font-bold shadow-md shadow-purple-500/20 gap-2">
            <Sparkles className="w-4 h-4" />
            <span>View Impact Tracker</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
