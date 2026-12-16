import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/motion/reveal";

export function CtaBand({
  title = "Need a quotation?",
  text = "Add instruments to your RFQ basket or send us your custom requirements.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy py-12 text-white">
      <Container className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <Reveal>
          <h2 className="text-2xl !text-white">{title}</h2>
          <p className="mt-2 max-w-xl text-navy-100">{text}</p>
        </Reveal>
        <Reveal variant="fadeIn" delay={0.12} className="flex flex-wrap gap-3">
          <ButtonLink href="/products" size="lg">
            Explore Catalogue
          </ButtonLink>
          <ButtonLink href="/rfq" size="lg" variant="inverse">
            Request a Quotation
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
