import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container, Grid, Col, Divider, Stack } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   FOOTER COMPONENT — Editorial dark variant
   ───────────────────────────────────────────────────────────── */

const footerNav = [
  {
    heading: "Products",
    links: [
      { label: "Surgical Instruments",   href: "/products/surgical" },
      { label: "Diagnostic Equipment",   href: "/products/diagnostic" },
      { label: "Hospital Furniture",     href: "/products/furniture" },
      { label: "Sterilization Systems",  href: "/products/sterilization" },
      { label: "Orthopaedic Implants",   href: "/products/orthopaedic" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",          href: "/about" },
      { label: "Our Story",         href: "/about/story" },
      { label: "Certifications",    href: "/certifications" },
      { label: "Global Markets",    href: "/markets" },
      { label: "Careers",           href: "/careers" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact",           href: "/contact" },
      { label: "Submit Inquiry",    href: "/inquiry" },
      { label: "Product Catalogue", href: "/catalogue" },
      { label: "Quality Assurance", href: "/quality" },
      { label: "Shipping & Export", href: "/shipping" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-parchment">
      {/* ── Main footer body ──────────────────────────────── */}
      <Container className="py-20 md:py-28">
        <Grid cols={12} className="gap-y-16">
          {/* Brand column */}
          <Col span={12} mdSpan={12} lgSpan={4}>
            <Stack gap="lg">
              {/* Wordmark */}
              <div>
                <p className="font-serif text-[1.6rem] font-normal tracking-[-0.02em] text-parchment leading-tight">
                  High Health Global
                </p>
                <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-sage mt-1.5">
                  Rawalpindi · Pakistan
                </p>
              </div>

              {/* Descriptor */}
              <p className="font-sans text-[0.875rem] leading-relaxed text-parchment/70 max-w-xs">
                A premier international exporter of certified medical equipment.
                Precision-engineered for healthcare systems across six continents.
              </p>

              {/* Certifications row */}
              <div className="flex flex-wrap gap-3">
                {["ISO 9001", "ISO 13485", "CE Mark", "FDA Listed"].map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center border border-white/20 px-3 py-1 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-sage"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </Stack>
          </Col>

          {/* Nav columns */}
          {footerNav.map((group) => (
            <Col key={group.heading} span={12} mdSpan={4} lgSpan={2}>
              <Stack gap="sm">
                <p className="font-sans text-[0.6375rem] font-semibold uppercase tracking-[0.16em] text-sage mb-2">
                  {group.heading}
                </p>
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-sans text-[0.875rem] text-parchment/70 hover:text-parchment transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Col>
          ))}

          {/* Contact column */}
          <Col span={12} mdSpan={4} lgSpan={2}>
            <Stack gap="sm">
              <p className="font-sans text-[0.6375rem] font-semibold uppercase tracking-[0.16em] text-sage mb-2">
                Contact
              </p>
              <address className="not-italic font-sans text-[0.875rem] text-parchment/70 leading-relaxed">
                Office 14, Plaza 2<br />
                Saddar, Rawalpindi<br />
                Punjab 46000, Pakistan
              </address>
              <a
                href="tel:+925111234567"
                className="font-sans text-[0.875rem] text-parchment/70 hover:text-champagne transition-colors"
              >
                +92 51 1234 567
              </a>
              <a
                href="mailto:export@highhealthglobal.com"
                className="font-sans text-[0.875rem] text-parchment/70 hover:text-champagne transition-colors break-all"
              >
                export@highhealthglobal.com
              </a>
            </Stack>
          </Col>
        </Grid>
      </Container>

      {/* ── Bottom bar ────────────────────────────────────── */}
      <Divider dark />
      <Container>
        <div className="py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-sans text-[0.6875rem] text-parchment/40">
            © {year} High Health Global. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-sans text-[0.6875rem] text-parchment/40 hover:text-parchment/80 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
