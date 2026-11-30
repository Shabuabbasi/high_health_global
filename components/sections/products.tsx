import Link from "next/link";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   PRODUCT CATEGORIES SECTION
   ───────────────────────────────────────────────────────────── */

const categories = [
  {
    id: "surgical",
    number: "01",
    title: "Surgical Instruments",
    description:
      "Precision-forged scalpels, forceps, retractors and specialised sets for general, orthopaedic and laparoscopic surgery.",
    items: ["General Surgery Sets", "Laparoscopic Tools", "Orthopaedic Instruments", "Neurosurgery Sets"],
    href: "/products/surgical",
    accent: "bg-forest",
  },
  {
    id: "diagnostic",
    number: "02",
    title: "Diagnostic Equipment",
    description:
      "Patient monitoring, ultrasound, ECG and laboratory diagnostic systems calibrated for clinical-grade accuracy.",
    items: ["Patient Monitors", "Ultrasound Systems", "ECG Machines", "Laboratory Analysers"],
    href: "/products/diagnostic",
    accent: "bg-champagne",
  },
  {
    id: "hospital",
    number: "03",
    title: "Hospital Furniture",
    description:
      "Medical-grade hospital beds, examination tables, operating theatre tables and ICU trolleys.",
    items: ["ICU Hospital Beds", "Operating Tables", "Examination Couches", "IV Stands & Trolleys"],
    href: "/products/furniture",
    accent: "bg-sage",
  },
  {
    id: "sterilization",
    number: "04",
    title: "Sterilization Systems",
    description:
      "Autoclaves, UV sterilizers, washer-disinfectors and cold sterilization solutions for CSSD departments.",
    items: ["Steam Autoclaves", "EO Gas Sterilizers", "UV Cabinet Systems", "Washer-Disinfectors"],
    href: "/products/sterilization",
    accent: "bg-forest",
  },
  {
    id: "orthopaedic",
    number: "05",
    title: "Orthopaedic Implants",
    description:
      "Titanium and stainless-steel implants for hip, knee, spine and trauma — certified to ASTM & ISO standards.",
    items: ["Hip Replacement Systems", "Knee Implants", "Spinal Fixation", "Trauma Plates & Screws"],
    href: "/products/orthopaedic",
    accent: "bg-champagne",
  },
  {
    id: "consumables",
    number: "06",
    title: "Medical Consumables",
    description:
      "Single-use surgical drapes, sutures, IV cannulas, syringes and wound-care products in bulk export volumes.",
    items: ["Surgical Sutures", "IV Cannulas", "Surgical Drapes", "Wound Management"],
    href: "/products/consumables",
    accent: "bg-sage",
  },
];

export function ProductCategoriesSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-parchment">
      <Container>
        {/* Section header */}
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-champagne-dark mb-5">
              Product Portfolio
            </p>
            <h2
              className="font-serif font-normal text-charcoal leading-[1.12] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2rem,4vw,3.25rem)" }}
            >
              Six categories.<br />
              <em>One trusted source.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="font-sans text-[0.9375rem] text-muted leading-relaxed">
              Every product line is CE-marked, ISO-compliant and export-ready
              with full documentation for customs clearance worldwide.
            </p>
          </div>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-border border border-border">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group bg-parchment p-8 md:p-10 flex flex-col gap-6 hover:bg-forest transition-colors duration-500 relative overflow-hidden"
            >
              {/* Number */}
              <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted group-hover:text-sage transition-colors duration-500">
                {cat.number}
              </span>

              {/* Title */}
              <div>
                <h3 className="font-sans text-[1.0625rem] font-semibold text-charcoal group-hover:text-parchment leading-snug tracking-tight transition-colors duration-500 mb-3">
                  {cat.title}
                </h3>
                <p className="font-sans text-[0.875rem] text-muted group-hover:text-parchment/60 leading-relaxed transition-colors duration-500">
                  {cat.description}
                </p>
              </div>

              {/* Product list */}
              <ul className="flex flex-col gap-1.5 mt-auto">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 bg-champagne flex-shrink-0 group-hover:bg-sage transition-colors duration-500" />
                    <span className="font-sans text-[0.8125rem] text-muted group-hover:text-parchment/70 transition-colors duration-500">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Arrow */}
              <div className="mt-4 flex items-center gap-2">
                <span className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-forest group-hover:text-champagne transition-colors duration-500">
                  View Category
                </span>
                <span className="text-forest group-hover:text-champagne transition-all duration-300 group-hover:translate-x-1 inline-block">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <LinkButton href="/products" variant="outline" size="lg">
            View Full Product Catalogue
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
