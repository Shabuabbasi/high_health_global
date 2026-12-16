"use client";

import { LazyMotion, MotionConfig } from "motion/react";

/**
 * Site-wide Motion configuration.
 *
 * - LazyMotion loads the animation engine asynchronously, so it never blocks
 *   first paint or hydration. Server-rendered markup is already complete.
 * - reducedMotion="user" makes every Motion animation respect the visitor's
 *   OS-level "reduce motion" setting (transforms and layout animations are
 *   skipped, opacity still fades).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion
      features={() => import("./features").then((mod) => mod.default)}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
