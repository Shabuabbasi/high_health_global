import { cn } from "@/lib/utils";

export function AdminHeading({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl">{title}</h1>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Panel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-lg border border-line bg-white p-5", className)}
      {...props}
    />
  );
}

export function Flash({
  saved,
  error,
}: {
  saved?: boolean;
  error?: string | null;
}) {
  if (error)
    return (
      <p role="alert" className="mb-4 rounded-md bg-danger-50 px-4 py-3 text-sm font-medium text-danger">
        {error}
      </p>
    );
  if (saved)
    return (
      <p role="status" className="mb-4 rounded-md bg-ok-50 px-4 py-3 text-sm font-medium text-ok">
        Saved. The public website has been updated.
      </p>
    );
  return null;
}

export const th = "px-3 py-2.5 text-left text-xs font-bold tracking-wide text-muted uppercase";
export const td = "px-3 py-2.5 align-middle text-sm";

export function StatusPill({
  tone,
  children,
}: {
  tone: "ok" | "warn" | "off" | "info";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-semibold",
        tone === "ok" && "bg-ok-50 text-ok",
        tone === "warn" && "bg-amber-50 text-amber-800",
        tone === "off" && "bg-surface text-muted ring-1 ring-line",
        tone === "info" && "bg-teal-50 text-teal-700",
      )}
    >
      {children}
    </span>
  );
}
