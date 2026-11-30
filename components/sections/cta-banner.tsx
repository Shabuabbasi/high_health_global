import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   CTA BANNER — Full-width forest strip
   ───────────────────────────────────────────────────────────── */

export function CTABanner() {
  return (
    <section className="bg-charcoal border-y border-white/5 py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-12 gap-6 items-center">
          {/* Text */}
          <div className="col-span-12 lg:col-span-8">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-sage mb-5">
              Ready to Procure?
            </p>
            <h2
              className="font-serif font-light text-parchment leading-[1.08] tracking-[-0.025em]"
              style={{ fontSize: "clamp(2rem,4vw,3.5rem)" }}
            >
              Request a catalogue, pricing sheet<br />
              <em className="text-champagne">or submit your tender requirements.</em>
            </h2>
          </div>

          {/* CTAs */}
          <div className="col-span-12 lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
            <LinkButton href="/contact" variant="champagne" size="lg" fullWidth>
              Submit an Inquiry
            </LinkButton>
            <LinkButton href="/catalogue" variant="outline" size="lg" fullWidth>
              Download Catalogue
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
