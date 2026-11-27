import { LocationInfo } from "@/lib/types";
import { MapPin } from "lucide-react";

export const POPULAR_CITIES: LocationInfo[] = [
  { name: "New Delhi", country: "India", latitude: 28.61, longitude: 77.21 },
  { name: "London", country: "United Kingdom", latitude: 51.51, longitude: -0.13 },
  { name: "New York", country: "United States", latitude: 40.71, longitude: -74.01 },
  { name: "Beijing", country: "China", latitude: 39.9, longitude: 116.4 },
  { name: "Los Angeles", country: "United States", latitude: 34.05, longitude: -118.24 },
  { name: "Tokyo", country: "Japan", latitude: 35.68, longitude: 139.69 },
];

interface PopularCitiesGridProps {
  onSelectCity: (city: LocationInfo) => void;
}

/**
 * Grid of quick-select metropolitan hubs with modern pill styling.
 */
export function PopularCitiesGrid({ onSelectCity }: PopularCitiesGridProps) {
  return (
    <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
        Popular Global Metropolises
      </span>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {POPULAR_CITIES.map((city, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelectCity(city)}
            className="group p-2.5 text-left rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-purple-500/80 hover:bg-purple-500/5 dark:hover:bg-purple-950/20 text-slate-700 dark:text-slate-300 font-medium transition-all flex items-center justify-between"
          >
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-purple-600 transition-colors">
                {city.name}
              </div>
              <div className="text-[10px] text-slate-500">{city.country}</div>
            </div>
            <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-600 transition-colors shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
