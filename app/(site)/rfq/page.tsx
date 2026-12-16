import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/rfq/enquiry-form";
import { Container, PageHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/motion/reveal";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
export const metadata: Metadata = {
  title: "Request a Quotation (RFQ)",
  description:
    "Review your RFQ basket, set quantities and notes, attach drawings or tender lists, and submit one consolidated request for quotation to High Health Global.",
  alternates: { canonical: "/rfq" },
  robots: { index: false, follow: true },
};

const steps = [
  "Browse the catalogue",
  "Add multiple items",
  "Set quantities and notes",
  "Review your basket",
  "Submit buyer details",
  "Receive email confirmation",
];

export default function RfqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Request for quotation"
        title="Submit your RFQ"
        lead="One request for all the instruments you need. We confirm pricing, minimum order quantities and lead times in a written quotation."
        media={PAGE_HEADER_MEDIA.rfq}
      >
        <ol className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span className="sku inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </PageHeader>
      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <Reveal>
            <Suspense fallback={<div className="h-96" aria-busy="true" />}>
              <EnquiryForm kind="RFQ" idPrefix="rfq" />
            </Suspense>
          </Reveal>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal variant="slideInRight" delay={0.08}>
              <div className="rounded-lg border border-line bg-surface p-5 text-sm">
                <h2 className="text-base">What happens next</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  <li>You receive an automatic acknowledgement by email.</li>
                  <li>Our sales team reviews your list and requirements.</li>
                  <li>A written quotation follows. No payment is taken online.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal variant="slideInRight" delay={0.16}>
              <div className="rounded-lg border border-line p-5 text-sm">
                <h2 className="text-base">Need custom instruments?</h2>
                <p className="mt-2 text-muted">
                  For drawings, samples or private-label work, use the OEM
                  enquiry.
                </p>
                <a
                  href="/oem#enquiry"
                  className="mt-2 inline-block font-semibold text-teal-700 hover:underline"
                >
                  OEM enquiry
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </Container>
    </>
  );
}
