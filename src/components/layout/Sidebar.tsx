"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  CalendarDays,
  Home,
  RefreshCw,
  Award,
  Users,
  Search,
  Settings,
  Flame,
} from "lucide-react";
import { clsx } from "clsx";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/advisor", label: "AI Advisor", icon: Sparkles, badge: "AI" },
  { href: "/planner", label: "Daily Planner", icon: CalendarDays },
  { href: "/indoor-lab", label: "Indoor Air Lab", icon: Home },
  { href: "/alternatives", label: "Sustainable Choices", icon: RefreshCw },
  { href: "/impact", label: "Impact Tracker", icon: Award },
  { href: "/community", label: "Community", icon: Users },
  { href: "/explorer", label: "Pollution Explorer", icon: Search },
  { href: "/settings", label: "Settings & Profile", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden lg:flex flex-col w-64 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border-r border-slate-200/80 dark:border-slate-800 p-4 shrink-0 min-h-[calc(100vh-4rem)]"
      aria-label="Main Navigation"
    >
      <div className="space-y-1 mb-6">
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Platform Navigation
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 min-h-[44px]",
                isActive
                  ? "bg-gradient-to-r from-purple-500/10 to-indigo-500/10 text-purple-900 dark:text-purple-200 font-bold border border-purple-500/25 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="flex items-center gap-3">
                <div
                  className={clsx(
                    "p-1.5 rounded-lg transition-colors",
                    isActive
                      ? "bg-purple-600 text-white shadow-xs"
                      : "text-slate-500 group-hover:text-purple-600 group-hover:bg-purple-50 dark:group-hover:bg-purple-950/40"
                  )}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded-md bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/20">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-200/80 dark:border-slate-800">
        <div className="bg-gradient-to-br from-purple-500/5 via-indigo-500/5 to-slate-50 dark:from-purple-950/30 dark:to-slate-900 rounded-2xl p-4 border border-purple-500/20 text-xs shadow-2xs">
          <div className="flex items-center gap-2 font-bold text-purple-950 dark:text-purple-200 mb-1.5">
            <div className="p-1 rounded-md bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <span>Winter Smog Monitor</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
            Automatic inversion detection monitors cold air boundary trapping PM2.5 at surface
            levels.
          </p>
        </div>
      </div>
    </aside>
  );
}
