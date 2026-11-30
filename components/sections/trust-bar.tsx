import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   TRUST BAR — Certifications + Clients strip
   ───────────────────────────────────────────────────────────── */

const certifications = [
  { label: "ISO 9001:2015",  sub: "Quality Management" },
  { label: "ISO 13485:2016", sub: "Medical Devices QMS" },
  { label: "CE Mark",        sub: "European Conformity" },
  { label: "FDA Listed",     sub: "U.S. Market Ready" },
  { label: "WHO GMP",        sub: "Good Mfg. Practice" },
];

export function TrustBar() {
  return (
    <section className="bg-parchment-dark border-b border-border">
      <Container>
        <div className="py-5 flex flex-wrap items-center justify-between gap-6">
          {/* Left label */}
          <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted whitespace-nowrap">
            International Certifications
          </p>

          {/* Divider */}
          <div className="hidden md:block h-8 w-[1px] bg-border" />

          {/* Certs */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 flex-1 justify-around">
            {certifications.map((c) => (
              <div key={c.label} className="flex items-center gap-2.5 group">
                <div className="w-1.5 h-1.5 bg-champagne flex-shrink-0" />
                <div>
                  <p className="font-sans text-[0.75rem] font-semibold text-charcoal leading-none">
                    {c.label}
                  </p>
                  <p className="font-sans text-[0.6rem] text-muted mt-0.5 leading-none">
                    {c.sub}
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
