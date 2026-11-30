"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Globe,
  FileText,
  CheckCircle2,
  ChevronDown,
  Heart,
} from "lucide-react";

/* ── Heartbeat Badge ──────────────────────────────────────────────────── */
function HeartbeatBadge() {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-[#9fcbdb]/60 shadow-[0_8px_24px_-6px_rgba(224,92,53,0.18)]">
      {/* Pulsing heart icon */}
      <span className="relative flex items-center justify-center h-7 w-7">
        {/* Soft outer ring */}
        <span className="absolute inline-block h-7 w-7 rounded-full bg-coral-500/20 animate-ping-soft" />
        <Heart
          className="relative z-10 h-5 w-5 text-[#e05c35] fill-[#e05c35] animate-heart-pulse"
          strokeWidth={0}
        />
      </span>

      {/* ECG line SVG */}
      <svg
        viewBox="0 0 110 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-[68px]"
        aria-hidden="true"
      >
        <path
          d="M0 18 L18 18 L24 6 L30 30 L38 2 L46 32 L52 18 L62 18 L68 10 L74 26 L80 18 L110 18"
          stroke="#e05c35"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-draw"
        />
      </svg>

      {/* Label + live dot */}
      <div className="flex flex-col leading-tight">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e]">
          Live Status
        </span>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-dot-blink" />
          Operational
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const [activeView, setActiveView] = useState<"shield" | "objects">("objects");

  return (
    /* SKY background (60%) — large surface */
    <section
      id="home"
      className="relative w-full pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-[#f0f8fb] via-[#eaf4f9] to-[#dff0f7]"
    >
      {/* Sky ambient glows */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-[#1b4f6e]/08 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-[#8ecde4]/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[58vh]">

          {/* LEFT HERO CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start gap-6 text-left"
          >
            {/* Heartbeat live-status badge */}
            <HeartbeatBadge />

            {/* Kicker — Ocean accent */}
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1b4f6e]">
              <span className="h-px w-6 bg-[#1b4f6e]/60"></span>
              <span>Medical Equipment &amp; Surgical Solutions Since 2000 · Rawalpindi HQ</span>
            </p>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Advancing Healthcare with <br />
              {/* Ocean gradient on headline accent */}
              <span className="bg-gradient-to-r from-[#1b4f6e] via-[#2e739e] to-[#246087] bg-clip-text text-transparent">
                Precision Surgical &amp; Hospital Equipment.
              </span>
            </h1>

            {/* B2B Copy */}
            <p className="max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              High Health Global supplies certified surgical instruments, operating room suites,
              and hospital infrastructure backed by ISO 13485:2016, CE, and DRAP registration to healthcare
              authorities and distributor networks across 40+ global markets.
            </p>

            {/* Action Buttons — Coral primary CTA, Sky secondary */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              {/* Coral CTA — 10% accent */}
              <a
                href="#products"
                className="relative inline-flex select-none items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] h-12 px-7 text-sm gap-2.5 bg-[#e05c35] hover:bg-[#cc4a28] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.20),0_8px_24px_-8px_rgba(224,92,53,0.60)] hover:shadow-[0_10px_28px_-6px_rgba(224,92,53,0.70)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Explore equipment</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {/* Sky/Ocean secondary button */}
              <a
                href="#rfq"
                className="relative inline-flex select-none items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] h-12 px-7 text-sm gap-2.5 bg-white/80 hover:bg-white text-[#1b4f6e] border border-[#9fcbdb]/70 shadow-xs hover:border-[#1b4f6e]/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Talk to our team</span>
              </a>
            </div>

            {/* Trust Strip — Ocean icons */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#9fcbdb]/50 w-full max-w-xl">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm">
                  <ShieldCheck className="h-4 w-4 text-[#1b4f6e]" />
                  <span>ISO 13485:2016</span>
                </div>
                <span className="text-[11px] text-slate-500">Medical Devices QMS</span>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>CE &amp; DRAP</span>
                </div>
                <span className="text-[11px] text-slate-500">Global Conformity</span>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm">
                  <Award className="h-4 w-4 text-amber-500" />
                  <span>40+ Markets</span>
                </div>
                <span className="text-[11px] text-slate-500">GCC, Europe, Africa</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT VISUAL SHOWCASE */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* Ocean radial halo */}
            <div className="pointer-events-none absolute inset-0 m-auto h-80 w-80 rounded-full bg-gradient-to-tr from-[#1b4f6e]/20 via-[#8ecde4]/25 to-transparent blur-3xl" />

            {/* Pill Toggle — Ocean active state */}
            <div className="flex items-center gap-1.5 p-1 mb-5 rounded-full bg-[#f0f8fb]/90 backdrop-blur-md border border-[#9fcbdb]/60 shadow-xs z-30">
              <button
                type="button"
                onClick={() => setActiveView("objects")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeView === "objects"
                    ? "bg-[#1b4f6e] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Equipment Lines</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView("shield")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeView === "shield"
                    ? "bg-[#1b4f6e] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>ISO Quality Mark</span>
              </button>
            </div>

            {/* Visual Display Stage */}
            <div className="relative w-full max-w-[340px] sm:max-w-[420px] aspect-square flex items-center justify-center">
              <AnimatePresence mode="wait">
                {activeView === "objects" ? (
                  <motion.div
                    key="objects"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative z-10 w-full h-full flex items-center justify-center select-none"
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-full flex items-center justify-center"
                    >
                      <Image
                        src="/medical-objects.png"
                        alt="Export Equipment Portfolio"
                        width={460}
                        height={460}
                        priority
                        className="w-full h-auto object-contain drop-shadow-[0_25px_35px_rgba(27,79,110,0.22)]"
                      />
                    </motion.div>

                    {/* Sky glass badges — Ocean text */}
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-2 -left-3 px-4 py-2 rounded-2xl bg-[#f0f8fb]/90 backdrop-blur-xl border border-[#9fcbdb]/60 shadow-lg text-left"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e]">Certified Equipment</p>
                      <p className="text-xs font-semibold text-slate-900">OT Suites &amp; Autoclaves</p>
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute -bottom-2 -right-3 px-4 py-2 rounded-2xl bg-[#f0f8fb]/90 backdrop-blur-xl border border-[#9fcbdb]/60 shadow-lg text-left"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e]">Export Catalog</p>
                      <p className="text-xs font-semibold text-slate-900">2,500+ Hospital SKUs</p>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="shield"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative z-10 w-full h-full flex items-center justify-center select-none"
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-full flex items-center justify-center"
                    >
                      <Image
                        src="/shield.png"
                        alt="High Health Global Certified Medical Equipment"
                        width={460}
                        height={460}
                        priority
                        className="w-full h-auto object-contain drop-shadow-[0_25px_35px_rgba(27,79,110,0.25)]"
                      />
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-2 -left-3 px-4 py-2 rounded-2xl bg-[#f0f8fb]/90 backdrop-blur-xl border border-[#9fcbdb]/60 shadow-lg text-left"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e]">Quality Standard</p>
                      <p className="text-xs font-semibold text-slate-900">AISI 410/420 German Steel</p>
                    </motion.div>

                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute -bottom-2 -right-3 px-4 py-2 rounded-2xl bg-[#f0f8fb]/90 backdrop-blur-xl border border-[#9fcbdb]/60 shadow-lg text-left"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#1b4f6e]">Certified Export</p>
                      <p className="text-xs font-semibold text-slate-900">CE, DRAP &amp; ISO 13485</p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-8 flex justify-center w-full">
          <a
            href="#marketplace"
            aria-label="Scroll down to surgical marketplace"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0f8fb]/90 hover:bg-white backdrop-blur-md border border-[#9fcbdb]/60 text-[#1b4f6e] shadow-[0_4px_16px_rgba(27,79,110,0.12)] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
          >
            <ChevronDown className="h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
