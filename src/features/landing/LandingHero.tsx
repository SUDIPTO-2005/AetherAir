import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Sparkles, ArrowRight, CheckCircle2, ShieldAlert, HeartPulse, Wind } from "lucide-react";

/**
 * Landing page hero section highlighting atmospheric temperature inversion mitigation
 * and primary calls to action with world-class visual hierarchy.
 */
export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-24 md:pb-36 border-b border-slate-200/80 bg-gradient-to-b from-purple-50/40 via-white to-slate-50/50">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-purple-500/10 via-teal-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline and Actions */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/25 text-xs font-bold tracking-tight shadow-2xs backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
              </span>
              <Sparkles className="w-3.5 h-3.5 text-purple-600" aria-hidden="true" />
              <span>Urban Air Quality Assistant &bull; Prompt Wars Challenge 6</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Know Your Air. <br />
              <span className="text-gradient">Protect Your Family.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed font-normal">
              Severe winter smog and thermal inversions trap toxic microscopic particulates right
              where your children breathe. AetherAir provides real-time meteorological intelligence,
              personalized low-emission routines, DIY indoor filtration hacks, and verifiable
              clean-air alternatives.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link href="/dashboard" aria-label="Check my air quality on dashboard">
                <Button
                  size="lg"
                  className="w-full sm:w-auto shadow-lg shadow-purple-600/20 gap-2 font-bold"
                >
                  <span>Check My Air Quality</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </Link>

              <Link href="/advisor" aria-label="Explore AI Assistant conversational tool">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto gap-2 border-purple-500/40 text-purple-900 dark:text-purple-200 bg-white/80 hover:bg-purple-50 font-bold"
                >
                  <Sparkles className="w-4 h-4 text-purple-600" aria-hidden="true" />
                  <span>Explore AI Assistant</span>
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-600">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Open-Meteo Real-Time Data
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-600">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  US AQI Standard
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-950 flex items-center justify-center text-purple-600">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  100% Local-First Privacy
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Before/After Inversion Simulation Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl p-6 md:p-7 bg-slate-900 text-white shadow-2xl border border-slate-800 overflow-hidden group">
              <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-purple-500/20 to-teal-500/0 rounded-full blur-3xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-purple-400" />
                    <span className="text-xs uppercase font-extrabold text-slate-300 tracking-wider">
                      Atmospheric Inversion Engine
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                    Live Simulation
                  </span>
                </div>

                {/* Comparative Exposure Metrics */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-gradient-to-b from-rose-950/50 to-slate-900 border border-rose-800/60 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wide block">
                        Unmitigated Smog
                      </span>
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    </div>
                    <div className="text-3xl font-black text-rose-400 tracking-tight">AQI 268</div>
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      Cold air lid traps heavy vehicular fine PM2.5 within surface breathing zone.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-gradient-to-b from-purple-950/60 to-slate-900 border border-purple-600/60 space-y-2.5 shadow-glow">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wide block">
                        AetherAir Sanctuary
                      </span>
                      <HeartPulse className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                    <div className="text-3xl font-black text-purple-400 tracking-tight">AQI 38</div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      True HEPA continuous run, sealed window margins, and smart midday ventilation.
                    </p>
                  </div>
                </div>

                {/* Progress bar delta */}
                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-slate-300 text-[11px]">
                      Indoor Particulate Reduction:
                    </span>
                    <span className="text-purple-400 font-bold font-mono">85.8% Filtered</span>
                  </div>
                  <div className="w-full bg-slate-700/80 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-teal-400 h-full rounded-full w-[86%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
