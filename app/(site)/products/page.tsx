import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogueBrowser } from "@/components/catalogue/catalogue-browser";
import { Container, PageHeader } from "@/components/ui/layout";
import { getCatalogue, getContent, getDepartments } from "@/lib/data";
import { PAGE_HEADER_MEDIA } from "@/lib/marketing-images";
export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: c["meta.products.title"],
    description: c["meta.products.description"],
    alternates: { canonical: "/products" },
  };
}

export default async function ProductsPage() {
  const [products, departments] = await Promise.all([
    getCatalogue(),
    getDepartments(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Product catalogue"
        title="Surgical & Dental Instruments"
        lead="Search by name, keyword or article code, filter by department and sub-category, and add instruments to your RFQ basket. Pricing is provided by quotation."
        media={PAGE_HEADER_MEDIA.products}
      />
      <Container className="py-10">
        <Suspense fallback={<div className="h-96" aria-busy="true" />}>
          <CatalogueBrowser
            products={products}
            departments={departments.map((d) => ({
              slug: d.slug,
              name: d.name,
              categories: d.categories.map((c) => ({
                slug: c.slug,
                name: c.name,
              })),
            }))}
          />
        </Suspense>
      </Container>
    </>
  );
}
