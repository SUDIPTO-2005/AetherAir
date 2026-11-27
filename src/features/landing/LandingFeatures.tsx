import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Home, Leaf, HeartHandshake, ArrowRight, ShieldCheck } from "lucide-react";

/**
 * Ecosystem cards introducing Indoor Lab, Sustainable Alternatives, and Family Protection.
 */
export function LandingFeatures() {
  return (
    <section
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-800 dark:text-purple-300 border border-purple-500/20 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
            <span>Full-Featured Clean-Air Ecosystem</span>
          </div>
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
          >
            Engineered for Families, Commuters & Communities
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Everything you need to navigate hazardous winter pollution and reduce your household
            footprint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="space-y-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-slate-200/80 flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-700 dark:text-purple-300 flex items-center justify-center transition-transform group-hover:scale-110">
                <Home className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Indoor Air Quality Lab
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Room-by-room risk scoring, True HEPA filter sizing guidelines, ducted kitchen
                exhaust advice, and honest facts about houseplants.
              </p>
            </div>
            <Link
              href="/indoor-lab"
              className="text-xs font-bold text-purple-700 dark:text-purple-400 inline-flex items-center gap-1.5 group-hover:gap-2 transition-all pt-2"
              aria-label="Open Indoor Air Quality Lab"
            >
              <span>Open Indoor Lab</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Card>

          <Card className="space-y-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-slate-200/80 flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-700 dark:text-teal-300 flex items-center justify-center transition-transform group-hover:scale-110">
                <Leaf className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Sustainable Alternatives
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Calculated emissions savings comparing solo driving vs transit, anti-idling pledges,
                and induction cooking transitions.
              </p>
            </div>
            <Link
              href="/alternatives"
              className="text-xs font-bold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1.5 group-hover:gap-2 transition-all pt-2"
              aria-label="Explore Sustainable Alternatives"
            >
              <span>Explore Alternatives</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Card>

          <Card className="space-y-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border-slate-200/80 flex flex-col justify-between">
            <div className="space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-700 dark:text-sky-300 flex items-center justify-center transition-transform group-hover:scale-110">
                <HeartHandshake className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Family Protection Checklist
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Tailored safeguards for young children with developing respiratory tracts and
                elderly family members with cardiopulmonary vulnerabilities.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-bold text-sky-700 dark:text-sky-400 inline-flex items-center gap-1.5 group-hover:gap-2 transition-all pt-2"
              aria-label="View Family Protection Checklist on Dashboard"
            >
              <span>View Checklist</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Card>
        </div>
      </div>
    </section>
  );
}
