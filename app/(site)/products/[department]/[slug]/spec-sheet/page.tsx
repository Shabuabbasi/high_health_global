import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/layout";
import { Logo } from "@/components/brand/logo";
import { SpecTable } from "@/components/catalogue/spec-table";
import { PrintButton } from "@/components/print-button";
import { getCatalogue, getProductBySlug, getSettings } from "@/lib/data";

type Props = { params: Promise<{ department: string; slug: string }> };

export async function generateStaticParams() {
  const all = await getCatalogue();
  return all.map((p) => ({ department: p.department.slug, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  return {
    title: p ? `Spec sheet: ${p.title} (${p.sku})` : "Spec sheet",
    robots: { index: false, follow: true },
  };
}

export default async function SpecSheetPage({ params }: Props) {
  const { department, slug } = await params;
  const [p, settings] = await Promise.all([
    getProductBySlug(slug),
    getSettings(),
  ]);
  if (!p || p.department.slug !== department) notFound();

  return (
    <Container className="max-w-3xl py-10">
      <div className="no-print mb-6 flex justify-end">
        <PrintButton />
      </div>
      <div className="flex items-start justify-between border-b-2 border-navy pb-4">
        <Logo />
        <p className="text-right text-sm text-muted">
          Product specification sheet
        </p>
      </div>
      <h1 className="mt-6 text-3xl">{p.title}</h1>
      <p className="sku mt-1 text-lg text-muted">Article code: {p.sku}</p>
      {p.summary ? <p className="mt-4 text-muted">{p.summary}</p> : null}
      <div className="mt-6">
        <SpecTable product={p} />
      </div>
      {p.description ? (
        <p className="mt-6 whitespace-pre-line text-sm text-muted">
          {p.description}
        </p>
      ) : null}
      <div className="mt-10 border-t border-line pt-4 text-xs text-muted">
        <p>
          Specifications are published when verified by High Health Global.
          Items marked &quot;Available on request&quot; are confirmed in the
          written quotation. Prices are quotation-led.
        </p>
        {settings.salesEmail ? <p className="mt-1">{settings.salesEmail}</p> : null}
      </div>
    </Container>
  );
}
