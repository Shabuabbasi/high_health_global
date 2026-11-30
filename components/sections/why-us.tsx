import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   WHY CHOOSE US SECTION — Key differentiators
   ───────────────────────────────────────────────────────────── */

const reasons = [
  {
    num: "01",
    title: "Single-Source Procurement",
    body: "Source surgical instruments, diagnostic equipment, hospital furniture and consumables from one verified export house — simplifying your procurement cycle.",
  },
  {
    num: "02",
    title: "Full Regulatory Documentation",
    body: "Every shipment comes with complete regulatory paperwork: certificates of origin, ISO certificates, CE declarations, packing lists and health certificates.",
  },
  {
    num: "03",
    title: "Competitive Pricing",
    body: "Direct relationships with 60+ manufacturers mean we eliminate middlemen. You receive manufacturer-level pricing with export-house reliability.",
  },
  {
    num: "04",
    title: "Pre-Shipment Inspection",
    body: "All orders undergo QC inspection before dispatch. Third-party inspection reports available on request for government and tender procurement.",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-parchment border-t border-border">
      <Container>
        <div className="grid grid-cols-12 gap-6 lg:gap-16 items-start">

          {/* Left — sticky heading */}
          <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-champagne-dark mb-5">
              Why High Health Global
            </p>
            <h2
              className="font-serif font-normal text-charcoal leading-[1.12] tracking-[-0.02em] mb-8"
              style={{ fontSize: "clamp(1.875rem,3.5vw,3rem)" }}
            >
              The difference is<br />
              <em>in the detail.</em>
            </h2>
            <p className="font-sans text-[0.9375rem] text-muted leading-relaxed mb-8">
              Thousands of hospitals and procurement agencies worldwide choose us
              because we treat documentation, compliance and reliability as
              non-negotiable standards — not optional extras.
            </p>
            <LinkButton href="/about" variant="outline" size="md">
              About Our Company
            </LinkButton>
          </div>

          {/* Right — reason list */}
          <div className="col-span-12 lg:col-span-8">
            <div className="flex flex-col">
              {reasons.map((r, i) => (
                <div
                  key={r.num}
                  className="group grid grid-cols-12 gap-4 border-t border-border py-10 hover:bg-parchment-dark transition-colors duration-200 px-4 -mx-4"
                >
                  <div className="col-span-1 md:col-span-1">
                    <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-muted group-hover:text-champagne-dark transition-colors">
                      {r.num}
                    </span>
                  </div>
                  <div className="col-span-11 md:col-span-11 flex flex-col md:flex-row md:items-start gap-4">
                    <h3 className="font-sans text-[1rem] font-semibold text-charcoal leading-snug tracking-tight md:w-52 flex-shrink-0">
                      {r.title}
                    </h3>
                    <p className="font-sans text-[0.9375rem] text-muted leading-relaxed">
                      {r.body}
                    </p>
                  </div>
                </div>
              ))}
              {/* Final border */}
              <div className="border-t border-border" />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
