import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/layout";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { getSettings, whatsappLink } from "@/lib/data";
import { SITE } from "@/lib/site";

const cols = [
  {
    title: "Products",
    links: [
      { label: "Surgical Instruments", href: "/products/surgical" },
      { label: "Dental Instruments", href: "/products/dental" },
      { label: "Full Catalogue", href: "/products" },
      { label: "RFQ Basket", href: "/rfq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Quality", href: "/quality" },
      { label: "OEM & Private Label", href: "/oem" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export async function SiteFooter() {
  const s = await getSettings();
  const wa = whatsappLink(s.whatsapp);

  return (
    <footer className="no-print bg-navy text-navy-100">
      <Container className="py-14">
        <Stagger className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <StaggerItem>
            <Logo inverse />
            <p className="mt-4 max-w-sm text-sm text-navy-100">
              {SITE.descriptor}. {SITE.tagline}
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {s.salesEmail ? (
                <li>
                  <a
                    href={`mailto:${s.salesEmail}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                    {s.salesEmail}
                  </a>
                </li>
              ) : null}
              {s.phone ? (
                <li>
                  <a
                    href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                    {s.phone}
                  </a>
                </li>
              ) : null}
              {wa ? (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-teal"
                      aria-hidden="true"
                    />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {s.addressPublished && s.address ? (
                <li className="max-w-xs whitespace-pre-line">{s.address}</li>
              ) : null}
            </ul>
          </StaggerItem>
          {cols.map((c) => (
            <StaggerItem key={c.title}>
            <nav aria-label={c.title}>
              <h2 className="text-sm font-semibold tracking-wide text-white">
                {c.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-slide pb-0.5 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-navy-100 sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Quotation-led B2B supply. No online checkout or retail pricing.
          </p>
        </div>
      </Container>
    </footer>
  );
}
