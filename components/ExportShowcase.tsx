"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Globe2,
  FileCheck,
  ShieldCheck,
  PlaneTakeoff,
  Award,
  ArrowRight,
  CheckCircle,
  Building,
} from "lucide-react";

const exportCategories = [
  {
    title: "Precision Surgical Instruments",
    specs: "AISI 410/420 German-grade stainless steel, reusable & single-use sets for general surgery, laparoscopy, and microsurgery.",
    origin: "Manufactured in Pakistan",
  },
  {
    title: "Hospital & ICU Infrastructure",
    specs: "Multi-functional electric ICU beds, operating tables, LED shadowless theater lights, and emergency transfer trolleys.",
    origin: "ISO 9001 / ISO 13485",
  },
  {
    title: "Diagnostic & Monitoring Devices",
    specs: "Multi-parameter patient monitors, digital 12-channel ECG systems, portable color doppler ultrasound units.",
    origin: "CE Marked & Calibrated",
  },
  {
    title: "Orthopedic Implants & Trauma",
    specs: "Titanium bone plates, locking screws, intramedullary nails, and spinal fixation rods certified to ASTM standards.",
    origin: "Class IIb / III Certified",
  },
];

export function ExportShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [inquirySent, setInquirySent] = useState(false);

  return (
    /* SKY background (60%) */
    <section id="export" className="relative py-24 sm:py-32 w-full bg-gradient-to-b from-white/60 via-[#eaf4f9]/60 to-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            {/* Ocean badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase mb-4">
              <Globe2 className="h-3.5 w-3.5 text-[#1b4f6e]" />
              International Trade Division
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Exporting Certified Medical Equipment <br />
              <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
                From Pakistan to 40+ Countries.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              With Pakistan&apos;s renowned heritage in surgical instrument manufacturing and our rigorous ISO 13485 quality control,
              we supply government health ministries, private hospitals, and procurement partners worldwide.
            </p>
          </div>
        </div>

        {/* 4 Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {exportCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white/75 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-[0_10px_30px_-5px_rgba(27,79,110,0.06)] hover:shadow-[0_20px_40px_-5px_rgba(27,79,110,0.16)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  {/* Ocean origin badge */}
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1b4f6e] px-2.5 py-1 rounded-md bg-[#eaf4f9] border border-[#9fcbdb]/50">
                    {cat.origin}
                  </span>
                  <Award className="h-5 w-5 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {cat.specs}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#9fcbdb]/30 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Inspection &amp; Customs Docs Included</span>
                {/* Coral accent link */}
                <span className="text-[#e05c35] hover:text-[#cc4a28] cursor-pointer flex items-center gap-1 transition-colors">
                  Request Specs <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Export Certification Strip — white glass card on Sky */}
        <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-[#9fcbdb]/40 p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-2xl font-bold text-slate-900">
                Export Compliance &amp; Trade Accreditations
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                All export orders processed through our Rawalpindi headquarters include official Chamber of Commerce
                Certificates of Origin, DRAP Free Sale Certificates, sanitized export packaging, and temperature-controlled air &amp; sea freight routing.
              </p>
              
              {/* Ocean accent chips */}
              <div className="flex flex-wrap gap-4 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf4f9] border border-[#9fcbdb]/50 text-xs font-semibold text-[#1b4f6e]">
                  <ShieldCheck className="h-4 w-4 text-[#1b4f6e]" /> ISO 13485:2016 Certified
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf4f9] border border-[#9fcbdb]/50 text-xs font-semibold text-[#1b4f6e]">
                  <FileCheck className="h-4 w-4 text-[#1b4f6e]" /> CE Marking Compliance
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf4f9] border border-[#9fcbdb]/50 text-xs font-semibold text-[#1b4f6e]">
                  <Building className="h-4 w-4 text-[#1b4f6e]" /> DRAP Establishment License
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#eaf4f9] border border-[#9fcbdb]/50 text-xs font-semibold text-[#1b4f6e]">
                  <PlaneTakeoff className="h-4 w-4 text-[#1b4f6e]" /> Global Logistics Hub
                </span>
              </div>
            </div>

            {/* Quick Export RFQ Box — Ocean dark */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-[#0d2d3f] to-[#1b4f6e] text-white shadow-lg space-y-4 border border-[#246087]/30">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8ecde4]">Fast-Track RFQ</span>
                <span className="text-[11px] text-[#9fcbdb]/70">Reply in &lt; 24h</span>
              </div>
              <p className="text-xs text-[#9fcbdb]/80 leading-relaxed">
                Submit your institutional tender or distributor quotation requirement to our export directors in Rawalpindi.
              </p>
              
              {inquirySent ? (
                <div className="p-3 rounded-xl bg-[#246087]/40 text-[#8ecde4] text-xs text-center font-medium">
                  ✓ Inquiry logged! Our Export Desk will contact your organization today.
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <input
                    type="email"
                    placeholder="Enter institutional email..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#246087]/30 border border-[#2e739e]/50 text-white placeholder:text-[#9fcbdb]/50 text-xs focus:outline-none focus:ring-1 focus:ring-[#8ecde4]"
                  />
                  {/* Coral CTA button */}
                  <button
                    onClick={() => setInquirySent(true)}
                    className="w-full py-2.5 rounded-xl bg-[#e05c35] hover:bg-[#cc4a28] text-white font-semibold text-xs tracking-wide shadow-md transition-all cursor-pointer"
                  >
                    Request Export Price List &amp; Catalog
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
