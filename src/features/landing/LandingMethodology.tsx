import { Activity, Flame, Bot, BarChart3 } from "lucide-react";

/**
 * 4-step methodology breakdown explaining data ingestion, inversion checks, AI, and impact formulas.
 */
export function LandingMethodology() {
  const steps = [
    {
      num: "01",
      icon: Activity,
      title: "Live Data Ingestion",
      desc: "Retrieves real-time PM2.5, PM10, Ozone, NO2, temperature, and wind speed from Open-Meteo with SSRF protection.",
      accent: "from-purple-500/20 to-purple-500/5 text-purple-700 dark:text-purple-300",
      iconColor: "text-purple-600",
    },
    {
      num: "02",
      icon: Flame,
      title: "Inversion Detection",
      desc: "Detects thermal inversion conditions (cold surface air + low wind) and immediately flags winter smog hazards.",
      accent: "from-amber-500/20 to-amber-500/5 text-amber-700 dark:text-amber-300",
      iconColor: "text-amber-600",
    },
    {
      num: "03",
      icon: Bot,
      title: "Grounded AI Advisor",
      desc: "Pairs current atmospheric measurements with your family profile to generate morning-to-night personalized action plans.",
      accent: "from-teal-500/20 to-teal-500/5 text-teal-700 dark:text-teal-300",
      iconColor: "text-teal-600",
    },
    {
      num: "04",
      icon: BarChart3,
      title: "Transparent Impact",
      desc: "Tracks avoided emissions and particulate matter with clear mathematical formulas from DEFRA and EPA models.",
      accent: "from-sky-500/20 to-sky-500/5 text-sky-700 dark:text-sky-300",
      iconColor: "text-sky-600",
    },
  ];

  return (
    <section
      className="py-24 bg-slate-50/70 dark:bg-slate-900/50 border-b border-slate-200/80 dark:border-slate-800"
      aria-labelledby="methodology-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold text-purple-700 dark:text-purple-400 tracking-wider">
            Step-by-Step Methodology
          </span>
          <h2
            id="methodology-heading"
            className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
          >
            How AetherAir Empowers Your Daily Decisions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            A scientifically calibrated approach combining atmospheric physics with AI
            personalization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${step.iconColor}`} />
                    </div>
                    <span className="font-mono text-sm font-black text-slate-300 dark:text-slate-700">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
