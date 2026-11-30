import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   PROCESS SECTION — How we work
   ───────────────────────────────────────────────────────────── */

const steps = [
  {
    step: "01",
    title: "Inquiry & Specification",
    body: "Submit your product specifications, quantities and regulatory requirements. Our team responds within 24 hours with availability and pricing.",
  },
  {
    step: "02",
    title: "Quotation & Sampling",
    body: "We provide a detailed commercial quotation with product datasheets, certifications and — where needed — physical samples for approval.",
  },
  {
    step: "03",
    title: "Order Confirmation",
    body: "Upon PO or LC confirmation, production or stock allocation begins. We handle all pre-shipment inspections and quality documentation.",
  },
  {
    step: "04",
    title: "Export & Logistics",
    body: "Full export documentation — packing lists, certificates of origin, health certificates — prepared and coordinated with your freight forwarder.",
  },
  {
    step: "05",
    title: "Delivery & After-Sales",
    body: "Real-time shipment tracking, customs support and post-delivery technical assistance. Your procurement cycle, end to end.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-parchment-dark border-t border-border">
      <Container>
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-champagne-dark mb-5">
            How We Work
          </p>
          <h2
            className="font-serif font-normal text-charcoal leading-[1.12] tracking-[-0.02em]"
            style={{ fontSize: "clamp(2rem,4vw,3.25rem)" }}
          >
            From inquiry to delivery —<br />
            <em>a seamless export experience.</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical rule */}
          <div className="absolute left-[2.5rem] top-0 bottom-0 w-[1px] bg-border hidden md:block" />

          <div className="flex flex-col gap-0">
            {steps.map((s, i) => (
              <div
                key={s.step}
                className="grid grid-cols-12 gap-6 group border-b border-border last:border-b-0 py-10 md:py-12 hover:bg-parchment transition-colors duration-300"
              >
                {/* Step number */}
                <div className="col-span-12 md:col-span-1 flex items-start">
                  <div className="relative z-10 w-10 h-10 bg-parchment-dark border border-border flex items-center justify-center group-hover:bg-forest group-hover:border-forest transition-colors duration-300">
                    <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-muted group-hover:text-parchment transition-colors">
                      {s.step}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="col-span-12 md:col-span-5 lg:col-span-4 md:pl-4">
                  <h3 className="font-sans text-[1rem] font-semibold text-charcoal leading-snug tracking-tight">
                    {s.title}
                  </h3>
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-7">
                  <p className="font-sans text-[0.9375rem] text-muted leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
