import { cn } from "@/lib/utils";

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

export function Section({
  tone = "white",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { tone?: "white" | "grey" | "navy" }) {
  return (
    <section
      className={cn(
        "py-14 sm:py-20",
        tone === "grey" && "bg-surface",
        tone === "navy" && "bg-navy text-white",
        className,
      )}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow", tone === "dark" && "!text-teal")}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-2 text-2xl sm:text-3xl",
          tone === "dark" && "!text-white",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "mt-3 text-base sm:text-lg",
            tone === "dark" ? "text-navy-100" : "text-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-line bg-surface">
      <Container className="py-10 sm:py-14">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-2 max-w-3xl text-3xl sm:text-4xl">{title}</h1>
        {lead ? (
          <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            {lead}
          </p>
        ) : null}
        {children}
      </Container>
    </div>
  );
}

export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "teal" | "navy" | "warn";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        tone === "neutral" && "bg-surface text-muted ring-1 ring-line",
        tone === "teal" && "bg-teal-50 text-teal-700 ring-1 ring-teal-100",
        tone === "navy" && "bg-navy text-white",
        tone === "warn" && "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
        className,
      )}
      {...props}
    />
  );
}
