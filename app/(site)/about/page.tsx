import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { MediaSplit, SectionMedia, SplitMedia } from "@/components/media/section-media";
import { getContent } from "@/lib/data";
import { MARKETING, PAGE_HEADER_MEDIA } from "@/lib/marketing-images";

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
        media={PAGE_HEADER_MEDIA.about}
      />
      <Section>
        <SplitMedia
          {...MARKETING.arranged}
          priority
          aspect="photo"
          align="center"
        >
          <Reveal>
            <h2 className="text-2xl">Specialisation</h2>
            <p className="mt-3 text-muted">
              Our catalogue covers two departments: surgical instruments
              (forceps, scissors, needle holders, clamps, retractors and
              diagnostic instruments) and dental instruments (extraction,
              diagnostic and periodontal).
            </p>
          </Reveal>
          <Reveal delay={0.08} className="mt-8">
            <h2 className="text-2xl">In-house production plus verified partners</h2>
            <p className="mt-3 text-muted">{c["about.model"]}</p>
          </Reveal>
        </SplitMedia>
      </Section>
      <Section tone="grey" id="mission">
        <Stagger
          className="grid auto-rows-fr gap-5 md:grid-cols-2"
          stagger={0.12}
        >
          <StaggerItem className="h-full min-w-0">
            <div className="lift h-full rounded-lg border border-line bg-white p-6 sm:p-8">
              <h2 className="text-2xl">Mission</h2>
              <p className="mt-3 text-muted">{c["about.mission"]}</p>
            </div>
          </StaggerItem>
          <StaggerItem className="h-full min-w-0">
            <div className="lift h-full rounded-lg border border-line bg-white p-6 sm:p-8">
              <h2 className="text-2xl">Vision</h2>
              <p className="mt-3 text-muted">{c["about.vision"]}</p>
            </div>
          </StaggerItem>
        </Stagger>
      </Section>
      <Section>
        <MediaSplit
          align="center"
          media={
            <SectionMedia
              {...MARKETING.dentalDetail}
              aspect="photo"
              position="center"
            />
          }
        >
          <Reveal>
            <h2 className="text-2xl">How we describe ourselves</h2>
            <p className="mt-3 max-w-3xl text-muted">
              We publish only what we can verify. Certifications, registrations,
              client names and performance figures appear on this site only after
              written confirmation, and partner-supported capabilities are always
              identified as such.
            </p>
          </Reveal>
        </MediaSplit>
      </Section>
      <CtaBand />
    </>
  );
}
