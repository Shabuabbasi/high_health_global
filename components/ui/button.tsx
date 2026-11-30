import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────────
   BUTTON COMPONENT — 60/30/10 Colour System
   Variants: primary (Coral) | secondary (Ocean) | ghost | outline | sky
   Sizes:    sm | md | lg
   ───────────────────────────────────────────────────────────── */

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "sky" | "champagne";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  asChild?: never;
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  href: string;
}

const BASE =
  "relative inline-flex items-center justify-center gap-2.5 font-sans font-semibold tracking-wide uppercase cursor-pointer select-none whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4f6e] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 leading-none";

const LETTER_SPACING = "tracking-[0.1em]";

const VARIANTS: Record<ButtonVariant, string> = {
  /* Coral fill — primary CTA (10% accent) */
  primary: [
    "bg-[#e05c35] text-white",
    "border border-[#e05c35]",
    "hover:bg-[#cc4a28] hover:border-[#cc4a28]",
    "shadow-[0_4px_14px_-2px_rgba(224,92,53,0.40)]",
    "hover:shadow-[0_6px_18px_-2px_rgba(224,92,53,0.55)]",
    "active:scale-[0.98]",
  ].join(" "),

  /* Ocean fill — secondary (30%) */
  secondary: [
    "bg-[#1b4f6e] text-white",
    "border border-[#1b4f6e]",
    "hover:bg-[#143d55] hover:border-[#143d55]",
    "active:scale-[0.98]",
  ].join(" "),

  /* Ghost — transparent, Coral text */
  ghost: [
    "bg-transparent text-[#e05c35] border-transparent",
    "hover:text-[#cc4a28]",
    "active:scale-[0.98]",
    "underline-offset-4 hover:underline",
  ].join(" "),

  /* Ocean border, transparent fill */
  outline: [
    "bg-transparent text-[#1b4f6e]",
    "border border-[#1b4f6e]",
    "hover:bg-[#1b4f6e] hover:text-white",
    "active:scale-[0.98]",
  ].join(" "),

  /* Sky — light background CTA */
  sky: [
    "bg-[#eaf4f9] text-[#1b4f6e]",
    "border border-[#9fcbdb]/60",
    "hover:bg-[#dff0f7] hover:border-[#1b4f6e]/30",
    "active:scale-[0.98]",
  ].join(" "),

  /* Champagne — warm gold, used on dark (forest/charcoal) backgrounds */
  champagne: [
    "bg-[#C9A96E] text-[#1a1a1a]",
    "border border-[#C9A96E]",
    "hover:bg-[#b8924f] hover:border-[#b8924f]",
    "shadow-[0_4px_14px_-2px_rgba(201,169,110,0.40)]",
    "hover:shadow-[0_6px_18px_-2px_rgba(201,169,110,0.55)]",
    "active:scale-[0.98]",
  ].join(" "),
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-[0.6875rem]",
  md: "h-11 px-7 text-[0.75rem]",
  lg: "h-13 px-10 text-[0.75rem]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          BASE,
          LETTER_SPACING,
          VARIANTS[variant],
          SIZES[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
            <span>Loading</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

/* ── LinkButton ─────────────────────────────────────────────── */
export function LinkButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        BASE,
        LETTER_SPACING,
        VARIANTS[variant],
        SIZES[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

/* ── Arrow Button ───────────────────────────────────────────── */
interface ArrowButtonProps extends ButtonProps {
  label: string;
}

export function ArrowButton({ label, className, ...props }: ArrowButtonProps) {
  return (
    <Button
      {...props}
      className={cn(
        "group gap-3 pr-5",
        className
      )}
    >
      {label}
      <span
        aria-hidden
        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </Button>
  );
}

/* ── Icon Button ────────────────────────────────────────────── */
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  label: string;
}

export function IconButton({
  variant = "secondary",
  size = "md",
  label,
  className,
  children,
  ...props
}: IconButtonProps) {
  const squareSizes: Record<ButtonSize, string> = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-13 w-13",
  };

  return (
    <button
      aria-label={label}
      className={cn(
        BASE,
        VARIANTS[variant],
        squareSizes[size],
        "px-0",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
