import Link from "next/link";
import { MEDICAL_DISCLAIMER } from "@/lib/constants";
import { ShieldAlert, Wind, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-14 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 text-xs mt-auto">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Medical and Health Disclaimer Banner */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 flex items-start gap-4 shadow-xl">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
            <ShieldAlert className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="font-bold text-slate-200 text-sm block">
              Public Health & Medical Advisory Disclaimer
            </span>
            <p className="text-slate-400 text-xs leading-relaxed">{MEDICAL_DISCLAIMER}</p>
          </div>
        </div>

        {/* Footer Links & Credits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-white font-extrabold text-base">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-purple-600 to-teal-500 flex items-center justify-center text-white shadow-xs">
                <Wind className="w-4 h-4" />
              </div>
              <span>AetherAir</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Breathe Smarter, Live Safer. Providing transparent real-time urban environmental
              intelligence and sustainable lifestyle planning.
            </p>
          </div>

          <div>
            <span className="font-bold text-slate-200 uppercase tracking-wider text-[11px] block mb-3.5">
              Core Modules
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/dashboard" className="hover:text-purple-400 transition-colors">
                  Air Intelligence Dashboard
                </Link>
              </li>
              <li>
                <Link href="/advisor" className="hover:text-purple-400 transition-colors">
                  Clean-Air AI Advisor
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-purple-400 transition-colors">
                  Daily Routine Planner
                </Link>
              </li>
              <li>
                <Link href="/indoor-lab" className="hover:text-purple-400 transition-colors">
                  Indoor Air Quality Lab
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-bold text-slate-200 uppercase tracking-wider text-[11px] block mb-3.5">
              Community & Action
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/alternatives" className="hover:text-purple-400 transition-colors">
                  Sustainable Alternatives
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-purple-400 transition-colors">
                  Personal Impact Tracker
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-purple-400 transition-colors">
                  7-Day Commute Challenge
                </Link>
              </li>
              <li>
                <Link href="/explorer" className="hover:text-purple-400 transition-colors">
                  Winter Smog Inversion Explainer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-bold text-slate-200 uppercase tracking-wider text-[11px] block mb-3.5">
              Data Sources & Standards
            </span>
            <p className="text-slate-400 leading-relaxed mb-3">
              Real-time atmospheric modeling powered by{" "}
              <a
                href="https://open-meteo.com"
                target="_blank"
                rel="noreferrer"
                className="text-purple-400 hover:text-purple-300 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
              >
                <span>Open-Meteo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              . Calibrated against US AQI & European EEA indexes.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <span>Real-Time Environmental Telemetry</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>&copy; {new Date().getFullYear()} AetherAir &bull; Prompt Wars Challenge 6</div>
          <div className="flex items-center gap-4">
            <Link href="/settings" className="hover:text-slate-400">
              Settings
            </Link>
            <span>&bull;</span>
            <Link href="/explorer" className="hover:text-slate-400">
              Education
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
