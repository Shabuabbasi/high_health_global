import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/rfq/enquiry-form";
import { Container, PageHeader } from "@/components/ui/layout";
import { Reveal } from "@/components/motion/reveal";
import { getContent, getSettings, whatsappLink } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: "Contact Us",
    description: c["meta.contact.description"],
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const [c, s] = await Promise.all([getContent(), getSettings()]);
  const wa = whatsappLink(s.whatsapp, "Hello High Health Global, I have an enquiry.");
  const showAddress = s.addressPublished && s.address;
  const hasDirect = s.salesEmail || s.phone || wa || showAddress;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact High Health Global"
        lead={c["contact.intro"]}
        media={PAGE_HEADER_MEDIA.contact}
      />
      <Container className="py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <Reveal>
            <Suspense fallback={<div className="h-96" aria-busy="true" />}>
              <EnquiryForm kind="CONTACT" idPrefix="contact" />
            </Suspense>
          </Reveal>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal variant="slideInRight" delay={0.08}>
              <div className="rounded-lg border border-line p-5">
                <h2 className="text-base">Direct contact</h2>
                {hasDirect ? (
                  <ul className="mt-4 space-y-3 text-sm">
                    {s.salesEmail ? (
                      <li className="flex gap-3">
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <a href={`mailto:${s.salesEmail}`} className="font-semibold text-navy hover:underline">
                          {s.salesEmail}
                        </a>
                      </li>
                    ) : null}
                    {s.phone ? (
                      <li className="flex gap-3">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-navy hover:underline">
                          {s.phone}
                        </a>
                      </li>
                    ) : null}
                    {wa ? (
                      <li className="flex gap-3">
                        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:underline">
                          Chat on WhatsApp
                        </a>
                      </li>
                    ) : null}
                    {showAddress ? (
                      <li className="flex gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                        <span className="whitespace-pre-line text-muted">{s.address}</span>
                      </li>
                    ) : null}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-muted">
                    Direct contact details are published here once approved.
                    Please use the form.
                  </p>
                )}
              </div>
            </Reveal>
            {showAddress && s.mapEmbedUrl.startsWith("https://www.google.com/maps/embed") ? (
              <Reveal variant="fadeIn" delay={0.16}>
                <iframe
                  title="Map showing the office location"
                  src={s.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full rounded-lg border border-line"
                />
              </Reveal>
            ) : null}
          </aside>
        </div>
      </Container>
    </>
  );
}
