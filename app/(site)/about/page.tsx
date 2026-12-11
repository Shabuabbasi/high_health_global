import type { Metadata } from "next";
import { Container, PageHeader, Section } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { getContent } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "About Us",
    description: c["meta.about.description"],
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const c = await getContent();
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A surgical and dental instruments manufacturer and exporter"
        lead={c["about.profile"]}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">Specialisation</h2>
            <p className="mt-3 text-muted">
              Our catalogue covers two departments: surgical instruments
              (forceps, scissors, needle holders, clamps, retractors and
              diagnostic instruments) and dental instruments (extraction,
              diagnostic and periodontal).
            </p>
          </div>
          <div>
            <h2 className="text-2xl">In-house production plus verified partners</h2>
            <p className="mt-3 text-muted">{c["about.model"]}</p>
          </div>
        </div>
      </Section>
      <Section tone="grey" id="mission">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl">Mission</h2>
            <p className="mt-3 text-muted">{c["about.mission"]}</p>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl">Vision</h2>
            <p className="mt-3 text-muted">{c["about.vision"]}</p>
          </div>
        </div>
      </Section>
      <Container className="py-14">
        <h2 className="text-2xl">How we describe ourselves</h2>
        <p className="mt-3 max-w-3xl text-muted">
          We publish only what we can verify. Certifications, registrations,
          client names and performance figures appear on this site only after
          written confirmation, and partner-supported capabilities are always
          identified as such.
        </p>
      </Container>
      <CtaBand />
    </>
  );
}
