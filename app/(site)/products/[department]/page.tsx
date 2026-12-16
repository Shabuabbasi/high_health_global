import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CatalogueBrowser } from "@/components/catalogue/catalogue-browser";
import { Container, PageHeader } from "@/components/ui/layout";
import { getCatalogue, getDepartments } from "@/lib/data";
import { departmentHeaderMedia } from "@/lib/marketing-images";

type Props = { params: Promise<{ department: string }> };

export async function generateStaticParams() {
  const departments = await getDepartments();
  return departments.map((d) => ({ department: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { department } = await params;
  const dept = (await getDepartments()).find((d) => d.slug === department);
  if (!dept) return {};
  return {
    title: `${dept.name} Manufacturer and Exporter`,
    description: `${dept.description} Request a bulk quotation through the RFQ basket.`,
    alternates: { canonical: `/products/${dept.slug}` },
  };
}

export default async function DepartmentPage({ params }: Props) {
  const { department } = await params;
  const [departments, products] = await Promise.all([
    getDepartments(),
    getCatalogue(),
  ]);
  const dept = departments.find((d) => d.slug === department);
  if (!dept) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Product department"
        title={dept.name}
        lead={dept.description}
        media={departmentHeaderMedia(dept.slug)}
      />
      <Container className="py-10">
        <Suspense fallback={<div className="h-96" aria-busy="true" />}>
          <CatalogueBrowser
            fixedDepartment={dept.slug}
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
