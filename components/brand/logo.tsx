import { cn } from "@/lib/utils";

/** Interim wordmark. Replace with the supplied SVG logo when available. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9 shrink-0 text-navy", className)}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="currentColor" />
      <path
        d="M20 9v22M9 20h22"
        stroke="var(--color-teal)"
        strokeWidth="5"
        strokeLinecap="square"
      />
      <rect
        x="16"
        y="16"
        width="8"
        height="8"
        fill="var(--color-page)"
      />
    </svg>
  );
}

export function Logo({
  className,
  inverse,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={inverse ? "text-white" : undefined} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.0625rem] font-extrabold tracking-tight",
            inverse ? "text-white" : "text-navy",
          )}
        >
          HIGH HEALTH
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6875rem] font-semibold tracking-[0.32em]",
            inverse ? "text-teal" : "text-teal-700",
          )}
        >
          GLOBAL
        </span>
      </span>
    </span>
  );
}
