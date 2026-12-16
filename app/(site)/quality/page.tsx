import type { Metadata } from "next";
import { Section, PageHeader } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { getContent, getDownloads, getSettings } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
import { QA_STEPS } from "@/lib/site";
import { FileText } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "Quality Assurance",
    description: c["meta.quality.description"],
    alternates: { canonical: "/quality" },
  };
}

export default async function QualityPage() {
  const [c, settings, downloads] = await Promise.all([
    getContent(),
    getSettings(),
    getDownloads(),
  ]);
  const docs = downloads.filter((d) => d.kind === "QUALITY_DOC");

  return (
    <>
      <PageHeader
        eyebrow="Quality assurance"
        title="QA process"
        lead={c["quality.intro"]}
        media={PAGE_HEADER_MEDIA.quality}
      />
      <Section>
        <Stagger as="ol" className="space-y-4" stagger={0.08}>
          {QA_STEPS.map((s, i) => (
            <StaggerItem as="li" key={s.title}>
              <div className="lift grid gap-4 rounded-lg border border-line bg-white p-5 sm:grid-cols-[3rem_1fr] sm:items-start sm:p-6">
                <span className="sku inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy text-lg font-bold text-white">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg">{s.title}</h2>
                  <p className="mt-1 text-muted">{s.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <Section tone="grey" id="documents" className="scroll-mt-20">
        <Reveal>
          <h2 className="text-2xl">Quality documents</h2>
          <p className="mt-3 max-w-3xl text-muted">{c["quality.documents"]}</p>
        </Reveal>
        {settings.certificationsPublished && settings.certificationsNote ? (
          <Reveal delay={0.08}>
            <div className="mt-5 max-w-3xl rounded-lg border border-line bg-white p-5 whitespace-pre-line text-ink">
              {settings.certificationsNote}
            </div>
          </Reveal>
        ) : null}
        {docs.length ? (
          <Stagger
            as="ul"
            className="mt-6 grid gap-3 sm:grid-cols-2"
            stagger={0.07}
          >
            {docs.map((d) => (
              <StaggerItem as="li" key={d.id} className="min-w-0">
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lift flex h-full items-center gap-3 rounded-md border border-line bg-white p-4 font-semibold text-navy"
                >
                  <FileText
                    className="icon-nudge h-5 w-5 shrink-0 text-teal-700"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{d.title}</span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal delay={0.1}>
            <p className="mt-5 rounded-md border border-dashed border-line bg-white p-5 text-sm text-muted">
              No quality documents are published yet. Approved documents will be
              listed here.
            </p>
          </Reveal>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
