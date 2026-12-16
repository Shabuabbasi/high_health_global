import type { Metadata } from "next";
import { Factory, ShieldCheck, Workflow } from "lucide-react";
import { Section, PageHeader } from "@/components/ui/layout";
import { CtaBand } from "@/components/cta-band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { getContent } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "Manufacturing",
    description: c["meta.manufacturing.description"],
    alternates: { canonical: "/manufacturing" },
  };
}

export default async function ManufacturingPage() {
  const c = await getContent();
  const blocks = [
    {
      id: "in-house",
      icon: Factory,
      title: "In-house production",
      text: c["manufacturing.inhouse"],
    },
    {
      id: "partners",
      icon: Workflow,
      title: "Partner-supported manufacturing",
      text: c["manufacturing.partners"],
    },
    {
      id: "oversight",
      icon: ShieldCheck,
      title: "Oversight responsibilities",
      text: c["manufacturing.oversight"],
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Manufacturing"
        title="Who makes what, and who is responsible"
        lead={c["manufacturing.intro"]}
        media={PAGE_HEADER_MEDIA.manufacturing}
      />
      <Section>
        <Stagger
          className="grid auto-rows-fr gap-5 lg:grid-cols-3"
          stagger={0.1}
        >
          {blocks.map(({ id, icon: Icon, title, text }) => (
            <StaggerItem key={id} className="h-full min-w-0">
              <article
                id={id}
                className="group lift scroll-mt-28 flex h-full flex-col rounded-lg border border-line bg-white p-6"
              >
                <Icon
                  className="icon-nudge h-7 w-7 text-teal-700"
                  aria-hidden="true"
                />
                <h2 className="mt-4 text-xl">{title}</h2>
                <p className="mt-3 text-muted">{text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <Section tone="grey">
        <Reveal>
          <h2 className="text-2xl">Transparency commitment</h2>
          <p className="mt-3 max-w-3xl text-muted">
            Where a capability, machine or process is partner-supported, this
            website identifies it as such. Machinery lists, facility imagery and
            capacity figures are added only once High Health Global management
            has verified them. Any imagery shown on this site is illustrative
            unless captioned otherwise.
          </p>
        </Reveal>
      </Section>
      <CtaBand />
    </>
  );
}
