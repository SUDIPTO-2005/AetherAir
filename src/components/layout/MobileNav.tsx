"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  CalendarDays,
  Menu,
  X,
  Home,
  RefreshCw,
  Award,
  Users,
  Search,
  Settings,
} from "lucide-react";
import { clsx } from "clsx";
import { MobileNavDrawer } from "./components/MobileNavDrawer";

const MAIN_TABS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/advisor", label: "AI Advisor", icon: Sparkles },
  { href: "/planner", label: "Planner", icon: CalendarDays },
  { href: "/impact", label: "Impact", icon: Award },
];

const SECONDARY_TABS = [
  { href: "/indoor-lab", label: "Indoor Air Lab", icon: Home },
  { href: "/alternatives", label: "Sustainable Choices", icon: RefreshCw },
  { href: "/community", label: "Community Challenges", icon: Users },
  { href: "/explorer", label: "Pollution Explorer", icon: Search },
  { href: "/settings", label: "Settings & Profile", icon: Settings },
];

/**
 * Mobile-responsive bottom navigation bar with frosted glass aesthetic and drawer sheet.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800 shadow-glass"
        aria-label="Mobile Navigation Bar"
      >
        <div className="grid grid-cols-5 h-16 items-center px-2">
          {MAIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={clsx(
                  "flex flex-col items-center justify-center h-full min-h-[44px] transition-all rounded-xl",
                  isActive
                    ? "text-purple-700 dark:text-purple-400 font-bold"
                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <div
                  className={clsx(
                    "p-1 rounded-lg transition-transform",
                    isActive && "scale-110 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                  )}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="truncate text-[10px] mt-0.5">{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setDrawerOpen(!drawerOpen)}
            className="flex flex-col items-center justify-center h-full min-h-[44px] text-slate-500 hover:text-slate-900 dark:text-slate-400 transition-colors"
            aria-label="Open more navigation options"
            aria-expanded={drawerOpen}
          >
            <div className="p-1 rounded-lg">
              {drawerOpen ? (
                <X className="w-5 h-5 text-slate-900 dark:text-white" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <span className="text-[10px] mt-0.5">More</span>
          </button>
        </div>
      </nav>

      <MobileNavDrawer
        isOpen={drawerOpen}
        pathname={pathname}
        tabs={SECONDARY_TABS}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
