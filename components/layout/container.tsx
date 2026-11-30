import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

/* ─────────────────────────────────────────────────────────────
   CONTAINER & LAYOUT COMPONENTS
   12-column grid · fluid padding · section rhythm
   ───────────────────────────────────────────────────────────── */

/* ── Container — centred, max-width, fluid padding ───────── */
interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide" | "full";
}

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  const sizeClasses = {
    default: "max-w-[1440px]",
    narrow:  "max-w-[860px]",
    wide:    "max-w-[1600px]",
    full:    "max-w-none",
  };

  return (
    <div
      className={cn(
        "mx-auto w-full",
        "px-[clamp(1.25rem,5vw,5rem)]",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Section — vertical rhythm wrapper ───────────────────── */
interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "article" | "div" | "main" | "aside";
  bg?: "parchment" | "parchment-dark" | "forest" | "charcoal" | "white" | "transparent";
  bordered?: boolean;
}

export function Section({
  as: Tag = "section",
  bg = "transparent",
  bordered = false,
  className,
  children,
  ...props
}: SectionProps) {
  const bgClasses = {
    parchment:      "bg-parchment",
    "parchment-dark": "bg-parchment-dark",
    forest:         "bg-forest",
    charcoal:       "bg-charcoal",
    white:          "bg-white",
    transparent:    "bg-transparent",
  };

  return (
    <Tag
      className={cn(
        "py-[clamp(5rem,10vw,9rem)]",
        bgClasses[bg],
        bordered && "border-t border-border",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── Grid — 12-column responsive grid ────────────────────── */
interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
}

export function Grid({
  cols = 12,
  className,
  children,
  ...props
}: GridProps) {
  const colsMap = {
    1:  "grid-cols-1",
    2:  "grid-cols-1 md:grid-cols-2",
    3:  "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4:  "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    6:  "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
    12: "grid-cols-12",
  };

  return (
    <div
      className={cn(
        "grid gap-[clamp(1rem,2vw,1.5rem)]",
        colsMap[cols],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Col — explicit span on 12-col grid ──────────────────── */
interface ColProps extends HTMLAttributes<HTMLDivElement> {
  span?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  mdSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  lgSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  start?: number;
}

const spanMap: Record<number, string> = {
  1:  "col-span-1",  2:  "col-span-2",  3:  "col-span-3",
  4:  "col-span-4",  5:  "col-span-5",  6:  "col-span-6",
  7:  "col-span-7",  8:  "col-span-8",  9:  "col-span-9",
  10: "col-span-10", 11: "col-span-11", 12: "col-span-12",
};

const mdSpanMap: Record<number, string> = {
  1:  "md:col-span-1",  2:  "md:col-span-2",  3:  "md:col-span-3",
  4:  "md:col-span-4",  5:  "md:col-span-5",  6:  "md:col-span-6",
  7:  "md:col-span-7",  8:  "md:col-span-8",  9:  "md:col-span-9",
  10: "md:col-span-10", 11: "md:col-span-11", 12: "md:col-span-12",
};

const lgSpanMap: Record<number, string> = {
  1:  "lg:col-span-1",  2:  "lg:col-span-2",  3:  "lg:col-span-3",
  4:  "lg:col-span-4",  5:  "lg:col-span-5",  6:  "lg:col-span-6",
  7:  "lg:col-span-7",  8:  "lg:col-span-8",  9:  "lg:col-span-9",
  10: "lg:col-span-10", 11: "lg:col-span-11", 12: "lg:col-span-12",
};

export function Col({
  span = 12,
  mdSpan,
  lgSpan,
  className,
  children,
  ...props
}: ColProps) {
  return (
    <div
      className={cn(
        spanMap[span],
        mdSpan && mdSpanMap[mdSpan],
        lgSpan && lgSpanMap[lgSpan],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Divider ─────────────────────────────────────────────── */
interface DividerProps {
  dark?: boolean;
  className?: string;
  spacing?: "none" | "sm" | "md" | "lg";
}

export function Divider({ dark = false, className, spacing = "none" }: DividerProps) {
  const spacingClasses = {
    none: "",
    sm:   "my-6",
    md:   "my-10",
    lg:   "my-16",
  };

  return (
    <hr
      className={cn(
        "border-none border-t",
        dark ? "border-t border-white/20" : "border-t border-border",
        spacingClasses[spacing],
        className
      )}
    />
  );
}

/* ── Stack — vertical flex container ─────────────────────── */
interface StackProps extends HTMLAttributes<HTMLDivElement> {
  gap?: "xs" | "sm" | "md" | "lg" | "xl";
  align?: "start" | "center" | "end" | "stretch";
}

export function Stack({
  gap = "md",
  align = "start",
  className,
  children,
  ...props
}: StackProps) {
  const gapClasses = {
    xs: "gap-2",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-10",
    xl: "gap-16",
  };

  const alignClasses = {
    start:   "items-start",
    center:  "items-center",
    end:     "items-end",
    stretch: "items-stretch",
  };

  return (
    <div
      className={cn("flex flex-col", gapClasses[gap], alignClasses[align], className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Cluster — inline flex wrapping ──────────────────────── */
interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  gap?: "xs" | "sm" | "md" | "lg";
  align?: "start" | "center" | "end";
  justify?: "start" | "center" | "end" | "between";
}

export function Cluster({
  gap = "sm",
  align = "center",
  justify = "start",
  className,
  children,
  ...props
}: ClusterProps) {
  const gapClasses   = { xs: "gap-2", sm: "gap-3", md: "gap-5", lg: "gap-8" };
  const alignClasses = { start: "items-start", center: "items-center", end: "items-end" };
  const justifyClasses = {
    start:   "justify-start",
    center:  "justify-center",
    end:     "justify-end",
    between: "justify-between",
  };

  return (
    <div
      className={cn(
        "flex flex-wrap",
        gapClasses[gap],
        alignClasses[align],
        justifyClasses[justify],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── SectionHeader — eyebrow + heading combo ─────────────── */
interface SectionHeaderProps {
  eyebrow?: string;
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  inverse?: boolean;
  className?: string;
  maxWidth?: string;
}

export function SectionHeader({
  eyebrow,
  children,
  align = "left",
  inverse = false,
  className,
  maxWidth = "max-w-2xl",
}: SectionHeaderProps) {
  const alignClasses = {
    left:   "text-left items-start",
    center: "text-center items-center mx-auto",
    right:  "text-right items-end ml-auto",
  };

  return (
    <div className={cn("flex flex-col gap-4", alignClasses[align], maxWidth, className)}>
      {eyebrow && (
        <p
          className={cn(
            "font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em]",
            inverse ? "text-sage" : "text-champagne-dark"
          )}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={cn(
          "font-serif font-normal leading-[1.15] tracking-[-0.02em]",
          "text-[clamp(2rem,4vw,3.25rem)]",
          inverse ? "text-parchment" : "text-charcoal"
        )}
      >
        {children}
      </div>
    </div>
  );
}
