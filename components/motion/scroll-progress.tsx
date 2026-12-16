"use client";

import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useSpring } from "motion/react";

/** Thin page-read progress bar. Scales a 2px bar: no layout, no repaint. */
export function ScrollProgress({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      className={className}
      style={{ scaleX: reduce ? scrollYProgress : smooth, originX: 0 }}
    />
  );
}
