"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { ImpactMetrics } from "@/features/impact/ImpactMetrics";
import { TrackedActionItem } from "@/lib/types";
import { loadTrackedActions, loadUserProfile } from "@/lib/storage";
import { Award, Sparkles, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function ImpactPage() {
  const [profile] = useState(loadUserProfile());
  const [actions, setActions] = useState<TrackedActionItem[]>([]);

  useEffect(() => {
    setActions(loadTrackedActions());
  }, []);

  return (
    <>
      <Navbar currentLocationName={profile.locationName} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-7">
          <div className="space-y-2 pb-2 border-b border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20">
                Impact Tracker
              </span>
              <span className="text-xs text-slate-500">Measurable Contributions</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
              <Award className="w-6 h-6 text-purple-600" aria-hidden="true" />
              <span>My Clean-Air Impact</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Track your daily choices and their transparently calculated reductions in carbon
              emissions and ambient PM2.5.
            </p>
          </div>

          <ImpactMetrics actions={actions} />

          {/* Action Log History */}
          <Card className="space-y-4 border-slate-200/80">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Completed Actions Log ({actions.length})
                </h3>
              </div>
            </div>

            {actions.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500 space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400 mb-2">
                  <Sparkles className="w-5 h-5" />
                </div>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  No sustainable actions recorded yet today.
                </p>
                <p className="text-slate-400">
                  Head over to Sustainable Choices to adopt low-emission habits!
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto">
                {actions.map((act) => (
                  <div
                    key={act.id}
                    className="p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between text-xs hover:border-slate-300 transition-colors"
                  >
                    <div>
                      <strong className="block text-slate-900 dark:text-white font-bold text-sm">
                        {act.title}
                      </strong>
                      <span className="text-slate-500 text-[11px]">
                        {new Date(act.timestamp).toLocaleDateString()} at{" "}
                        {new Date(act.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-purple-700 dark:text-purple-400 font-bold font-mono block">
                        -{act.emissionsSavedKg} kg CO2e
                      </span>
                      <span className="text-teal-600 font-medium text-[11px]">
                        -{act.pmAvoidedGrams} g PM2.5
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </main>
      </div>
    </>
  );
}
