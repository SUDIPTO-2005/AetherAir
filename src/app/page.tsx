import { Navbar } from "@/components/layout/Navbar";
import { LandingCityHotspots } from "@/features/air-quality/LandingCityHotspots";
import { LandingHero } from "@/features/landing/LandingHero";
import { LandingMethodology } from "@/features/landing/LandingMethodology";
import { LandingFeatures } from "@/features/landing/LandingFeatures";
import { Globe } from "lucide-react";

/**
 * Public landing page introducing the AetherAir platform, methodology, live hotspots,
 * and environmental health ecosystem.
 */
export default function LandingPage() {
  return (
    <>
      <Navbar currentLocationName="Global Explorer" />
      <main id="main-content" className="flex-1">
        <LandingHero />

        <section
          className="py-20 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800"
          aria-labelledby="hotspots-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20 text-xs font-bold uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 text-purple-600" />
                <span>Real-Time Urban Intelligence</span>
              </div>
              <h2
                id="hotspots-heading"
                className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
              >
                Explore Current Urban Hotspots
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Real atmospheric meteorological data from Open-Meteo, with automatic fallback
                protection.
              </p>
            </div>

            <LandingCityHotspots />
          </div>
        </section>

        <LandingMethodology />
        <LandingFeatures />
      </main>
    </>
  );
}
