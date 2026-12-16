"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as m from "motion/react-m";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ease } from "./tokens";

/**
 * Counts up to `value` the first time it scrolls into view.
 *
 * - The server renders the final value, so SEO, no-JS and print are accurate.
 * - A screen-reader-only copy of the final value is always present; the
 *   animating digits are aria-hidden so assistive tech never hears "3, 17, 24".
 * - The animation always lands exactly on `value`.
 */
export function CountUp({
  value,
  duration = 1.2,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const fmt = useMemo(() => new Intl.NumberFormat("en-US"), []);
  const count = useMotionValue(value);
  const text = useTransform(
    count,
    (v) => `${prefix}${fmt.format(Math.round(v))}${suffix}`,
  );
  const started = useRef(false);

  // Rewind to zero before the element is seen (it is off-screen or about to
  // animate), so there is no final-value flash right before the count starts.
  useLayoutEffect(() => {
    if (!reduce && !started.current) count.set(0);
  }, [count, reduce]);

  useEffect(() => {
    if (!inView) return;
    started.current = true;
    if (reduce) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration, ease: ease.out });
    return () => {
      controls.stop();
      count.set(value);
    };
  }, [inView, reduce, value, duration, count]);

  const finalText = `${prefix}${fmt.format(value)}${suffix}`;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{finalText}</span>
      <m.span aria-hidden="true" className="tabular-nums">
        {text}
      </m.span>
    </span>
  );
}
