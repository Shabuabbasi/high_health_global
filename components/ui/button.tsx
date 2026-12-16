import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

// Hover lifts 1px, press settles to 0.97 (CSS only: compositor-friendly and
// no client JS). Arrow icons slide via the global svg.lucide-arrow-right rule.
const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,translate,scale] duration-200 ease-out-soft motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

const variants: Record<Variant, string> = {
  // Teal/gold fill with near-black text keeps AA contrast in both themes.
  primary:
    "bg-teal text-navy-900 hover:bg-[#2bbcd0] hover:shadow-[0_8px_18px_-8px_rgb(18_169_190/0.65)] dark:hover:bg-[#e4c04a] dark:hover:shadow-[0_8px_18px_-8px_rgb(212_175_55/0.55)] active:bg-teal-600 active:shadow-none",
  secondary:
    "bg-navy text-white hover:bg-navy-700 hover:shadow-[0_8px_18px_-10px_rgb(11_40_80/0.7)] dark:hover:shadow-[0_8px_18px_-10px_rgb(212_175_55/0.35)] active:shadow-none",
  outline:
    "border border-navy/25 bg-elevated text-navy hover:border-navy hover:bg-navy-50 dark:border-line dark:hover:border-teal/50",
  ghost: "text-navy hover:bg-navy-50",
  inverse:
    "border border-white/40 text-white hover:border-white/70 hover:bg-white/10 dark:border-teal/40 dark:hover:border-teal/70 dark:hover:bg-teal/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-12 px-6 text-base",
};

export function buttonClass(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
};

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
