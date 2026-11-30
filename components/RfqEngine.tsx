"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  Send,
  Building,
  Globe2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Mail,
  Phone,
  Download,
} from "lucide-react";

export function RfqEngine() {
  const shouldReduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  /* Common input classes — Sky base, Ocean focus ring */
  const inputCls =
    "w-full px-4 py-2.5 rounded-xl bg-[#f0f8fb]/80 border border-[#9fcbdb]/50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b4f6e]/30 focus:border-[#1b4f6e]";

  return (
    /* SKY background (60%) */
    <section id="rfq" className="relative py-24 sm:py-32 w-full overflow-hidden bg-gradient-to-b from-[#eaf4f9]/60 via-[#f0f8fb] to-[#eaf4f9]/40">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-1/3 -left-40 h-96 w-96 rounded-full bg-[#1b4f6e]/08 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -right-40 h-96 w-96 rounded-full bg-[#8ecde4]/12 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: RFQ INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start gap-6 text-left"
          >
            {/* Ocean badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] backdrop-blur-md border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase shadow-2xs">
              <FileText className="h-3.5 w-3.5 text-[#1b4f6e]" />
              Institutional Procurement &amp; Tenders
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Request Quotation <br />
              <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
                Or Tender Bidding Specs.
              </span>
            </h2>

            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Whether you are an overseas hospital procurement officer, medical equipment distributor,
              or ministry tender agency, our Rawalpindi Export Desk prepares comprehensive commercial offers within 24 hours.
            </p>

            {/* Capability list — Ocean checkmarks */}
            <div className="space-y-3.5 pt-2 w-full">
              {[
                "Letter of Credit (LC) & Consular Documentation Support",
                "Custom Laser-Etching & OEM Branding on Surgical Sets",
                "Sample sets dispatched via DHL/FedEx Express in 48-72h",
                "ISO 13485:2016 & CE Compliance Dossiers Attached",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#1b4f6e] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Contact Box — white glass on Sky */}
            <div className="w-full p-6 rounded-2xl bg-white/75 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-sm space-y-3 mt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1b4f6e]">
                Direct Export Desk · Rawalpindi HQ
              </span>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Phone className="h-4 w-4 text-[#1b4f6e]" />
                <span>Phone / WhatsApp: +92 (51) 111-432-584</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Mail className="h-4 w-4 text-[#1b4f6e]" />
                <span>export@highhealthglobal.com</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: RFQ FORM */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            {/* White glass form card — Ocean border */}
            <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-[#9fcbdb]/40 p-8 sm:p-10 shadow-[0_20px_50px_rgba(27,79,110,0.09)]">
              
              <div className="flex items-center justify-between border-b border-[#9fcbdb]/30 pb-5 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Institutional RFQ Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Receive detailed pricing, packing dimensions, and delivery lead times.
                  </p>
                </div>
                {/* Ocean response badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50 text-xs font-semibold text-[#1b4f6e]">
                  <Clock className="h-3.5 w-3.5 text-[#1b4f6e]" />
                  <span>24h Response</span>
                </div>
              </div>

              {submitted ? (
                /* Success Message */
                <div className="py-16 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">
                    RFQ Received Successfully!
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you. Our international export directors in Rawalpindi are reviewing your specifications and will send an official commercial quotation with compliance certificates to your email.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#e05c35] hover:underline pt-2 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                /* RFQ Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Organization / Hospital *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Al-Noor Specialized Hospital"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Destination Country *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Saudi Arabia, UAE, UK, Kenya"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Procurement Officer Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Faisal Al-Humaid"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Institutional Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. procurement@hospital.org"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        WhatsApp / Direct Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+966 50 123 4567"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Primary Equipment Category *
                      </label>
                      <select
                        required
                        className={inputCls}
                      >
                        <option value="">Select category...</option>
                        <option value="surgical">Precision Surgical &amp; Laparoscopy Sets</option>
                        <option value="or-icu">Operating Room (OR) &amp; ICU Systems</option>
                        <option value="furniture">Hospital Ward Beds &amp; Stainless Steel Furniture</option>
                        <option value="autoclaves">Autoclaves &amp; Sterilization Units</option>
                        <option value="orthopedic">Orthopedic Implants &amp; Fixation</option>
                        <option value="diagnostic">Diagnostic Imaging &amp; Lab Equipment</option>
                        <option value="turnkey">Complete Turnkey Hospital Outfitting</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Specification Details, Quantities &amp; Incoterms Preference *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Please mention required items, target quantities, preferred Incoterms (e.g. FOB Karachi or CIF Jeddah/Dubai), and any specific tender deadlines..."
                      className={inputCls}
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    {/* Coral CTA submit button */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#e05c35] hover:bg-[#cc4a28] text-white font-semibold text-sm shadow-[0_6px_20px_rgba(224,92,53,0.35)] hover:shadow-[0_8px_25px_rgba(224,92,53,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit RFQ to Export Directorate</span>
                    </button>
                    <p className="text-[11px] text-slate-400 text-center mt-2.5">
                      Official commercial offer with pricing in USD / EUR / SAR and technical datasheets dispatched in &lt;24 hours.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
