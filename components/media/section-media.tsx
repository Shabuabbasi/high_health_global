import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/**
 * Shared aspect tokens for marketing photography.
 * Prefer these over ad-hoc aspect classes so cards and splits stay aligned.
 */
export const MEDIA_ASPECT = {
  /** Department / feature cards — consistent top edge in grids */
  card: "aspect-[3/2]",
  /** Editorial splits and side photos */
  photo: "aspect-[4/3]",
  /** Softer landscape for headers beside copy */
  landscape: "aspect-[16/9]",
  /** Full-width department banners (taller on mobile, wider on desktop) */
  banner: "aspect-[16/10] sm:aspect-[2/1] lg:aspect-[21/9]",
  square: "aspect-square",
} as const;

export type MediaAspect = keyof typeof MEDIA_ASPECT;

type MediaFrameProps = {
  src: string;
  alt: string;
  aspect?: MediaAspect;
  fit?: "cover" | "contain";
  position?: string;
  priority?: boolean;
  sizes?: string;
  zoom?: boolean;
  radius?: "lg" | "xl" | "none";
  bordered?: boolean;
  /** Drop fixed aspect on lg+ and fill the parent height (split columns). */
  fillHeight?: boolean;
  className?: string;
  imgClassName?: string;
};

/**
 * Clipped photo frame. Always block-level, overflow-hidden, and sized via
 * aspect-ratio so grids share a common top edge without fixed heights.
 */
export function MediaFrame({
  src,
  alt,
  aspect = "photo",
  fit = "cover",
  position = "center",
  priority,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  zoom = true,
  radius = "xl",
  bordered = true,
  fillHeight = false,
  className,
  imgClassName,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "media-frame relative w-full overflow-hidden bg-surface",
        fillHeight
          ? cn(MEDIA_ASPECT[aspect], "lg:aspect-auto lg:min-h-0 lg:flex-1")
          : MEDIA_ASPECT[aspect],
        zoom && "img-zoom",
        radius === "xl" && "rounded-xl",
        radius === "lg" && "rounded-lg",
        bordered && "border border-line",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "block h-full w-full",
          fit === "cover" ? "object-cover" : "object-contain p-4",
          imgClassName,
        )}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

type SectionMediaProps = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
  figureClassName?: string;
  aspect?: MediaAspect;
  fit?: "cover" | "contain";
  position?: string;
  sizes?: string;
  sticky?: boolean;
  /** Match a tall text column on desktop instead of a short fixed crop. */
  fillHeight?: boolean;
  reveal?: boolean;
};

/**
 * Editorial photo with optional caption and scroll reveal.
 */
export function SectionMedia({
  src,
  alt,
  caption,
  priority,
  className,
  figureClassName,
  aspect = "photo",
  fit = "cover",
  position = "center",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  sticky = false,
  fillHeight = false,
  reveal = true,
}: SectionMediaProps) {
  const figure = (
    <figure
      className={cn(
        "m-0 w-full min-w-0",
        fillHeight && "flex h-full flex-col",
        sticky && !fillHeight && "lg:sticky lg:top-28",
        figureClassName,
      )}
    >
      <MediaFrame
        src={src}
        alt={alt}
        aspect={aspect}
        fit={fit}
        position={position}
        priority={priority}
        sizes={sizes}
        fillHeight={fillHeight}
      />
      {caption ? (
        <figcaption className="mt-2.5 shrink-0 text-xs leading-relaxed text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );

  if (!reveal) {
    return (
      <div className={cn("min-w-0", fillHeight && "h-full", className)}>
        {figure}
      </div>
    );
  }

  return (
    <Reveal
      className={cn("min-w-0 w-full", fillHeight && "h-full", className)}
    >
      {figure}
    </Reveal>
  );
}

type SplitMediaProps = {
  src: string;
  alt: string;
  caption?: string;
  reverse?: boolean;
  priority?: boolean;
  children: ReactNode;
  className?: string;
  aspect?: MediaAspect;
  position?: string;
  /** Align columns to the top (better for tall text blocks). */
  align?: "start" | "center";
};

/** Text + image split with matched gaps and no column overflow. */
export function SplitMedia({
  src,
  alt,
  caption,
  reverse,
  priority,
  children,
  className,
  aspect = "photo",
  position = "center",
  align = "center",
}: SplitMediaProps) {
  return (
    <div
      className={cn(
        "grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-12",
        align === "center" ? "lg:items-center" : "lg:items-start",
        className,
      )}
    >
      <div className={cn("min-w-0", reverse && "lg:order-2")}>{children}</div>
      <SectionMedia
        src={src}
        alt={alt}
        caption={caption}
        priority={priority}
        aspect={aspect}
        position={position}
        sticky={align === "start"}
        className={cn(reverse && "lg:order-1")}
        sizes="(min-width: 1024px) 45vw, 100vw"
      />
    </div>
  );
}

type MediaCardProps = {
  href: string;
  src: string;
  alt: string;
  children: ReactNode;
  className?: string;
  priority?: boolean;
  position?: string;
};

/** Image-led card for equal-height department / capability grids. */
export function MediaCard({
  href,
  src,
  alt,
  children,
  className,
  priority,
  position = "center",
}: MediaCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group lift flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white",
        className,
      )}
    >
      <div className="shrink-0 border-b border-line">
        <MediaFrame
          src={src}
          alt={alt}
          aspect="card"
          position={position}
          priority={priority}
          radius="none"
          bordered={false}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="rounded-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">{children}</div>
    </Link>
  );
}

/** Shared two-column media + content shell used on the homepage. */
export function MediaSplit({
  children,
  media,
  reverse,
  className,
  align = "start",
}: {
  children: ReactNode;
  media: ReactNode;
  reverse?: boolean;
  className?: string;
  align?: "start" | "center";
}) {
  return (
    <div
      className={cn(
        "grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12",
        align === "center" ? "lg:items-center" : "lg:items-stretch",
        className,
      )}
    >
      <div className={cn("min-w-0", reverse && "lg:order-2")}>{children}</div>
      <div
        className={cn(
          "min-w-0",
          align === "start" && "lg:h-full",
          reverse && "lg:order-1",
        )}
      >
        {media}
      </div>
    </div>
  );
}
