"use client";

import * as m from "motion/react-m";
import { ease } from "./tokens";

/** Success tick that draws itself. Falls back to a static tick if JS is off. */
export function AnimatedCheck({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <m.circle
        cx={16}
        cy={16}
        r={13}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: ease.out }}
      />
      <m.path
        d="M10 16.5l4 4 8-9"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay: 0.35, ease: ease.out }}
      />
    </svg>
  );
}
