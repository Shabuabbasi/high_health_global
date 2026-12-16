import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import { RfqDrawer } from "@/components/rfq/rfq-drawer";
import { getBanners, getSettings, whatsappLink } from "@/lib/data";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [banners, settings] = await Promise.all([getBanners(), getSettings()]);
  const wa = whatsappLink(settings.whatsapp);
  const banner = banners[0];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      {banner ? (
        <div className="no-print bg-navy px-4 py-2 text-center text-sm text-white">
          {banner.text}
          {banner.linkHref && banner.linkLabel ? (
            <Link
              href={banner.linkHref}
              className="ml-2 font-semibold text-teal underline underline-offset-2"
            >
              {banner.linkLabel}
            </Link>
          ) : null}
        </div>
      ) : null}
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <RfqDrawer />
      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with High Health Global on WhatsApp"
          className="no-print pop-in fixed bottom-4 left-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-[background-color,box-shadow,translate,scale] duration-200 ease-out-soft hover:bg-navy-700 hover:shadow-xl motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      ) : null}
    </>
  );
}
