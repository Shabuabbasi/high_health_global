import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, FileText, MessageSquare, Printer } from "lucide-react";
import { Container, Badge } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { ProductGallery } from "@/components/catalogue/product-gallery";
import { SpecTable } from "@/components/catalogue/spec-table";
import { artKindFor } from "@/components/catalogue/instrument-art";
import { ProductCard } from "@/components/catalogue/product-card";
import { ProductRfqPanel } from "@/components/rfq/add-to-rfq";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { getCatalogueImage } from "@/lib/product-images";
import {
  getCatalogue,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data";
import { SITE } from "@/lib/site";
import { formatBytes } from "@/lib/utils";

type Props = { params: Promise<{ department: string; slug: string }> };

export async function generateStaticParams() {
  const all = await getCatalogue();
  return all.map((p) => ({ department: p.department.slug, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { department, slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p || p.department.slug !== department) return {};
  const path = `/products/${p.department.slug}/${p.slug}`;
  return {
    title: p.metaTitle || `${p.title} (${p.sku})`,
    description:
      p.metaDescription ||
      `${p.title}, article code ${p.sku}. Request a bulk quotation or OEM enquiry from High Health Global.`,
    alternates: { canonical: path },
    openGraph: {
      title: p.metaTitle || `${p.title} (${p.sku})`,
      url: path,
      images: p.images[0] ? [{ url: p.images[0].url }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { department, slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p || p.department.slug !== department) notFound();

  const related = await getRelatedProducts(
    p.department.slug,
    p.category?.slug ?? null,
    p.id,
  );
  const base = `/products/${p.department.slug}/${p.slug}`;
  const ref = {
    sku: p.sku,
    slug: p.slug,
    title: p.title,
    department: p.department.slug,
  };
  const uploadedImages = p.images
    .filter((i) => !i.isPlaceholder)
    .map((i) => ({
      url: i.url,
      alt: i.alt,
      isPlaceholder: i.isPlaceholder,
    }));
  const catalogueImage = getCatalogueImage(p.sku, p.title);
  const galleryImages = uploadedImages.length
    ? uploadedImages
    : catalogueImage
      ? [catalogueImage]
      : p.images.map((i) => ({
          url: i.url,
          alt: i.alt,
          isPlaceholder: i.isPlaceholder,
        }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.title,
          sku: p.sku,
          description: p.summary || p.title,
          category: p.category
            ? `${p.department.name} > ${p.category.name}`
            : p.department.name,
          brand: { "@type": "Brand", name: SITE.name },
          url: `${SITE.url}${base}`,
          ...(p.images.length
            ? { image: p.images.map((i) => `${SITE.url}${i.url}`) }
            : {}),
          ...(p.specsVerified && p.material ? { material: p.material } : {}),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Products", item: `${SITE.url}/products` },
            { "@type": "ListItem", position: 2, name: p.department.name, item: `${SITE.url}/products/${p.department.slug}` },
            { "@type": "ListItem", position: 3, name: p.title, item: `${SITE.url}${base}` },
          ],
        }}
      />

      <Container className="py-8 sm:py-12">
        <nav
          aria-label="Breadcrumb"
          className="enter text-sm text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/products" className="hover:text-navy hover:underline">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/products/${p.department.slug}`}
                className="hover:text-navy hover:underline"
              >
                {p.department.name}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy">
              {p.title}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div
            className="enter reveal-clip"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <ProductGallery
              title={p.title}
              images={galleryImages}
              fallbackKind={artKindFor(p.title, p.category?.slug)}
            />
          </div>

          <div className="enter" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="flex flex-wrap gap-2">
              <Badge tone="teal">{p.department.name}</Badge>
              {p.category ? <Badge>{p.category.name}</Badge> : null}
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl">{p.title}</h1>
            <p className="sku mt-2 text-lg text-muted">
              Article code:{" "}
              <span className="font-semibold text-navy">{p.sku}</span>
            </p>
            {p.summary ? <p className="mt-5 text-muted">{p.summary}</p> : null}

            <div className="mt-6 rounded-lg border border-line bg-surface p-5">
              <ProductRfqPanel product={ref} />
              <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-4">
                <ButtonLink
                  href={`/contact?product=${encodeURIComponent(p.sku)}`}
                  variant="outline"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Enquire about this item
                </ButtonLink>
                <ButtonLink
                  href={`${base}/spec-sheet`}
                  variant="ghost"
                  target="_blank"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print / save spec sheet
                </ButtonLink>
              </div>
              <p className="mt-3 text-xs text-muted">
                Quotation-led pricing. Final price, minimum order quantity and
                lead time are confirmed in writing.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="text-xl">Technical specifications</h2>
            <div className="mt-4">
              <SpecTable product={p} />
            </div>
            {!p.specsVerified ? (
              <p className="mt-3 text-sm text-muted">
                Technical specifications for this item are published once they
                have been verified. Request them with your quotation.
              </p>
            ) : null}
          </Reveal>
          <div className="space-y-8">
            {p.description ? (
              <Reveal delay={0.08}>
                <h2 className="text-xl">Description</h2>
                <p className="mt-3 whitespace-pre-line text-muted">
                  {p.description}
                </p>
              </Reveal>
            ) : null}
            <Reveal delay={0.12}>
              <h2 className="text-xl">Downloads</h2>
              <ul className="mt-3 space-y-2">
                {p.downloads.map((d) => (
                  <li key={d.id}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lift flex items-center gap-3 rounded-md border border-line p-3 text-sm font-semibold text-navy"
                    >
                      <FileText
                        className="h-5 w-5 text-teal-700"
                        aria-hidden="true"
                      />
                      <span className="flex-1">{d.title}</span>
                      {d.size ? (
                        <span className="text-xs font-normal text-muted">
                          {formatBytes(d.size)}
                        </span>
                      ) : null}
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href={`${base}/spec-sheet`}
                    target="_blank"
                    className="lift flex items-center gap-3 rounded-md border border-line p-3 text-sm font-semibold text-navy"
                  >
                    <Printer
                      className="h-5 w-5 text-teal-700"
                      aria-hidden="true"
                    />
                    <span className="flex-1">Printable spec sheet</span>
                  </Link>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        {related.length ? (
          <div className="mt-16">
            <Reveal>
              <h2 className="text-xl">Related instruments</h2>
            </Reveal>
            <Stagger
              className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
              stagger={0.07}
            >
              {related.map((r) => (
                <StaggerItem key={r.id} className="h-full">
                  <ProductCard product={r} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ) : null}
      </Container>
    </>
  );
}
