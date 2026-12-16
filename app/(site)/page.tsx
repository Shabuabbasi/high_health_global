import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  ClipboardCheck,
  Factory,
  Handshake,
  Layers,
  PackageCheck,
  Ruler,
  ScanSearch,
  Stamp,
  Tag,
  Workflow,
} from "lucide-react";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { SyntraHero } from "@/components/ui/syntra-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { DrawLine } from "@/components/motion/draw-line";
import {
  MediaCard,
  MediaSplit,
  SectionMedia,
} from "@/components/media/section-media";
import { ProductCard } from "@/components/catalogue/product-card";
import { JsonLd } from "@/components/json-ld";
import {
  getContent,
  getDepartments,
  getFeaturedProducts,
  getSettings,
} from "@/lib/data";
import { DEPT_MEDIA, MARKETING } from "@/lib/marketing-images";
import {
  BUYER_CTA,
  PROCESS_STEPS,
  QA_STEPS,
  SAMPLING_FOOTNOTE,
  SITE,
} from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: { absolute: c["meta.home.title"] },
    description: c["meta.home.description"],
    alternates: { canonical: "/" },
  };
}

const pathways = [
  {
    type: "IMPORTER",
    who: "Importers",
    need: "Product range, specifications and export documentation",
  },
  {
    type: "DISTRIBUTOR",
    who: "Distributors",
    need: "Repeat supply, catalogue breadth, private label and packaging",
  },
  {
    type: "OEM_BRAND",
    who: "Medical brands / OEM",
    need: "Custom specifications, laser marking and custom packaging",
  },
  {
    type: "HOSPITAL_CLINIC",
    who: "Hospitals & clinics",
    need: "Instrument details, procedural sets and order quantities",
  },
] as const;

const oemItems = [
  { icon: Stamp, title: "Laser marking", text: "Your logo and part references marked on instruments." },
  { icon: Layers, title: "Custom finishes", text: "Finish options agreed against samples before production." },
  { icon: Boxes, title: "Bespoke instrument sets", text: "Procedural sets assembled to your instrument list." },
  { icon: PackageCheck, title: "Export packaging", text: "Private-label packaging and labelling for shipment." },
] as const;

const whyItems = [
  { icon: Tag, title: "Article-code traceability", text: "Each instrument carries a unique article code that stays the same from catalogue to quotation to order documents." },
  { icon: Ruler, title: "Flexible order quantities", text: "Minimum order quantities are agreed per enquiry rather than fixed across the catalogue." },
  { icon: Handshake, title: "Responsive export coordination", text: "One team coordinates quotation, sampling, inspection and dispatch documentation." },
] as const;

