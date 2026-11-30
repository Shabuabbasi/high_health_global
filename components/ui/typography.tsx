import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

/* ─────────────────────────────────────────────────────────────
   TYPOGRAPHY COMPONENTS
   Cormorant Garamond for editorial headings
   Manrope for all body / UI text
   ───────────────────────────────────────────────────────────── */

/* ── Eyebrow / Label ──────────────────────────────────────── */
interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  accent?: boolean;
  inverse?: boolean;
  as?: "p" | "span" | "div";
}

export function Eyebrow({
  accent = false,
  inverse = false,
  as: Tag = "p",
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em]",
        accent
          ? "text-champagne-dark"
          : inverse
          ? "text-sage"
          : "text-muted",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── Display Heading (Cormorant, largest) ─────────────────── */
interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  italic?: boolean;
  inverse?: boolean;
}

export function DisplayHeading({
  as: Tag = "h1",
  italic = false,
  inverse = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif font-light leading-[1.05] tracking-[-0.03em]",
        "text-[clamp(3.5rem,7vw,6.5rem)]",
        italic && "italic",
        inverse ? "text-parchment" : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── H1 — Cormorant ───────────────────────────────────────── */
export function H1({
  as: Tag = "h1",
  italic = false,
  inverse = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif font-normal leading-[1.08] tracking-[-0.025em]",
        "text-[clamp(2.75rem,5.5vw,4.5rem)]",
        italic && "italic",
        inverse ? "text-parchment" : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── H2 — Cormorant ───────────────────────────────────────── */
export function H2({
  as: Tag = "h2",
  italic = false,
  inverse = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif font-normal leading-[1.15] tracking-[-0.02em]",
        "text-[clamp(2rem,4vw,3.25rem)]",
        italic && "italic",
        inverse ? "text-parchment" : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── H3 — Manrope ─────────────────────────────────────────── */
export function H3({
  as: Tag = "h3",
  inverse = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-sans font-medium leading-snug tracking-[-0.015em] text-xl",
        inverse ? "text-parchment" : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── H4 — Manrope ─────────────────────────────────────────── */
export function H4({
  as: Tag = "h4",
  inverse = false,
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-sans font-semibold leading-snug tracking-[-0.01em] text-lg",
        inverse ? "text-parchment" : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── Body Text ────────────────────────────────────────────── */
interface BodyProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: "lg" | "base" | "sm" | "xs";
  muted?: boolean;
  inverse?: boolean;
  as?: "p" | "span" | "div";
}

export function Body({
  size = "base",
  muted = false,
  inverse = false,
  as: Tag = "p",
  className,
  children,
  ...props
}: BodyProps) {
  const sizeClasses = {
    lg:   "text-[1.0625rem] leading-[1.65]",
    base: "text-[0.9375rem] leading-[1.65]",
    sm:   "text-[0.8125rem] leading-normal",
    xs:   "text-[0.6875rem] leading-normal",
  };

  return (
    <Tag
      className={cn(
        "font-sans font-normal",
        sizeClasses[size],
        inverse
          ? muted
            ? "text-sage"
            : "text-parchment/90"
          : muted
          ? "text-muted"
          : "text-charcoal",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ── Pull Quote / Serif Italic ────────────────────────────── */
interface PullQuoteProps extends HTMLAttributes<HTMLQuoteElement> {
  inverse?: boolean;
}

export function PullQuote({
  inverse = false,
  className,
  children,
  ...props
}: PullQuoteProps) {
  return (
    <blockquote
      className={cn(
        "font-serif font-light italic leading-snug",
        "text-[clamp(1.5rem,2.5vw,2.25rem)] tracking-[-0.01em]",
        "pl-6 border-l-[1.5px]",
        inverse
          ? "text-parchment border-sage"
          : "text-charcoal border-champagne",
        className
      )}
      {...props}
    >
      {children}
    </blockquote>
  );
}

/* ── Caption ─────────────────────────────────────────────── */
export function Caption({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "font-sans text-[0.6875rem] font-normal text-muted leading-normal",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
