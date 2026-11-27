import { Card } from "@/components/ui/Card";
import { Leaf } from "lucide-react";
import { PLANT_PURIFICATION_FACTS } from "@/lib/indoor";

/**
 * Educational disclaimer section detailing peer-reviewed research on houseplant air-cleaning efficacy.
 */
export function PlantScienceCard() {
  return (
    <Card className="bg-gradient-to-r from-purple-500/5 via-teal-500/5 to-transparent border border-purple-500/20 shadow-2xs">
      <div className="flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
          <Leaf className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5 text-xs">
          <strong className="text-slate-900 dark:text-white font-bold block text-sm">
            Scientific Perspective: Do Houseplants Clean Urban Winter Smog?
          </strong>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {PLANT_PURIFICATION_FACTS.summary} {PLANT_PURIFICATION_FACTS.details}
          </p>
        </div>
      </div>
    </Card>
  );
}
