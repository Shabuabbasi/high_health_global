import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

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
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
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
            centered && "mx-auto",
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

/**
 * Page title block. The first viewport of every inner page, so it uses the
 * CSS entrance (plays before hydration) rather than a JS-gated reveal.
 *
 * Optional `media` places a full-bleed background photo behind the title,
 * with a left-weighted scrim so copy stays readable.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  media,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  media?: {
    src: string;
    alt: string;
    position?: string;
  };
}) {
  const i = (n: number) => ({ "--i": n }) as React.CSSProperties;
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-line bg-surface",
        media && "min-h-[22rem] sm:min-h-[26rem]",
      )}
    >
      {media ? (
        <>
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              priority
              sizes="100vw"
              className="scale-105 object-cover contrast-[1.05] saturate-[1.08]"
              style={{ objectPosition: media.position ?? "center right" }}
            />
          </div>
          <div
            aria-hidden
            className="page-header-scrim pointer-events-none absolute inset-0 z-[1]"
          />
        </>
      ) : null}
      <Container
        className={cn(
          "relative z-[2] py-10 sm:py-14",
          media &&
            "flex min-h-[22rem] flex-col justify-center sm:min-h-[26rem]",
        )}
      >
        {eyebrow ? (
          <p className="eyebrow enter" style={i(0)}>
            {eyebrow}
          </p>
        ) : null}
        <h1
          className="enter mt-2 max-w-3xl text-[1.65rem] leading-tight text-navy sm:text-4xl"
          style={i(1)}
        >
          {title}
        </h1>
        {lead ? (
          <p
            className="enter mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:text-lg"
            style={i(2)}
          >
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className="enter" style={i(3)}>
            {children}
          </div>
        ) : null}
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
