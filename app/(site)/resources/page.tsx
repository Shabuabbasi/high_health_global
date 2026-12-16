import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { PageHeader, Section } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { getContent, getDownloads } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
import { formatBytes } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "Resources & Downloads",
    description: c["meta.resources.description"],
    alternates: { canonical: "/resources" },
  };
}

const GROUPS = [
  { id: "company-profile", kind: "COMPANY_PROFILE", title: "Company profile" },
  { id: "catalogue", kind: "CATALOGUE", title: "Product catalogue" },
  { id: "spec-sheets", kind: "SPEC_SHEET", title: "Technical data sheets" },
  { id: "quality-documents", kind: "QUALITY_DOC", title: "Approved quality documents" },
  { id: "other", kind: "OTHER", title: "Other documents" },
] as const;

export default async function ResourcesPage() {
  const [c, downloads] = await Promise.all([getContent(), getDownloads()]);

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Downloads for buyers and procurement teams"
        lead={c["resources.intro"]}
        media={PAGE_HEADER_MEDIA.resources}
      />
      <Section>
        <div className="space-y-12">
          {GROUPS.map((g, groupIndex) => {
            const list = downloads.filter((d) => d.kind === g.kind);
            if (g.kind === "OTHER" && list.length === 0) return null;
            return (
              <Reveal
                key={g.id}
                id={g.id}
                className="scroll-mt-28"
                delay={groupIndex * 0.04}
              >
                <h2 className="text-xl">{g.title}</h2>
                {list.length ? (
                  <Stagger
                    as="ul"
                    className="mt-4 grid gap-3 sm:grid-cols-2"
                    stagger={0.06}
                  >
                    {list.map((d) => (
                      <StaggerItem as="li" key={d.id}>
                        <a
                          href={d.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group lift flex h-full items-start gap-3 rounded-lg border border-line p-4"
                        >
                          <FileText
                            className="icon-nudge mt-0.5 h-6 w-6 shrink-0 text-teal-700"
                            aria-hidden="true"
                          />
                          <span className="flex-1">
                            <span className="block font-semibold text-navy">
                              {d.title}
                            </span>
                            {d.description ? (
                              <span className="mt-0.5 block text-sm text-muted">
                                {d.description}
                              </span>
                            ) : null}
                            {d.size ? (
                              <span className="mt-1 block text-xs text-muted">
                                PDF - {formatBytes(d.size)}
                              </span>
                            ) : null}
                          </span>
                          <Download
                            className="h-4 w-4 text-navy transition-transform duration-200 ease-out-soft group-hover:translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </StaggerItem>
                    ))}
                  </Stagger>
                ) : (
                  <p className="mt-4 rounded-lg border border-dashed border-line bg-surface p-5 text-sm text-muted">
                    No documents are published here yet. Approved files will
                    appear once released by High Health Global.
                  </p>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>
      <CtaBand
        title="Can't find what you need?"
        text="Tell us which document or specification you need and we will respond by email."
      />
    </>
  );
}
