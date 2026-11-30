import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

/* ─────────────────────────────────────────────────────────────
   CARD COMPONENTS — 60/30/10 Colour System
   Sky (60%) base | Ocean (30%) borders/dark | Coral (10%) accents
   ───────────────────────────────────────────────────────────── */

/* ── Base Card ───────────────────────────────────────────── */
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "elevated" | "ocean";
  hover?: boolean;
}

export function Card({
  variant = "default",
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  const variantClasses = {
    /* Sky base — 60% surfaces */
    default: "bg-white/80 border border-[#9fcbdb]/40",
    outlined: "bg-transparent border border-[#9fcbdb]/50",
    elevated: "bg-white shadow-[0_10px_30px_-5px_rgba(27,79,110,0.07)] border border-[#9fcbdb]/35",
    /* Ocean dark — 30% structural panels */
    ocean: "bg-[#1b4f6e] border border-[#246087]/30 text-white",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        variantClasses[variant],
        hover && [
          "transition-all duration-300",
          "hover:shadow-[0_20px_40px_-8px_rgba(27,79,110,0.16)] hover:-translate-y-1",
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Card Image ──────────────────────────────────────────── */
interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  aspectRatio?: "square" | "video" | "portrait" | "wide" | "auto";
}

export function CardImage({
  aspectRatio = "video",
  className,
  children,
  ...props
}: CardImageProps) {
  const ratioClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    wide: "aspect-[16/7]",
    auto: "",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#eaf4f9]",
        ratioClasses[aspectRatio],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Card Body ───────────────────────────────────────────── */
interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "sm" | "md" | "lg";
}

export function CardBody({
  padding = "md",
  className,
  children,
  ...props
}: CardBodyProps) {
  const paddingClasses = {
    sm: "p-5",
    md: "p-6 md:p-8",
    lg: "p-8 md:p-12",
  };

  return (
    <div className={cn(paddingClasses[padding], className)} {...props}>
      {children}
    </div>
  );
}

/* ── Stat Card ───────────────────────────────────────────── */
interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  label: string;
  note?: string;
  dark?: boolean;
}

export function StatCard({
  value,
  label,
  note,
  dark = false,
  className,
  ...props
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 py-8 px-6 border-l-[1.5px]",
        dark
          ? "border-l-[#8ecde4]/40 text-white"
          : "border-l-[#e05c35] text-slate-900",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "font-sans font-bold leading-none tracking-[-0.03em]",
          "text-[clamp(2.5rem,4vw,3.75rem)]",
          dark ? "text-white" : "text-[#1b4f6e]"
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          "font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] mt-2",
          dark ? "text-[#8ecde4]" : "text-slate-500"
        )}
      >
        {label}
      </span>
      {note && (
        <span
          className={cn(
            "font-sans text-[0.6875rem] mt-1",
            dark ? "text-white/50" : "text-slate-400"
          )}
        >
          {note}
        </span>
      )}
    </div>
  );
}

/* ── Feature Card ────────────────────────────────────────── */
interface FeatureCardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description: string;
  dark?: boolean;
}

export function FeatureCard({
  icon,
  title,
  description,
  dark = false,
  className,
  ...props
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-5 p-8",
        "border transition-all duration-300",
        dark
          ? "border-[#246087]/30 bg-[#1b4f6e] hover:border-[#8ecde4]/30"
          : "border-[#9fcbdb]/40 bg-white hover:border-[#1b4f6e]/30 hover:shadow-sm",
        className
      )}
      {...props}
    >
      {icon && (
        <div
          className={cn(
            "flex items-center justify-center w-10 h-10",
            "border",
            dark ? "border-[#8ecde4]/40 text-[#8ecde4]" : "border-[#9fcbdb]/50 text-[#1b4f6e]"
          )}
        >
          {icon}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <h3
          className={cn(
            "font-sans text-base font-semibold tracking-[-0.01em]",
            dark ? "text-white" : "text-slate-900"
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "font-sans text-sm leading-relaxed",
            dark ? "text-white/60" : "text-slate-600"
          )}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ── Badge / Tag ─────────────────────────────────────────── */
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "sky" | "coral" | "ocean" | "outline";
}

export function Badge({
  variant = "sky",
  className,
  children,
  ...props
}: BadgeProps) {
  const variantClasses = {
    /* Sky — calm background label */
    sky: "bg-[#eaf4f9] text-[#1b4f6e] border border-[#9fcbdb]/50",
    /* Coral — accent highlight (10%) */
    coral: "bg-[#fce4d8] text-[#cc4a28] border border-[#f7bda6]/50",
    /* Ocean — dark structural label (30%) */
    ocean: "bg-[#1b4f6e] text-white",
    outline: "bg-transparent text-[#1b4f6e] border border-[#1b4f6e]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1",
        "font-sans text-[0.6rem] font-semibold uppercase tracking-[0.14em]",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
