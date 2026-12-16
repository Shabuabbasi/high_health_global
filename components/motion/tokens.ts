import type { Transition, Variants } from "motion/react";

/**
 * Animation design system for High Health Global.
 *
 * Timing scale (seconds):
 *   micro    0.15  icon swaps, indicators
 *   fast     0.20  buttons, cards, dropdowns
 *   base     0.35  standard transitions, menus, drawers
 *   section  0.60  scroll reveals
 *
 * Everything animates transform + opacity (plus clip-path on a couple of
 * one-off panels) so nothing triggers layout work while scrolling.
 */

export const ease = {
  /** Slow-out: fast start, long soft settle. Default for entrances. */
  out: [0.22, 1, 0.36, 1],
  /** Symmetric slow-in / slow-out for things that move across the screen. */
  inOut: [0.65, 0, 0.35, 1],
  /** Quick accelerate-away for exits. */
  in: [0.4, 0, 1, 1],
} as const;

export const duration = {
  micro: 0.15,
  fast: 0.2,
  base: 0.35,
  section: 0.6,
} as const;

export const spring = {
  /** Gentle settle for panels and drawers. */
  soft: { type: "spring", stiffness: 260, damping: 30, mass: 0.9 },
  /** Snappy feedback for small interactive elements. */
  snappy: { type: "spring", stiffness: 520, damping: 32, mass: 0.7 },
  /** Playful-but-professional pop for confirmations. */
  pop: { type: "spring", stiffness: 420, damping: 18, mass: 0.8 },
} as const satisfies Record<string, Transition>;

export const viewportOnce = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -48px 0px",
} as const;

const reveal: Transition = { duration: duration.section, ease: ease.out };

type RevealCustom = number | undefined;
const withDelay = (delay: RevealCustom): Transition => ({
  ...reveal,
  delay: delay ?? 0,
});

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: (d: RevealCustom) => ({ opacity: 1, transition: withDelay(d) }),
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: RevealCustom) => ({ opacity: 1, y: 0, transition: withDelay(d) }),
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: (d: RevealCustom) => ({ opacity: 1, x: 0, transition: withDelay(d) }),
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: (d: RevealCustom) => ({ opacity: 1, x: 0, transition: withDelay(d) }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: (d: RevealCustom) => ({
    opacity: 1,
    scale: 1,
    transition: withDelay(d),
  }),
};

export type StaggerCustom = { stagger?: number; delay?: number };

export const staggerContainer: Variants = {
  hidden: {},
  show: ({ stagger = 0.08, delay = 0 }: StaggerCustom = {}) => ({
    transition: { staggerChildren: stagger, delayChildren: delay },
  }),
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: ease.out },
  },
};

export const revealVariants = {
  fadeIn,
  fadeUp,
  slideInLeft,
  slideInRight,
  scaleIn,
} as const;

export type RevealVariant = keyof typeof revealVariants;
