"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Hero visual with layered depth: the photo drifts slightly slower than the
 * page and an offset outline frame drifts the other way. Scroll-linked and
 * transform-only. The server-rendered photo (children) is visible from first
 * paint; nothing here gates it behind hydration.
 */
export function HeroVisual({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <div ref={ref} className="relative hidden sm:block">
      <m.div
        aria-hidden="true"
        style={reduce ? undefined : { y: frameY }}
        className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-xl border border-teal/50 lg:translate-x-4 lg:translate-y-4"
      />
      <div className="reveal-clip relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-navy-700">
        <m.div
          className="absolute -inset-y-[5%] inset-x-0"
          style={reduce ? undefined : { y: photoY }}
        >
          <div className="hero-photo relative h-full w-full">{children}</div>
        </m.div>
      </div>
    </div>
  );
}
