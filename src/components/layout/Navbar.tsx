"use client";

import { useState } from "react";
import Link from "next/link";
import { Wind, MapPin, Bell, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  currentLocationName?: string;
  onOpenLocationSearch?: () => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function Navbar({
  currentLocationName = "New Delhi",
  onOpenLocationSearch,
  onRefresh,
  isRefreshing,
}: NavbarProps) {
  const [hasAlert] = useState(true);

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Brand - AetherAir */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="AetherAir Home">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-purple-500/25 transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/40">
            <Wind
              className="w-5 h-5 transition-transform group-hover:rotate-12"
              aria-hidden="true"
            />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              AetherAir
              <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300/40">
                AI Urban
              </span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 hidden sm:block tracking-tight">
              Breathe Smarter, Live Safer
            </span>
          </div>
        </Link>

        {/* Location selector and interactive controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenLocationSearch}
            className="flex items-center gap-2 text-xs sm:text-sm font-semibold rounded-xl border-slate-200/90 dark:border-slate-700 hover:border-purple-500 transition-all group"
            aria-label={`Current location: ${currentLocationName}. Click to change location.`}
          >
            <div className="relative flex items-center justify-center">
              <MapPin
                className="w-4 h-4 text-purple-600 transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
            <span className="max-w-[120px] sm:max-w-[160px] truncate">{currentLocationName}</span>
          </Button>

          {onRefresh && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRefresh}
              isLoading={isRefreshing}
              aria-label="Refresh live air quality data"
              title="Refresh live data"
              className="text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-300"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1 ${isRefreshing ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
          )}

          <Link href="/advisor" aria-label="Open AI Advisor">
            <Button size="sm" className="hidden md:flex items-center gap-1.5 font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-purple-200" aria-hidden="true" />
              <span>AI Advisor</span>
            </Button>
          </Link>

          <Link
            href="/settings"
            aria-label="Settings and alert preferences"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all min-h-[36px]"
          >
            <div className="relative">
              <Bell className="w-4 h-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
              {hasAlert && (
                <span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-purple-500 animate-pulse"
                  aria-hidden="true"
                />
              )}
            </div>
            <span className="hidden sm:inline">Settings</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
