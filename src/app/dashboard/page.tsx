"use client";

import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { LocationModal } from "@/components/layout/LocationModal";
import { AQICard } from "@/features/air-quality/AQICard";
import { PollutantGrid } from "@/features/air-quality/PollutantGrid";
import { WeatherCard } from "@/features/air-quality/WeatherCard";
import { TrendChart } from "@/features/air-quality/TrendChart";
import { WinterSmogBanner } from "@/features/winter-smog/WinterSmogBanner";
import { Button } from "@/components/ui/Button";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { loadTrackedActions } from "@/lib/storage";
import { generateRecommendations } from "@/lib/recommendations";
import { calculateIndoorScore } from "@/lib/indoor";
import { calculatePersonalImpact } from "@/lib/sustainability";
import { getFallbackDemoData } from "@/server/demo-data";
import { useDashboardData } from "@/features/air-quality/hooks/useDashboardData";
import { DashboardHealthGuidance } from "@/features/air-quality/components/DashboardHealthGuidance";
import { DashboardIndoorSanctuary } from "@/features/air-quality/components/DashboardIndoorSanctuary";
import { DashboardImpactBanner } from "@/features/air-quality/components/DashboardImpactBanner";
import Link from "next/link";
import { Sparkles, Calendar } from "lucide-react";

function DashboardContent() {
  const {
    profile,
    airData,
    isLoading,
    isRefreshing,
    isLocationModalOpen,
    setIsLocationModalOpen,
    handleSelectLocation,
    handleRefresh,
  } = useDashboardData();

  const snapshot = airData ?? getFallbackDemoData();
  const recs = generateRecommendations(snapshot, profile ?? {});
  const indoorScore = calculateIndoorScore({ hasPurifier: profile?.hasAirPurifier }, snapshot.aqi);
  const tracked = loadTrackedActions();
  const impact = calculatePersonalImpact(tracked);

  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <Navbar
        currentLocationName={snapshot.location.name}
        onOpenLocationSearch={() => setIsLocationModalOpen(true)}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 space-y-7 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/60 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formattedDate} &bull; Urban Environmental Intelligence</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Good day, {profile?.locationName ?? snapshot.location.name} Resident
              </h1>
            </div>

            <Link href="/advisor" aria-label="Open AetherAir AI assistant">
              <Button
                size="md"
                className="gap-2 self-start sm:self-auto font-bold shadow-md shadow-purple-600/20"
              >
                <Sparkles className="w-4 h-4 text-purple-200" aria-hidden="true" />
                <span>Ask AetherAir AI</span>
              </Button>
            </Link>
          </div>

          <WinterSmogBanner
            isActive={snapshot.isWinterSmogActive}
            aqi={snapshot.aqi}
            tempC={snapshot.weather.temperature}
            windSpeed={snapshot.weather.windSpeed}
          />

          {isLoading ? (
            <LoadingSkeleton className="h-52 w-full" />
          ) : (
            <AQICard snapshot={snapshot} />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <PollutantGrid pollutants={snapshot.pollutants} />
            </div>
            <div className="lg:col-span-4">
              <WeatherCard weather={snapshot.weather} />
            </div>
          </div>

          <TrendChart data={snapshot.hourly} />

          <DashboardHealthGuidance
            pm25Value={snapshot.pollutants.pm2_5.value}
            recommendations={recs}
          />

          <DashboardIndoorSanctuary indoorScore={indoorScore} />

          <DashboardImpactBanner
            totalCompleted={impact.totalCompleted}
            totalEmissionsSavedKg={impact.totalEmissionsSavedKg}
          />
        </main>
      </div>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onSelectLocation={handleSelectLocation}
      />
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 flex items-center justify-center">
          <LoadingSkeleton className="h-64 w-full max-w-3xl" />
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
