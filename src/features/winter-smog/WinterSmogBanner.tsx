import { Snowflake, ArrowRight } from "lucide-react";
import Link from "next/link";

interface WinterSmogBannerProps {
  isActive: boolean;
  aqi?: number;
  tempC: number;
  windSpeed: number;
}

export function WinterSmogBanner({ isActive, aqi: _aqi, tempC, windSpeed }: WinterSmogBannerProps) {
  if (!isActive) return null;

  return (
    <div
      role="alert"
      className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 text-white p-6 rounded-3xl shadow-xl border border-amber-500/40 space-y-4 relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-inner">
            <Snowflake className="w-7 h-7 animate-spin-slow" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase font-black tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 shadow-xs">
                Winter Smog Alert Active
              </span>
              <span className="text-xs text-amber-300 font-semibold">
                Thermal Inversion Trapping
              </span>
            </div>
            <h3 className="text-lg font-black text-white mt-1 tracking-tight">
              Cold Air ({tempC}°C) & Stagnant Wind ({windSpeed} km/h) Trapping PM2.5
            </h3>
          </div>
        </div>

        <Link
          href="/explorer"
          className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all self-start sm:self-auto border border-white/10 hover:border-white/25 shadow-xs"
        >
          <span>Why Inversions Happen</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs pt-1 relative z-10">
        <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
          <strong className="block text-amber-300 font-bold text-xs">
            1. Keep Morning Windows Sealed
          </strong>
          <span className="text-slate-300 leading-relaxed text-[11px] block">
            Cold surface air traps vehicular exhaust at ground level until afternoon solar warming.
          </span>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
          <strong className="block text-amber-300 font-bold text-xs">
            2. Eliminate Unnecessary Idling
          </strong>
          <span className="text-slate-300 leading-relaxed text-[11px] block">
            Zero-idling prevents localized toxic micro-clouds where children and commuters breathe.
          </span>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 space-y-1">
          <strong className="block text-amber-300 font-bold text-xs">
            3. Avoid Any Biomass Burning
          </strong>
          <span className="text-slate-300 leading-relaxed text-[11px] block">
            Dry leaves or wood burning under inversion immediately spikes neighborhood PM2.5 past
            400 µg/m³.
          </span>
        </div>
      </div>
    </div>
  );
}
