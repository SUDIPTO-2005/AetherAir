"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Search } from "lucide-react";
import { loadUserProfile } from "@/lib/storage";
import { WinterInversionEducation } from "@/features/explorer/components/WinterInversionEducation";
import { PollutantAnatomy } from "@/features/explorer/components/PollutantAnatomy";
import { AqiSpectrumGuide } from "@/features/explorer/components/AqiSpectrumGuide";

/**
 * Educational portal explaining winter temperature inversions, criteria pollutants,
 * and standard AQI calculation categories.
 */
export function ExplorerPage() {
  const [profile] = useState(loadUserProfile());

  return (
    <>
      <Navbar currentLocationName={profile.locationName} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
          <div className="space-y-2 pb-2 border-b border-slate-200/60 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20">
                Pollution Explorer
              </span>
              <span className="text-xs text-slate-500">Atmospheric Science Education</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5 tracking-tight">
              <Search className="w-6 h-6 text-purple-600" aria-hidden="true" />
              <span>Understanding Urban Air Pollution</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Clear scientific explanations of atmospheric pollutants, health effects, and winter
              smog mechanisms.
            </p>
          </div>

          <WinterInversionEducation />
          <PollutantAnatomy />
          <AqiSpectrumGuide />
        </main>
      </div>
    </>
  );
}

export default ExplorerPage;
