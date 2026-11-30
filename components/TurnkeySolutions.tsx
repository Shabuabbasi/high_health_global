"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  CheckCircle,
  FileText,
  Boxes,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const solutions = [
  {
    icon: Stethoscope,
    badge: "Surgical Suite",
    title: "Complete Operating Room (OR) Outfitting",
    description: "Integrated turnkey setup featuring electro-hydraulic operating tables, shadowless LED surgical lights, ceiling pendant arms, and anesthesia monitoring stations.",
    points: ["Pre-configured electrical compliance", "Laminar airflow compatible", "Full ergonomic layout support"],
  },
  {
    icon: Building2,
    badge: "Critical Care",
    title: "ICU & High Dependency Ward Systems",
    description: "Standardized equipment suites for 10-bed to 100-bed intensive care units including motorized ICU beds, multi-parameter telemetry, and infusion pump arrays.",
    points: ["Central nurse-station telemetry", "Emergency backup battery power", "Antimicrobial surface coatings"],
  },
  {
    icon: Boxes,
    badge: "Sterilization",
    title: "Turnkey CSSD & Decontamination Centers",
    description: "Central Sterile Services Departments engineered with double-door pass-through steam autoclaves, ultrasonic cleaning troughs, and sterile packaging heat sealers.",
    points: ["Workflow separation (Dirty → Clean → Sterile)", "EN 285 European autoclave compliance", "Validation logging systems"],
  },
];

export function TurnkeySolutions() {
  const shouldReduceMotion = useReducedMotion();

  return (
    /* SKY base with Ocean structure accent */
    <section id="solutions" className="relative py-24 sm:py-32 w-full bg-gradient-to-b from-[#f0f8fb] via-white to-[#eaf4f9]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          {/* Ocean badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase mb-4">
            <Building2 className="h-3.5 w-3.5 text-[#1b4f6e]" />
            Turnkey Procurement &amp; Hospital Projects
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Institutional Hospital Solutions <br />
            <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
              From Design to Commissioning.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            High Health Global partners with health ministries, turnkey contractors, and private hospital developers
            to deliver fully equipped clinical departments under international tender standards.
          </p>
        </div>

        {/* 3 Solution Cards — white glass with Ocean borders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((sol, index) => {
            const Icon = sol.icon;
            return (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="p-8 rounded-2xl bg-white/80 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-[0_12px_35px_-5px_rgba(27,79,110,0.07)] hover:shadow-[0_25px_50px_-10px_rgba(27,79,110,0.16)] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Ocean badge */}
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1b4f6e] px-3 py-1 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50">
                      {sol.badge}
                    </span>
                    {/* Ocean icon */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4f9] text-[#1b4f6e] border border-[#9fcbdb]/50">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-3">
                    {sol.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {sol.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#9fcbdb]/30">
                    {sol.points.map((pt) => (
                      <div key={pt} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle className="h-4 w-4 text-[#1b4f6e] flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#9fcbdb]/30">
                  {/* Coral text link accent */}
                  <a
                    href="#rfq"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e05c35] hover:text-[#cc4a28] transition-colors"
                  >
                    <span>Request Department Spec Sheet</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tender Credibility Strip — Ocean dark background (30%) */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0d2d3f] to-[#1b4f6e] text-white p-8 sm:p-10 shadow-xl border border-[#246087]/30">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ecde4]">
                Institutional Bidding &amp; Global Tenders
              </span>
              <h4 className="text-xl sm:text-2xl font-bold">
                Participating in Government &amp; NGO Health Procurement
              </h4>
              <p className="text-xs sm:text-sm text-[#9fcbdb]/80 max-w-2xl leading-relaxed">
                We accept Irrevocable Letters of Credit (LC), provide performance bonds, coordinate with international pre-shipment inspection agencies (SGS, Intertek, Bureau Veritas), and supply full consular documentation.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              {/* Coral CTA button on Ocean background */}
              <a
                href="#rfq"
                className="px-6 py-3 rounded-full bg-[#e05c35] hover:bg-[#cc4a28] text-white font-semibold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                Submit Tender Requirements
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
