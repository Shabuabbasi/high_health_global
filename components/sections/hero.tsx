"use client";

import { useEffect, useRef } from "react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   HERO SECTION
   Full-viewport · editorial dark · animated counter words
   ───────────────────────────────────────────────────────────── */
export function HeroSection() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate the green line width on mount
    const el = lineRef.current;
    if (!el) return;
    el.style.width = "0%";
    requestAnimationFrame(() => {
      el.style.transition = "width 1.4s cubic-bezier(0.16,1,0.3,1) 0.4s";
      el.style.width = "100%";
    });
  }, []);

  return (
    <section className="relative min-h-screen bg-forest flex flex-col overflow-hidden">
      {/* ── Background texture overlay ─────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F5F1E8' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* ── Champagne accent bar — left edge ──────────────── */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-champagne opacity-60" />

      {/* ── Main hero content ──────────────────────────────── */}
      <div className="flex-1 flex items-end pb-20 md:pb-28 pt-32 md:pt-40">
        <Container>
          <div className="grid grid-cols-12 gap-6 items-end">
            {/* Left — headline block */}
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
              {/* Eyebrow */}
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-champagne" />
                <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-sage">
                  Premium Medical Equipment Export
                </p>
              </div>

              {/* Headline */}
              <h1 className="font-serif font-light text-parchment leading-[1.03] tracking-[-0.03em]"
                style={{ fontSize: "clamp(3.25rem, 7.5vw, 7rem)" }}>
                Precision<br />
                Engineered for<br />
                <em className="text-champagne not-italic">Global Health.</em>
              </h1>

              {/* Animated rule */}
              <div className="relative h-[1px] bg-parchment/10 w-full max-w-2xl">
                <div ref={lineRef} className="absolute top-0 left-0 h-full bg-champagne" />
              </div>

              {/* Sub-copy */}
              <p className="font-sans text-[1rem] text-parchment/70 leading-relaxed max-w-lg">
                High Health Global exports certified surgical instruments,
                diagnostic systems and hospital equipment to 40+ countries —
                backed by ISO&nbsp;13485, CE Mark and FDA listings.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <LinkButton href="/products" variant="champagne" size="lg">
                  Explore Products
                </LinkButton>
                <LinkButton href="/contact" variant="outline" size="lg">
                  Request a Quote
                </LinkButton>
              </div>
            </div>

            {/* Right — floating stat cards */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 pb-2">
              {[
                { n: "40+",  label: "Export Markets" },
                { n: "2,500+", label: "Product Lines" },
                { n: "25 Yrs", label: "Industry Experience" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="border border-white/10 px-6 py-5 flex items-center justify-between group hover:border-champagne/40 transition-colors duration-300"
                >
                  <span className="font-serif text-[2rem] font-light text-parchment leading-none tracking-tight">
                    {s.n}
                  </span>
                  <span className="font-sans text-[0.6375rem] uppercase tracking-[0.14em] text-sage">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* ── Bottom scroll cue ──────────────────────────────── */}
      <div className="pb-10 flex justify-center">
        <div className="flex flex-col items-center gap-2 opacity-40">
          <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-parchment">
            Scroll
          </span>
          <div className="w-[1px] h-10 bg-parchment animate-pulse" />
        </div>
      </div>
    </section>
  );
}