export default async function HomePage() {
  const [c, departments, featured, settings] = await Promise.all([
    getContent(),
    getDepartments(),
    getFeaturedProducts(8),
    getSettings(),
  ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE.name,
          url: SITE.url,
          description: SITE.descriptor,
          ...(settings.salesEmail ? { email: settings.salesEmail } : {}),
          ...(settings.phone ? { telephone: settings.phone } : {}),
          ...(settings.addressPublished && settings.address
            ? { address: settings.address }
            : {}),
        }}
      />

      {/* 01 Hero — interactive exploded-core visual (Syntra / 21st.dev adapted) */}
      <SyntraHero />

      {/* 02 Company overview */}
      <Section>
        <MediaSplit
          align="start"
          media={
            <SectionMedia
              {...MARKETING.arranged}
              aspect="photo"
              position="center"
              fillHeight
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          }
        >
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Company overview"
              title="An export-focused manufacturer with a hybrid production model"
              lead={c["home.overview.body"]}
            />
            <Stagger
              as="ul"
              className="grid gap-3 sm:grid-cols-2"
              stagger={0.09}
            >
              {pathways.map((p) => (
                <StaggerItem as="li" key={p.type}>
                  <Link
                    href={`/rfq?type=${p.type}`}
                    className="group lift flex h-full min-w-0 flex-col rounded-lg border border-line p-4 hover:bg-surface"
                  >
                    <span className="font-semibold text-navy">{p.who}</span>
                    <span className="mt-1 text-sm text-muted">{p.need}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-teal-700">
                      {BUYER_CTA[p.type].cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </MediaSplit>
      </Section>

      {/* 03 Product departments */}
      <Section tone="grey">
        <SectionHeading
          align="center"
          eyebrow="Product departments"
          title="Two departments, one organised catalogue"
        />
        <Stagger
          className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2"
          stagger={0.12}
        >
          {departments.map((d) => {
            const media = DEPT_MEDIA[d.slug] ?? MARKETING.surgical;
            return (
              <StaggerItem key={d.id} className="h-full min-w-0">
                <MediaCard
                  href={`/products/${d.slug}`}
                  src={media.src}
                  alt={media.alt}
                  position="center"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl">{d.name}</h3>
                    <span className="sku shrink-0 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700">
                      <CountUp value={d._count.products} /> products
                    </span>
                  </div>
                  <p className="mt-3 text-muted">{d.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.categories.map((cat) => (
                      <li
                        key={cat.id}
                        className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-navy"
                      >
                        {cat.name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy transition-colors group-hover:text-teal-700">
                    Browse {d.name.toLowerCase()}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </MediaCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      {/* 04 Featured products */}
      <Section>
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured instruments"
            title="From the launch catalogue"
            lead="Add instruments to your RFQ basket and request a single consolidated quotation."
          />
          <Reveal variant="fadeIn" delay={0.15} className="sm:shrink-0">
            <ButtonLink href="/products" variant="outline">
              View full catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>
        <Stagger
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.07}
        >
          {featured.map((p, i) => (
            <StaggerItem key={p.id} className="h-full">
              <ProductCard product={p} priority={i < 4} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* 05 Manufacturing model */}
      <Section tone="grey">
        <SectionHeading
          align="center"
          eyebrow="Manufacturing model"
          title="In-house production and verified partner manufacturing"
          lead="We keep the two clearly separate, so you know who performs each stage."
        />
        <Stagger
          className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-2"
          stagger={0.12}
        >
          <StaggerItem className="h-full min-w-0">
            <div className="group lift h-full rounded-lg border border-line bg-white p-6 sm:p-8">
              <Factory
                className="icon-nudge h-7 w-7 text-teal-700"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-xl">In-house</h3>
              <p className="mt-3 text-muted">{c["manufacturing.inhouse"]}</p>
            </div>
          </StaggerItem>
          <StaggerItem className="h-full min-w-0">
            <div className="group lift h-full rounded-lg border border-line bg-white p-6 sm:p-8">
              <Workflow
                className="icon-nudge h-7 w-7 text-teal-700"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-xl">Verified partners</h3>
              <p className="mt-3 text-muted">{c["manufacturing.partners"]}</p>
            </div>
          </StaggerItem>
        </Stagger>
        <Reveal delay={0.1} className="mt-6 flex justify-center">
          <Link
            href="/manufacturing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal-700"
          >
            Read the manufacturing overview
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* 06 Quality assurance */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Quality assurance"
          title="Inspection from material to shipment"
          lead="Five defined checkpoints between raw material and dispatch."
        />
        <Stagger
          as="ol"
          className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-5"
          stagger={0.09}
        >
          {QA_STEPS.map((s, i) => (
            <StaggerItem as="li" key={s.title} className="h-full min-w-0">
              <div className="lift h-full rounded-lg border border-line bg-white p-5">
                <span className="sku inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.1} className="mt-6 flex justify-center">
          <Link
            href="/quality"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal-700"
          >
            See the QA process
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* 07 OEM & private label */}
      <Section tone="grey">
        <SectionHeading
          align="center"
          eyebrow="OEM & private label"
          title="Your specification, your label"
          lead={c["oem.intro"]}
        />
        <Reveal
          variant="fadeIn"
          delay={0.15}
          className="mt-6 flex justify-center"
        >
          <ButtonLink href="/oem" variant="outline">
            OEM &amp; private label details
          </ButtonLink>
        </Reveal>
        <Stagger
          as="ul"
          className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.08}
        >
          {oemItems.map(({ icon: Icon, title, text }) => (
            <StaggerItem as="li" key={title} className="h-full min-w-0">
              <div className="group lift flex h-full flex-col rounded-lg border border-line bg-white p-5">
                <Icon
                  className="icon-nudge h-6 w-6 text-teal-700"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-base">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* 08 Why High Health Global */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Why High Health Global"
          title="What you can verify with us"
        />
        <Stagger
          as="ul"
          className="mt-8 grid gap-5 md:grid-cols-3"
          stagger={0.1}
        >
          {whyItems.map(({ icon: Icon, title, text }) => (
            <StaggerItem as="li" key={title}>
              <div className="border-t-2 border-teal pt-5">
                <Icon
                  className="icon-nudge h-6 w-6 text-navy"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* 09 Order & export workflow */}
      <Section tone="grey">
        <SectionHeading
          align="center"
          eyebrow="Order & export workflow"
          title="From enquiry to dispatch"
        />
        <Stagger
          as="ol"
          className="mt-10 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {PROCESS_STEPS.map((s, i) => (
            <StaggerItem as="li" key={s.title} className="relative min-w-0">
              <div className="flex items-center gap-3">
                <span className="sku inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-teal bg-white text-sm font-bold text-navy">
                  {i + 1}
                </span>
                {i < PROCESS_STEPS.length - 1 ? (
                  <DrawLine className="hidden h-px flex-1 bg-line lg:block" />
                ) : (
                  <span className="hidden h-px flex-1 lg:block" />
                )}
              </div>
              <h3 className="mt-3 text-base">
                {s.title}
                {"footnote" in s ? <span aria-hidden="true">*</span> : null}
              </h3>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-sm text-muted">
            * {SAMPLING_FOOTNOTE}
          </p>
        </Reveal>
      </Section>

      {/* 10 Final quotation CTA */}
      <section className="bg-navy py-14 text-white sm:py-20">
        <Container className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <Reveal className="max-w-2xl">
            <h2 className="text-2xl !text-white sm:text-3xl">
              Ready to request a quotation?
            </h2>
            <p className="mt-3 text-navy-100">
              Submit your product list through the RFQ basket, or send custom
              drawings and specifications for an OEM enquiry.
            </p>
          </Reveal>
          <Reveal
            variant="fadeIn"
            delay={0.12}
            className="flex flex-wrap gap-3"
          >
            <ButtonLink href="/rfq" size="lg">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              Submit an RFQ
            </ButtonLink>
            <ButtonLink href="/oem#enquiry" size="lg" variant="inverse">
              <ScanSearch className="h-5 w-5" aria-hidden="true" />
              Upload custom specifications
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
