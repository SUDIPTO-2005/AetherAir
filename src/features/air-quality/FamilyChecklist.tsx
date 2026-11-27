"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { CheckSquare, Square, HeartHandshake, Baby, UserCheck, Home } from "lucide-react";
import { clsx } from "clsx";

interface ChecklistItem {
  id: string;
  target: "children" | "elderly" | "household";
  title: string;
  description: string;
}

const DEFAULT_FAMILY_CHECKLIST: ChecklistItem[] = [
  {
    id: "fam-1",
    target: "children",
    title: "Relocate outdoor recess & school sports indoors",
    description:
      "Young lungs inhale more air per pound of body weight, accelerating fine particle deposition.",
  },
  {
    id: "fam-2",
    target: "elderly",
    title: "Verify rescue inhalers / cardiovascular medications are accessible",
    description:
      "PM2.5 exposure triggers systemic inflammation and vascular constriction within hours.",
  },
  {
    id: "fam-3",
    target: "children",
    title: "Ensure well-fitted pediatric N95 / KF94 respirators for transit",
    description: "Cloth masks provide under 20% filtration efficiency against sub-micron PM2.5.",
  },
  {
    id: "fam-4",
    target: "household",
    title: "Seal bedroom window cracks with weatherstripping tape",
    description: "Prevents nocturnal draft infiltration into sleeping areas.",
  },
  {
    id: "fam-5",
    target: "household",
    title: "Operate True HEPA air cleaner continuously on whisper mode",
    description: "Maintains a clean air sanctuary in the primary family living area.",
  },
];

export function FamilyChecklist() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({
    "fam-1": false,
    "fam-2": true,
    "fam-3": false,
    "fam-4": false,
    "fam-5": true,
  });

  const toggleItem = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(completed).filter(Boolean).length;

  const getTargetIcon = (target: ChecklistItem["target"]) => {
    switch (target) {
      case "children":
        return <Baby className="w-3.5 h-3.5 text-amber-600" />;
      case "elderly":
        return <UserCheck className="w-3.5 h-3.5 text-purple-600" />;
      case "household":
        return <Home className="w-3.5 h-3.5 text-teal-600" />;
    }
  };

  const getTargetBadgeStyle = (target: ChecklistItem["target"]) => {
    switch (target) {
      case "children":
        return "bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/20";
      case "elderly":
        return "bg-purple-500/10 text-purple-800 dark:text-purple-300 border-purple-500/20";
      case "household":
        return "bg-teal-500/10 text-teal-800 dark:text-teal-300 border-teal-500/20";
    }
  };

  return (
    <Card className="border-slate-200/80">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-purple-600" aria-hidden="true" />
            <span>Family Protection Checklist</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Safeguards for children, elderly parents, and sensitive individuals
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/15 text-purple-800 dark:text-purple-300 border border-purple-500/25">
          {completedCount} / {DEFAULT_FAMILY_CHECKLIST.length} completed
        </span>
      </div>

      <div className="space-y-2.5">
        {DEFAULT_FAMILY_CHECKLIST.map((item) => {
          const isDone = !!completed[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={clsx(
                "w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 min-h-[44px] group",
                isDone
                  ? "bg-purple-500/5 border-purple-500/30 dark:bg-purple-950/20 dark:border-purple-800/40"
                  : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-2xs"
              )}
              aria-pressed={isDone}
            >
              <div className="mt-0.5 shrink-0">
                {isDone ? (
                  <CheckSquare className="w-5 h-5 text-purple-600 fill-purple-100 dark:fill-purple-950" />
                ) : (
                  <Square className="w-5 h-5 text-slate-300 group-hover:text-slate-400" />
                )}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={clsx(
                      "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border flex items-center gap-1",
                      getTargetBadgeStyle(item.target)
                    )}
                  >
                    {getTargetIcon(item.target)}
                    <span>{item.target}</span>
                  </span>
                  <span
                    className={clsx(
                      "text-xs font-bold leading-snug transition-colors",
                      isDone
                        ? "line-through text-slate-400 dark:text-slate-500"
                        : "text-slate-900 dark:text-white"
                    )}
                  >
                    {item.title}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
