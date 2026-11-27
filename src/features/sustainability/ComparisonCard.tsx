"use client";

import { useState } from "react";
import { SustainableAlternativeComparison } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Check, Plus, Leaf } from "lucide-react";
import { clsx } from "clsx";
import { CalculationDisclosure } from "./components/CalculationDisclosure";
import { EnvironmentalSavingsBox } from "./components/EnvironmentalSavingsBox";

interface ComparisonCardProps {
  item: SustainableAlternativeComparison;
  onAddAction?: (item: SustainableAlternativeComparison) => void;
  isAdded?: boolean;
}

function getDifficultyBadge(d: SustainableAlternativeComparison["difficulty"]) {
  switch (d) {
    case "easy":
      return "bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-500/25";
    case "medium":
      return "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25";
    case "hard":
      return "bg-rose-500/10 text-rose-800 dark:text-rose-300 border-rose-500/25";
  }
}

/**
 * Card comparing baseline lifestyle choices with cleaner alternatives,
 * calculating avoided CO2e and PM2.5 with full formula transparency.
 */
export function ComparisonCard({ item, onAddAction, isAdded }: ComparisonCardProps) {
  const [showFormula, setShowFormula] = useState(false);

  return (
    <Card className="flex flex-col justify-between space-y-4 hover:border-purple-500/60 hover:shadow-lg transition-all duration-300 border-slate-200/80">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={clsx(
                  "text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border",
                  getDifficultyBadge(item.difficulty)
                )}
              >
                {item.difficulty} Effort
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {item.costImpact.replace("_", " ")}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
              {item.title}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Current Practice
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed block">
              {item.baselineChoice}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-500/5 dark:bg-purple-950/30 border border-purple-500/20 space-y-1">
            <span className="text-[10px] font-bold text-purple-800 dark:text-purple-300 uppercase tracking-wider block flex items-center gap-1">
              <Leaf className="w-3 h-3 text-purple-600" aria-hidden="true" />
              <span>Cleaner Alternative</span>
            </span>
            <span className="text-purple-900 dark:text-purple-100 font-semibold leading-relaxed block">
              {item.sustainableChoice}
            </span>
          </div>
        </div>

        <EnvironmentalSavingsBox
          co2eRange={item.emissionsAvoidedKgCO2ePerTripOrDay}
          pm25Range={item.pm25AvoidedGrams}
          showFormula={showFormula}
          onToggleFormula={() => setShowFormula(!showFormula)}
        />

        {showFormula && (
          <CalculationDisclosure
            assumptions={item.assumptions}
            formula={item.formula}
            sourceCitation={item.sourceCitation}
          />
        )}
      </div>

      {onAddAction && (
        <Button
          variant={isAdded ? "secondary" : "primary"}
          size="sm"
          onClick={() => onAddAction(item)}
          disabled={isAdded}
          className="w-full text-xs font-bold gap-1.5"
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5 text-purple-600" />
              <span>Added to Today&apos;s Plan</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Adopt Alternative Routine</span>
            </>
          )}
        </Button>
      )}
    </Card>
  );
}
