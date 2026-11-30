import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from "react";

/* ─────────────────────────────────────────────────────────────
   FORM COMPONENTS — 60/30/10 Colour System
   Sky base fields | Ocean focus ring | Coral required markers
   ───────────────────────────────────────────────────────────── */

/* Shared base field classes — Sky base, Ocean focus */
const FIELD_BASE = [
  "w-full font-sans text-[0.9375rem] text-slate-900 bg-[#f0f8fb]",
  "border border-[#9fcbdb]/50",
  "placeholder:text-slate-400/70",
  "transition-all duration-200",
  "focus:outline-none focus:border-[#1b4f6e] focus:ring-2 focus:ring-[#1b4f6e]/20",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "read-only:bg-[#eaf4f9] read-only:cursor-default",
].join(" ");

/* ── Label ───────────────────────────────────────────────── */
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({ required, className, children, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "block font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-slate-700 mb-2",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        /* Coral required marker */
        <span className="text-[#e05c35] ml-1" aria-hidden>*</span>
      )}
    </label>
  );
}

/* ── Input ───────────────────────────────────────────────── */
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        FIELD_BASE,
        "h-12 px-4 rounded-xl",
        error && "border-red-400 focus:border-red-500 focus:ring-red-200",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

/* ── Textarea ────────────────────────────────────────────── */
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={5}
      className={cn(
        FIELD_BASE,
        "px-4 py-3 resize-y min-h-[120px] rounded-xl",
        error && "border-red-400 focus:border-red-500 focus:ring-red-200",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

/* ── Select ──────────────────────────────────────────────── */
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ error, className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          FIELD_BASE,
          "h-12 px-4 pr-10 appearance-none cursor-pointer rounded-xl",
          error && "border-red-400 focus:border-red-500 focus:ring-red-200",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {/* Ocean chevron */}
      <span
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1b4f6e]"
        aria-hidden
      >
        ↓
      </span>
    </div>
  )
);
Select.displayName = "Select";

/* ── Form Group ──────────────────────────────────────────── */
interface FormGroupProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

export function FormGroup({
  label,
  htmlFor,
  required,
  error,
  hint,
  className,
  children,
}: FormGroupProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      {label && (
        <Label htmlFor={htmlFor} required={required}>
          {label}
        </Label>
      )}
      {children}
      {hint && !error && (
        <p className="mt-1.5 font-sans text-[0.6875rem] text-slate-500">{hint}</p>
      )}
      {error && (
        <p role="alert" className="mt-1.5 font-sans text-[0.6875rem] text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
