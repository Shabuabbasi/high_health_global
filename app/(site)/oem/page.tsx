import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Boxes,
  FileCog,
  FlaskConical,
  PackageCheck,
  Stamp,
} from "lucide-react";
import { Container, PageHeader, Section } from "@/components/ui/layout";
import { EnquiryForm } from "@/components/rfq/enquiry-form";
import { getContent } from "@/lib/data";
import { PROCESS_STEPS, SAMPLING_FOOTNOTE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "OEM & Private Label Surgical Instruments",
    description: c["meta.oem.description"],
    alternates: { canonical: "/oem" },
  };
}

const capabilities = [
  {
    id: "custom-development",
    icon: FileCog,
    title: "Custom instrument development",
    text: "Instruments developed from your drawings or reference samples, with specifications agreed in writing before production.",
  },
  {
    id: "private-label",
    icon: Stamp,
    title: "Laser logo marking",
    text: "Your logo and references laser-marked on instruments under your private label.",
  },
  {
    id: "packaging",
    icon: PackageCheck,
    title: "Bespoke packaging and labelling",
    text: "Custom export packaging and labelling for your brand and market.",
  },
  {
    id: "sets",
    icon: Boxes,
    title: "Custom procedural sets",
    text: "Instrument sets assembled to your list and presented in your preferred format.",
  },
  {
    id: "sampling",
    icon: FlaskConical,
    title: "Pre-production sampling",
    text: SAMPLING_FOOTNOTE,
  },
];

export default async function OemPage() {
  const c = await getContent();
  return (
    <>
      <PageHeader
        eyebrow="OEM & private label"
        title="Develop to your specification or sell under your label"
        lead={c["oem.intro"]}
      />
      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ id, icon: Icon, title, text }) => (
            <li
              key={id}
              id={id}
              className="scroll-mt-28 rounded-lg border border-line p-6"
            >
              <Icon className="h-7 w-7 text-teal-700" aria-hidden="true" />
              <h2 className="mt-4 text-lg">{title}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="grey">
        <h2 className="text-2xl">How an OEM project runs</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.title} className="rounded-lg border border-line bg-white p-4">
              <span className="sku text-xs font-bold text-teal-700">
                Step {i + 1}
              </span>
              <h3 className="mt-1 text-base">
                {s.title}
                {"footnote" in s ? "*" : ""}
              </h3>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-muted">* {SAMPLING_FOOTNOTE}</p>
      </Section>
      <Container className="scroll-mt-20 py-14" id="enquiry">
        <div className="max-w-3xl">
          <h2 className="text-2xl">Submit an OEM / custom enquiry</h2>
          <p className="mt-2 mb-8 text-muted">
            Describe what you need and attach drawings, reference images or
            STEP / DXF files.
          </p>
          <Suspense fallback={<div className="h-96" aria-busy="true" />}>
            <EnquiryForm kind="OEM" idPrefix="oem" />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
