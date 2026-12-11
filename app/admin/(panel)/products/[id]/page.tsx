import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import {
  deleteProductImageAction,
  makePrimaryImageAction,
} from "@/app/admin/actions";
import { AdminHeading, Flash, Panel } from "@/components/admin/ui";
import { ImageUploadForm, ProductForm } from "@/components/admin/forms";

export const metadata = { title: "Edit product" };

export default async function EditProduct({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const { saved } = await searchParams;
  const [product, departments] = await Promise.all([
    db.product.findUnique({
      where: { id },
      include: {
        department: true,
        images: { orderBy: { sortOrder: "asc" } },
      },
    }),
    db.department.findMany({
      orderBy: { sortOrder: "asc" },
      include: { categories: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);
  if (!product) notFound();

  return (
    <>
      <AdminHeading title={product.title}>
        <Link
          href={`/products/${product.department.slug}/${product.slug}`}
          target="_blank"
          className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold text-navy hover:bg-surface"
        >
          View on website
        </Link>
      </AdminHeading>
      <Flash saved={saved === "1"} />
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <Panel>
          <ProductForm
            product={product}
            departments={departments.map((d) => ({
              id: d.id,
              name: d.name,
              categories: d.categories.map((c) => ({ id: c.id, name: c.name })),
            }))}
          />
        </Panel>
        <div className="space-y-6">
          <Panel>
            <h2 className="text-lg">Images</h2>
            <p className="mt-1 text-xs text-muted">
              The first image is the primary image. Without an image, an
              illustrative graphic is shown.
            </p>
            <ul className="mt-4 space-y-3">
              {product.images.map((img, i) => (
                <li key={img.id} className="flex items-center gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded border border-line bg-surface">
                    <Image src={img.url} alt={img.alt || ""} fill sizes="64px" className="object-contain" />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    {i === 0 ? <span className="font-semibold text-teal-700">Primary</span> : null}
                    {img.isPlaceholder ? <span className="ml-1 text-amber-700">Placeholder</span> : null}
                    <div className="mt-1 flex gap-2">
                      {i !== 0 ? (
                        <form action={makePrimaryImageAction}>
                          <input type="hidden" name="id" value={img.id} />
                          <button type="submit" className="font-semibold text-navy underline">Make primary</button>
                        </form>
                      ) : null}
                      <form action={deleteProductImageAction}>
                        <input type="hidden" name="id" value={img.id} />
                        <button type="submit" className="font-semibold text-danger underline">Delete</button>
                      </form>
                    </div>
                  </div>
                </li>
              ))}
              {product.images.length === 0 ? (
                <li className="text-sm text-muted">No images uploaded.</li>
              ) : null}
            </ul>
            <div className="mt-5 border-t border-line pt-4">
              <ImageUploadForm productId={product.id} />
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
