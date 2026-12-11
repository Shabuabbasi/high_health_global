import type { Metadata } from "next";
import { Section, PageHeader } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { getContent, getDownloads, getSettings } from "@/lib/data";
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
      />
      <Section>
        <ol className="space-y-4">
          {QA_STEPS.map((s, i) => (
            <li
              key={s.title}
              className="grid gap-4 rounded-lg border border-line p-5 sm:grid-cols-[3rem_1fr] sm:p-6"
            >
              <span className="sku inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy text-lg font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h2 className="text-lg">{s.title}</h2>
                <p className="mt-1 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="grey" id="documents" className="scroll-mt-20">
        <h2 className="text-2xl">Quality documents</h2>
        <p className="mt-3 max-w-3xl text-muted">{c["quality.documents"]}</p>
        {settings.certificationsPublished && settings.certificationsNote ? (
          <div className="mt-5 max-w-3xl rounded-lg border border-line bg-white p-5 whitespace-pre-line text-ink">
            {settings.certificationsNote}
          </div>
        ) : null}
        {docs.length ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {docs.map((d) => (
              <li key={d.id}>
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-md border border-line bg-white p-4 font-semibold text-navy hover:border-navy/40"
                >
                  <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  {d.title}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 rounded-md border border-dashed border-line bg-white p-5 text-sm text-muted">
            No quality documents are published yet. Approved documents will be
            listed here.
          </p>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
