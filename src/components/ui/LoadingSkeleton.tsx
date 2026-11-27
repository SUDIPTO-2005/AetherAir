import { clsx } from "clsx";

export function LoadingSkeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden bg-slate-200/80 dark:bg-slate-800/80 rounded-2xl before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/40 dark:before:via-white/5 before:to-transparent",
        className
      )}
      aria-busy="true"
      aria-label="Loading content"
      {...props}
    />
  );
}

export function AlertBanner({
  title,
  message,
  variant = "warning",
  icon: Icon,
  className,
}: {
  title: string;
  message: string;
  variant?: "info" | "warning" | "danger" | "success";
  icon?: React.ElementType;
  className?: string;
}) {
  const styles = {
    info: "bg-sky-50/80 border-sky-200 text-sky-900 dark:bg-sky-950/40 dark:border-sky-800/80 dark:text-sky-200",
    warning:
      "bg-amber-50/80 border-amber-200 text-amber-900 dark:bg-amber-950/40 dark:border-amber-800/80 dark:text-amber-200",
    danger:
      "bg-rose-50/80 border-rose-200 text-rose-900 dark:bg-rose-950/40 dark:border-rose-800/80 dark:text-rose-200",
    success:
      "bg-purple-50/80 border-purple-200 text-purple-900 dark:bg-purple-950/40 dark:border-purple-800/80 dark:text-purple-200",
  };

  return (
    <div
      role="alert"
      className={clsx(
        "p-4 rounded-2xl border backdrop-blur-xs flex items-start gap-3 shadow-2xs",
        styles[variant],
        className
      )}
    >
      {Icon && <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />}
      <div className="flex-1 text-sm">
        <strong className="block font-bold mb-0.5 tracking-tight">{title}</strong>
        <span className="leading-relaxed opacity-90">{message}</span>
      </div>
    </div>
  );
}
