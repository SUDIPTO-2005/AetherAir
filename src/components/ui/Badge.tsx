import { clsx } from "clsx";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "good" | "moderate" | "sensitive" | "unhealthy" | "severe" | "neutral" | "demo";
  withDot?: boolean;
}

export function Badge({
  children,
  className,
  variant = "neutral",
  withDot = true,
  ...props
}: BadgeProps) {
  const styles = {
    good: "bg-purple-50 text-purple-800 border-purple-200/80 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60",
    moderate:
      "bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    sensitive:
      "bg-orange-50 text-orange-800 border-orange-200/80 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/60",
    unhealthy:
      "bg-rose-50 text-rose-800 border-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60",
    severe:
      "bg-purple-50 text-purple-900 border-purple-200/80 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60",
    neutral:
      "bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    demo: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/40 font-bold",
  };

  const dotColors = {
    good: "bg-purple-500",
    moderate: "bg-amber-500",
    sensitive: "bg-orange-500",
    unhealthy: "bg-rose-500",
    severe: "bg-purple-500",
    neutral: "bg-slate-400",
    demo: "bg-amber-500",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-tight shadow-2xs",
        styles[variant],
        className
      )}
      {...props}
    >
      {withDot && (
        <span
          className={clsx("w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
