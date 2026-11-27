"use client";

import { X, Search, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LocationInfo } from "@/lib/types";
import { useLocationSearch } from "./hooks/useLocationSearch";
import { PopularCitiesGrid } from "./components/PopularCitiesGrid";

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation: (loc: LocationInfo) => void;
}

/**
 * Modal dialog enabling users to query cities via Open-Meteo geocoding or browser GPS.
 */
export function LocationModal({ isOpen, onClose, onSelectLocation }: LocationModalProps) {
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    isLocating,
    errorMsg,
    handleSearch,
    handleUseGeolocation,
  } = useLocationSearch({ onSelectLocation, onClose });

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-200"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200/80 dark:border-slate-800 space-y-5 animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="location-dialog-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Change Monitored Location
              </h2>
              <span className="text-xs text-slate-500">Live global atmospheric telemetry</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <Button
          variant="outline"
          onClick={handleUseGeolocation}
          isLoading={isLocating}
          className="w-full flex items-center justify-center gap-2 border-purple-500/30 text-purple-800 dark:text-purple-300 bg-purple-500/5 hover:bg-purple-500/10 font-bold"
        >
          <Navigation className="w-4 h-4 text-purple-600" />
          <span>Use Current GPS Location</span>
        </Button>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city (e.g. Paris, Delhi, Chicago)..."
              className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 text-slate-900 dark:text-white focus:outline-purple-600 focus:bg-white dark:focus:bg-slate-800 transition-colors"
              aria-label="Search city name"
            />
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5"
              aria-hidden="true"
            />
          </div>
          <Button type="submit" isLoading={isSearching} size="md" className="font-bold">
            Search
          </Button>
        </form>

        {errorMsg && (
          <p
            className="text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 p-3 rounded-xl border border-rose-200 dark:border-rose-900/60"
            role="alert"
          >
            {errorMsg}
          </p>
        )}

        {searchResults.length > 0 && (
          <div className="space-y-1.5 max-h-56 overflow-y-auto">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Search Results
            </span>
            <div className="space-y-1">
              {searchResults.map((res, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onSelectLocation(res);
                    onClose();
                  }}
                  className="w-full text-left p-3 rounded-xl hover:bg-purple-50/70 dark:hover:bg-purple-950/30 border border-slate-100 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-800 transition-colors flex items-center justify-between"
                >
                  <div>
                    <strong className="text-sm font-bold text-slate-900 dark:text-white block">
                      {res.name}
                    </strong>
                    <span className="text-xs text-slate-500">
                      {res.admin1 ? `${res.admin1}, ` : ""}
                      {res.country}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-purple-600">Select &rarr;</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <PopularCitiesGrid
          onSelectCity={(city) => {
            onSelectLocation(city);
            onClose();
          }}
        />
      </div>
    </div>
  );
}
