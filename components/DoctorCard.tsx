"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck2,
  Clock,
  Star,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Sparkles,
  MapPin,
} from "lucide-react";

export function DoctorCard() {
  const shouldReduceMotion = useReducedMotion();
  const [booked, setBooked] = useState(false);

  return (
    <section id="appointment" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Ambient background blur */}
      <div className="pointer-events-none absolute top-1/2 -left-48 h-96 w-96 rounded-full bg-[#2bb3b1]/15 blur-3xl -translate-y-1/2" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-teal-100/40 blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ----------------- LEFT: HEADING & ACTIONS ----------------- */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start gap-6 text-left"
          >
            {/* Pill Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#2bb3b1]/30 text-[#15605d] text-xs font-semibold tracking-wider uppercase shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#2bb3b1]" />
              PMDC Verified Specialists
            </div>

            {/* Left Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Book Senior Specialists <br />
              <span className="bg-gradient-to-r from-[#2bb3b1] to-teal-800 bg-clip-text text-transparent">
                In Rawalpindi, Islamabad & Online.
              </span>
            </h2>

            {/* Supportive text */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-lg">
              Consult with vetted professors and fellows holding FCPS, MRCP, and FRCS certifications.
              Schedule in-person executive clinic visits in Rawalpindi / Islamabad or private encrypted video consultations from anywhere in Pakistan and abroad.
            </p>

            {/* Interactive Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setBooked(true)}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#2bb3b1] text-white font-semibold text-sm shadow-[0_8px_25px_rgba(43,179,177,0.38)] hover:bg-[#239c9a] hover:shadow-[0_12px_30px_rgba(43,179,177,0.48)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <CalendarCheck2 className="h-4 w-4" />
                Book Now (Rs. 3,500 / $35)
              </button>

              <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 backdrop-blur-md border border-[#2bb3b1]/40 text-[#17625f] font-semibold text-sm hover:bg-teal-50 shadow-xs transition-all duration-200 cursor-pointer">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                </span>
                Available Today in Hub
              </button>
            </div>

            {/* Booking Features List */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#2bb3b1] flex-shrink-0" />
                <span>PMDC & College of Physicians and Surgeons verified</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#2bb3b1] flex-shrink-0" />
                <span>Executive Clinic at Saddar, Rawalpindi with valet parking</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#2bb3b1] flex-shrink-0" />
                <span>Overseas Pakistani portal with instant prescription delivery to family</span>
              </div>
            </div>

          </motion.div>

          {/* ----------------- RIGHT: FLOATING GLASS DOCTOR CARD ----------------- */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end"
          >
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 max-w-md m-auto h-72 rounded-3xl bg-gradient-to-r from-teal-200/30 to-[#2bb3b1]/20 blur-2xl pointer-events-none" />

            {/* Glass Doctor Card */}
            <div className="relative w-full max-w-md rounded-2xl bg-white/70 backdrop-blur-xl border border-white/90 p-8 shadow-[0_20px_50px_rgba(43,179,177,0.12)] hover:shadow-[0_30px_60px_rgba(43,179,177,0.2)] transition-all duration-300">
              
              {/* Top Banner Row */}
              <div className="flex items-center justify-between gap-2 mb-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                  </span>
                  Clinic & Video Slots Open
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50/80 border border-amber-200/60 text-xs font-bold text-amber-800">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>4.95</span>
                  <span className="text-slate-400 font-normal">(1,850+ patients)</span>
                </div>
              </div>

              {/* Doctor Profile Center */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-6">
                <div className="relative flex-shrink-0">
                  <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-teal-50">
                    <Image
                      src="/doctor.png"
                      alt="Prof. Dr. Tariq Mansoor"
                      width={120}
                      height={120}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white border-2 border-white shadow-xs" title="Verified Consultant">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </div>
                </div>

                <div className="text-center sm:text-left flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    Prof. Dr. Tariq Mansoor
                  </h3>
                  <p className="text-sm font-semibold text-[#186a67] mt-0.5">
                    MBBS, FCPS, FRCP (UK)
                  </p>
                  <p className="text-xs text-[#2bb3b1] font-medium mt-0.5">
                    Consultant Cardiologist & Vascular Specialist
                  </p>
                  <p className="text-xs text-slate-500 mt-2 flex items-center justify-center sm:justify-start gap-1">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>Executive Care, Saddar, Rawalpindi</span>
                  </p>
                </div>
              </div>

              {/* Consultation Details Chips */}
              <div className="grid grid-cols-2 gap-3 mb-6 p-3 rounded-xl bg-teal-50/60 border border-teal-100/80">
                <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                  <Clock className="h-4 w-4 text-[#2bb3b1]" />
                  <span>Today: <strong>4:00 PM – 9:00 PM</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                  <PhoneCall className="h-4 w-4 text-[#2bb3b1]" />
                  <span>In-Clinic & Video</span>
                </div>
              </div>

              {/* Doctor Card "Book Now" Button */}
              <button
                onClick={() => setBooked(true)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#2bb3b1] hover:bg-[#239c9a] text-white font-semibold text-sm shadow-[0_6px_20px_rgba(43,179,177,0.35)] hover:shadow-[0_8px_25px_rgba(43,179,177,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>Reserve Consultation Slot</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Feedback toast when clicked */}
              {booked && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium text-center"
                >
                  ✓ Slot held! Our Rawalpindi medical desk will send you WhatsApp confirmation within 10 minutes.
                </motion.div>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
