"use client";

import {
  Plane,
  Ship,
  ShieldCheck,
  FileCheck2,
  Package,
  Layers,
  MapPin,
  Clock,
} from "lucide-react";

const corridors = [
  {
    region: "Middle East & Gulf (GCC)",
    countries: "Saudi Arabia · UAE · Qatar · Oman · Kuwait · Bahrain · Iraq",
    transit: "Air: 24-48 Hours · Ocean: 4-7 Days via Karachi",
    focus: "Surgical Instruments, ICU Beds, Autoclaves",
  },
  {
    region: "United Kingdom & Europe",
    countries: "UK · Germany · Poland · Romania · Spain · Italy · Czechia",
    transit: "Air: 2-3 Days · Ocean: 18-24 Days",
    focus: "CE-Marked Surgical Sets, Hospital Trolleys",
  },
  {
    region: "Africa & Sub-Saharan",
    countries: "Kenya · Nigeria · South Africa · Ghana · Tanzania · Ethiopia",
    transit: "Air: 2-4 Days · Ocean: 14-20 Days",
    focus: "MOH Tenders, Turnkey Ward Infrastructure",
  },
  {
    region: "Central Asia & CIS",
    countries: "Kazakhstan · Uzbekistan · Azerbaijan · Kyrgyzstan · Tajikistan",
    transit: "Overland Transit & Air: 3-5 Days",
    focus: "Orthopedic Implants, Sterilization Systems",
  },
];

export function GlobalLogistics() {
  return (
    /* SKY background (60%) */
    <section id="logistics" className="relative py-24 sm:py-32 w-full bg-[#f0f8fb]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          {/* Ocean badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf4f9] border border-[#9fcbdb]/50 text-[#1b4f6e] text-xs font-semibold tracking-wider uppercase mb-4">
            <Plane className="h-3.5 w-3.5 text-[#1b4f6e]" />
            Worldwide Export Logistics &amp; Compliance
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Streamlined Global Logistics <br />
            <span className="bg-gradient-to-r from-[#1b4f6e] to-[#246087] bg-clip-text text-transparent">
              From Rawalpindi to Your Hospital Port.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Every shipment is prepared with military-grade packaging, sterilized barrier protection,
            and complete consular documentation for smooth customs clearance at any international port.
          </p>
        </div>

        {/* 4 Corridor Cards — Ocean-bordered white glass */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {corridors.map((c) => (
            <div
              key={c.region}
              className="p-8 rounded-2xl bg-white/80 backdrop-blur-xl border border-[#9fcbdb]/40 shadow-[0_10px_30px_-5px_rgba(27,79,110,0.06)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                {/* Ocean label */}
                <span className="text-xs font-bold uppercase tracking-wider text-[#1b4f6e]">
                  Export Corridor
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  {c.transit}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {c.region}
              </h3>

              <p className="text-sm text-slate-700 font-medium mb-4">
                {c.countries}
              </p>

              <div className="pt-3 border-t border-[#9fcbdb]/30 flex items-center justify-between text-xs text-slate-500">
                <span>Top Categories:</span>
                <span className="font-semibold text-slate-800">{c.focus}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Export Standards Bar — Sky tinted container (60%) */}
        <div id="compliance" className="rounded-3xl bg-[#eaf4f9]/80 border border-[#9fcbdb]/40 p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h4 className="text-2xl font-bold text-slate-900">
              International Export Standard Operating Procedures
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              All consignments adhere strictly to international packaging and maritime transport requirements.
            </p>
          </div>

          {/* White cards on Sky base */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-[#9fcbdb]/30 shadow-xs">
              {/* Ocean icon */}
              <Package className="h-6 w-6 text-[#1b4f6e] mb-3" />
              <h5 className="text-sm font-bold text-slate-900">Anti-Corrosive Packing</h5>
              <p className="text-xs text-slate-600 mt-1">
                Moisture-proof VCI barrier wrap, bubble shock-cushioning, and heavy-duty export master cartons.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#9fcbdb]/30 shadow-xs">
              <FileCheck2 className="h-6 w-6 text-[#1b4f6e] mb-3" />
              <h5 className="text-sm font-bold text-slate-900">Chamber of Commerce Origin</h5>
              <p className="text-xs text-slate-600 mt-1">
                Authenticated Certificate of Origin, attested Commercial Invoices, and Packing Lists.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#9fcbdb]/30 shadow-xs">
              <ShieldCheck className="h-6 w-6 text-[#1b4f6e] mb-3" />
              <h5 className="text-sm font-bold text-slate-900">Third-Party Inspection</h5>
              <p className="text-xs text-slate-600 mt-1">
                SGS, Intertek, or Cotecna pre-shipment inspection verification and sealing upon request.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#9fcbdb]/30 shadow-xs">
              <Ship className="h-6 w-6 text-[#1b4f6e] mb-3" />
              <h5 className="text-sm font-bold text-slate-900">Incoterms Flexibility</h5>
              <p className="text-xs text-slate-600 mt-1">
                Full support for FOB Karachi, CIF Destination Port, CFR, and Air DDP worldwide.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
