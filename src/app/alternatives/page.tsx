"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { ComparisonCard } from "@/features/sustainability/ComparisonCard";
import { SUSTAINABLE_ALTERNATIVES } from "@/lib/sustainability";
import { SustainableAlternativeComparison, TrackedActionItem } from "@/lib/types";
import { saveTrackedActions, loadTrackedActions, loadUserProfile } from "@/lib/storage";
import { RefreshCw, CheckCircle2 } from "lucide-react";

export default function AlternativesPage() {
  const [profile] = useState(loadUserProfile());
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddAction = (item: SustainableAlternativeComparison) => {
    const existing = loadTrackedActions();
    const newAction: TrackedActionItem = {
      id: `act-${Date.now()}`,
      actionId: item.id,
      title: item.title,
      timestamp: new Date().toISOString(),
      emissionsSavedKg: item.emissionsAvoidedKgCO2ePerTripOrDay[0],
      pmAvoidedGrams: item.pm25AvoidedGrams[0],
      category: item.category,
    };

    saveTrackedActions([...existing, newAction]);
    setAddedIds((prev) => new Set([...prev, item.id]));

    setToastMessage(`"${item.title}" added to your Impact Tracker and Daily Routine!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <>
      <Navbar currentLocationName={profile.locationName} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-7">
          <div className="space-y-2 pb-2 border-b border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20">
                Sustainable Alternatives
              </span>
              <span className="text-xs text-slate-500">Transparent Methodology</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
              <RefreshCw className="w-6 h-6 text-purple-600" aria-hidden="true" />
              <span>Small Changes. Cleaner Cities.</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Interactive comparisons of daily habits with calculated ranges of avoided greenhouse
              gases and particulate matter.
            </p>
          </div>

          {toastMessage && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-900 dark:text-purple-200 text-xs flex items-center gap-2.5 shadow-sm animate-in fade-in duration-200"
            >
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" aria-hidden="true" />
              <span className="font-semibold">{toastMessage}</span>
            </div>
          )}

          {/* Catalog of Sustainable Alternatives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SUSTAINABLE_ALTERNATIVES.map((item) => (
              <ComparisonCard
                key={item.id}
                item={item}
                onAddAction={handleAddAction}
                isAdded={addedIds.has(item.id)}
              />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
