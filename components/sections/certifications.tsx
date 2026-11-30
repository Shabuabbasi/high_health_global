import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   CERTIFICATIONS SECTION — Parchment background, editorial grid
   ───────────────────────────────────────────────────────────── */

const certs = [
  {
    code: "ISO 13485",
    title: "Medical Devices Quality Management System",
    body: "Our entire operations — from procurement through export — are governed by an ISO 13485:2016-certified QMS, covering all device categories.",
    year: "Certified 2008 · Renewed 2024",
  },
  {
    code: "ISO 9001",
    title: "General Quality Management System",
    body: "ISO 9001:2015 certification underpins our continuous improvement framework, supplier audits and customer satisfaction processes.",
    year: "Certified 2001 · Renewed 2024",
  },
  {
    code: "CE Mark",
    title: "European Conformity Declaration",
    body: "Selected product lines carry CE marking, enabling direct export to EU member states without additional national approval.",
    year: "Active across 120+ SKUs",
  },
  {
    code: "FDA",
    title: "U.S. Food & Drug Administration",
    body: "Our facility and selected product lines are listed with the FDA, enabling compliant export into the United States market.",
    year: "FDA Establishment #3014735",
  },
  {
    code: "WHO GMP",
    title: "Good Manufacturing Practice",
    body: "WHO GMP compliance enables participation in international health procurement programmes and NGO supply tenders.",
    year: "Pre-qualified categories",
  },
  {
    code: "DRAP",
    title: "Drug Regulatory Authority of Pakistan",
    body: "Full DRAP registration for all device categories exported from Pakistan, ensuring legal export compliance.",
    year: "DRAP Class II & III Devices",
  },
];

export function CertificationsSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-parchment border-t border-border">
      <Container>
        {/* Header row */}
        <div className="grid grid-cols-12 gap-6 mb-16 md:mb-20">
          <div className="col-span-12 md:col-span-6">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-champagne-dark mb-5">
              Certifications & Compliance
            </p>
            <h2
              className="font-serif font-normal text-charcoal leading-[1.12] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2rem,4vw,3.25rem)" }}
            >
              Every market.<br />
              <em>Every requirement. Met.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex items-end">
            <p className="font-sans text-[0.9375rem] text-muted leading-relaxed">
              Our compliance portfolio covers the regulatory requirements of
              90% of global healthcare markets — so your procurement team
              never faces documentation delays.
            </p>
          </div>
        </div>

        {/* Cert grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((c) => (
            <div
              key={c.code}
              className="group border border-border p-8 hover:border-forest hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-champagne/5 group-hover:bg-forest/5 transition-colors duration-300" />

              <div className="mb-6 inline-flex items-center justify-center border border-champagne/50 px-3 py-1.5">
                <span className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-champagne-dark">
                  {c.code}
                </span>
              </div>

              <h3 className="font-sans text-[0.9375rem] font-semibold text-charcoal leading-snug mb-3 tracking-tight">
                {c.title}
              </h3>
              <p className="font-sans text-[0.875rem] text-muted leading-relaxed mb-5">
                {c.body}
              </p>
              <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-sage">
                {c.year}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
