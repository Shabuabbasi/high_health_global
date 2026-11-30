"use client";

import { ServiceCard } from "./ServiceCard";
import {
  Scissors,
  Activity,
  Bed,
  Flame,
  Bone,
  Microscope,
} from "lucide-react";

const equipmentCategories = [
  {
    icon: Scissors,
    title: "Precision Surgical & Laparoscopy Sets",
    description: "Forged in German-grade AISI 410/420 stainless steel: General, Orthopedic, Laparoscopic, ENT, and Ophthalmic surgical sets with laser passivation.",
  },
  {
    icon: Activity,
    title: "Operating Room & ICU Systems",
    description: "Electro-hydraulic OR tables, dual-head shadowless LED surgical lights, multi-gas anesthesia stations, and 12-lead ICU patient monitors.",
  },
  {
    icon: Bed,
    title: "Hospital Ward & CSSD Furniture",
    description: "5-function motorized ICU beds, examination tables, medical trolleys, SS-304 scrub sinks, and patient transport stretchers.",
  },
  {
    icon: Flame,
    title: "Sterilization & Autoclave Units",
    description: "Hospital-grade high-pressure steam autoclaves, EO gas sterilizers, ultrasonic instrument washers, and validation monitoring kits.",
  },
  {
    icon: Bone,
    title: "Orthopedic Implants & Fixation",
    description: "Biocompatible medical titanium plates, cannulated locking screws, intramedullary nails, and spinal reconstruction rods.",
  },
  {
    icon: Microscope,
    title: "Diagnostic Imaging & Clinical Lab",
    description: "Digital color Doppler ultrasound systems, high-frequency mobile X-ray units, 12-channel digital ECG, and clinical chemistry analyzers.",
  },
];

export function ServicesGrid() {
  return (
    /* SKY background (60%) */
    <section id="products" className="relative py-24 sm:py-32 w-full bg-gradient-to-b from-[#eaf4f9]/60 via-[#f0f8fb] to-[#eaf4f9]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Ocean badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] backdrop-blur-md border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase mb-4 shadow-2xs">
            Core Equipment Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Certified Medical Equipment,{" "}
            {/* Ocean gradient headline */}
            <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
              Built for Global Healthcare.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            High Health Global exports over 2,500 compliant medical SKUs. Every unit undergoes multi-stage metallurgical
            and electronic quality inspection prior to air and ocean freight dispatch.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {equipmentCategories.map((item, index) => (
            <ServiceCard
              key={item.title}
              index={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
