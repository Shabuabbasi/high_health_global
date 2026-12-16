"use client";

import { useId } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { duration, ease } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

const control =
  "field-focus block w-full rounded-md border border-line bg-white px-3 text-[0.9375rem] text-ink placeholder:text-slate-400 hover:border-navy/40 focus:outline-none disabled:bg-surface";

type FieldShellProps = {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
};

export function FieldShell({
  label,
  required,
  hint,
  error,
  htmlFor,
  children,
  className,
}: FieldShellProps) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-navy"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
      <AnimatePresence>
        {error ? (
          <m.p
            id={`${htmlFor}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -2, height: 0 }}
            transition={{ duration: duration.fast, ease: ease.out }}
            className="mt-1.5 overflow-hidden text-sm font-medium text-danger"
          >
            {error}
          </m.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

type BaseProps = {
  label: string;
  hint?: string;
  error?: string;
  fieldClassName?: string;
};

export function Input({
  label,
  hint,
  error,
  fieldClassName,
  className,
  required,
  id,
  ...props
}: BaseProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell
      label={label}
      required={required}
      hint={hint}
      error={error}
      htmlFor={fid}
      className={fieldClassName}
    >
      <input
        id={fid}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(control, "h-11", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({
  label,
  hint,
  error,
  fieldClassName,
  className,
  required,
  id,
  ...props
}: BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell
      label={label}
      required={required}
      hint={hint}
      error={error}
      htmlFor={fid}
      className={fieldClassName}
    >
      <textarea
        id={fid}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(control, "min-h-28 py-2.5", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({
  label,
  hint,
  error,
  fieldClassName,
  className,
  required,
  id,
  children,
  ...props
}: BaseProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell
      label={label}
      required={required}
      hint={hint}
      error={error}
      htmlFor={fid}
      className={fieldClassName}
    >
      <select
        id={fid}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-error` : undefined}
        className={cn(control, "h-11", className)}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export const controlClass = control;
