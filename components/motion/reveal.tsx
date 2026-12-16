"use client";

import * as m from "motion/react-m";
import {
  revealVariants,
  staggerContainer,
  staggerItem,
  viewportOnce,
  type RevealVariant,
} from "./tokens";

/**
 * Tag map. Explicit (rather than m[as]) so unused tags tree-shake away and
 * the polymorphic `as` prop stays typed.
 */
const tags = {
  div: m.div,
  section: m.section,
  article: m.article,
  header: m.header,
  aside: m.aside,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  p: m.p,
  span: m.span,
} as const;

type Tag = keyof typeof tags;

type BaseProps = {
  as?: Tag;
  className?: string;
  children?: React.ReactNode;
  id?: string;
};

/**
 * Reveal a block once as it scrolls into view. Server-rendered children stay
 * server components; this only wraps them.
 *
 * `data-m` lets a <noscript> rule keep content visible without JavaScript.
 */
export function Reveal({
  as = "div",
  variant = "fadeUp",
  delay = 0,
  className,
  children,
  id,
}: BaseProps & { variant?: RevealVariant; delay?: number }) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      id={id}
      data-m=""
      className={className}
      variants={revealVariants[variant]}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Component>
  );
}

/**
 * Container that staggers its <StaggerItem> children into view.
 * Items inherit the "hidden"/"show" labels, so they need no props of their own.
 */
export function Stagger({
  as = "div",
  stagger = 0.08,
  delay = 0,
  className,
  children,
  id,
}: BaseProps & { stagger?: number; delay?: number }) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      id={id}
      className={className}
      variants={staggerContainer}
      custom={{ stagger, delay }}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  as = "div",
  className,
  children,
  id,
}: BaseProps) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      id={id}
      data-m=""
      className={className}
      variants={staggerItem}
    >
      {children}
    </Component>
  );
}
