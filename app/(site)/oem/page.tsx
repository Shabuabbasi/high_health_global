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
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { EnquiryForm } from "@/components/rfq/enquiry-form";
import { getContent } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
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
        media={PAGE_HEADER_MEDIA.oem}
      />
      <Section>
        <Stagger
          as="ul"
          className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {capabilities.map(({ id, icon: Icon, title, text }) => (
            <StaggerItem as="li" key={id} className="h-full min-w-0">
              <div
                id={id}
                className="group lift scroll-mt-28 flex h-full flex-col rounded-lg border border-line bg-white p-6"
              >
                <Icon
                  className="icon-nudge h-7 w-7 text-teal-700"
                  aria-hidden="true"
                />
                <h2 className="mt-4 text-lg">{title}</h2>
                <p className="mt-2 text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <Section>
        <Reveal>
          <h2 className="text-2xl">How an OEM project runs</h2>
        </Reveal>
        <Stagger
          as="ol"
          className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.09}
        >
          {PROCESS_STEPS.map((s, i) => (
            <StaggerItem as="li" key={s.title} className="h-full min-w-0">
              <div className="lift flex h-full flex-col rounded-lg border border-line bg-white p-4">
                <span className="sku text-xs font-bold text-teal-700">
                  Step {i + 1}
                </span>
                <h3 className="mt-1 text-base">
                  {s.title}
                  {"footnote" in s ? "*" : ""}
                </h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.12}>
          <p className="mt-5 text-sm text-muted">* {SAMPLING_FOOTNOTE}</p>
        </Reveal>
      </Section>
      <Container className="scroll-mt-20 py-14" id="enquiry">
        <Reveal className="max-w-3xl">
          <h2 className="text-2xl">Submit an OEM / custom enquiry</h2>
          <p className="mt-2 mb-8 text-muted">
            Describe what you need and attach drawings, reference images or
            STEP / DXF files.
          </p>
          <Suspense fallback={<div className="h-96" aria-busy="true" />}>
            <EnquiryForm kind="OEM" idPrefix="oem" />
          </Suspense>
        </Reveal>
      </Container>
    </>
  );
}
