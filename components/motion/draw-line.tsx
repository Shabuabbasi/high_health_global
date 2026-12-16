"use client";

import * as m from "motion/react-m";
import { ease, viewportOnce } from "./tokens";

/**
 * A rule that draws itself in (scaleX / scaleY) when it enters the viewport.
 * Used for process connectors and progress rails. Transform-only.
 */
export function DrawLine({
  axis = "x",
  delay = 0,
  duration = 0.8,
  className,
}: {
  axis?: "x" | "y";
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const horizontal = axis === "x";
  return (
    <m.span
      aria-hidden="true"
      data-m=""
      className={className}
      style={{ transformOrigin: horizontal ? "left center" : "center top" }}
      initial={horizontal ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={horizontal ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={viewportOnce}
      transition={{ duration, delay, ease: ease.out }}
    />
  );
}
