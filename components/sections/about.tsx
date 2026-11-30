import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   ABOUT SECTION — Split layout
   ───────────────────────────────────────────────────────────── */

const values = [
  {
    title: "Quality First",
    body: "Every instrument undergoes multi-stage inspection before export. Our QMS is audited annually against ISO 13485.",
  },
  {
    title: "Regulatory Compliance",
    body: "Full documentation for CE, FDA, WHO and country-specific regulatory requirements. Export-ready, always.",
  },
  {
    title: "Reliable Supply Chain",
    body: "Partnerships with 60+ certified manufacturers ensure consistent availability, even for high-volume tenders.",
  },
];

export function AboutSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-parchment border-t border-border">
      <Container>
        <div className="grid grid-cols-12 gap-6 lg:gap-16 items-center">

          {/* Left — visual block */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative">
              {/* Main image placeholder — editorial proportions */}
              <div
                className="w-full bg-forest/10 border border-border"
                style={{ aspectRatio: "4/5" }}
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex items-end p-8">
                  <div className="border border-champagne/40 p-6 bg-parchment/90 backdrop-blur-sm">
                    <p className="font-sans text-[0.6rem] uppercase tracking-[0.18em] text-champagne-dark mb-2">
                      Rawalpindi, Pakistan
                    </p>
                    <p className="font-serif text-[1.5rem] font-normal text-charcoal leading-tight">
                      Headquartered in the heart<br />of Pakistan&apos;s export corridor.
                    </p>
                  </div>
                </div>
                {/* Green cross motif */}
                <div className="absolute top-8 right-8 opacity-10">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <rect x="30" y="0" width="20" height="80" fill="#183B32"/>
                    <rect x="0" y="30" width="80" height="20" fill="#183B32"/>
                  </svg>
                </div>
              </div>

              {/* Floating experience badge */}
              <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-champagne flex flex-col items-center justify-center border-4 border-parchment shadow-lg">
                <span className="font-serif text-[2rem] font-light text-charcoal leading-none">25</span>
                <span className="font-sans text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mt-1 text-center leading-tight">
                  Years<br />Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-10 mt-8 lg:mt-0">
            <div>
              <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-champagne-dark mb-5">
                Who We Are
              </p>
              <h2
                className="font-serif font-normal text-charcoal leading-[1.12] tracking-[-0.02em] mb-6"
                style={{ fontSize: "clamp(1.875rem,3.5vw,3rem)" }}
              >
                Pakistan&apos;s most trusted<br />
                <em>medical equipment exporter.</em>
              </h2>
              <p className="font-sans text-[0.9375rem] text-muted leading-relaxed max-w-lg">
                Founded in 1999, High Health Global has grown from a local distributor
                to a multinational export house supplying hospitals, ministries of health
                and procurement agencies across Asia, Africa, Europe and the Americas.
              </p>
            </div>

            {/* Pull quote */}
            <blockquote className="border-l-[2px] border-champagne pl-6">
              <p className="font-serif italic text-[1.375rem] text-charcoal leading-snug font-light">
                &quot;We don&apos;t just ship products — we support healthcare systems
                with reliable supply, documentation and after-sales service.&quot;
              </p>
              <footer className="mt-3 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                — Chief Executive, High Health Global
              </footer>
            </blockquote>

            {/* Value pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-border pt-10">
              {values.map((v) => (
                <div key={v.title}>
                  <div className="w-6 h-[1.5px] bg-champagne mb-4" />
                  <h4 className="font-sans text-[0.875rem] font-semibold text-charcoal mb-2 tracking-tight">
                    {v.title}
                  </h4>
                  <p className="font-sans text-[0.8125rem] text-muted leading-relaxed">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <LinkButton href="/about" variant="primary" size="md">
                Learn Our Story
              </LinkButton>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
