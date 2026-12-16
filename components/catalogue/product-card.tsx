import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CatalogueProduct } from "@/lib/data";
import { AddToRfqButton } from "@/components/rfq/add-to-rfq";
import { getCatalogueImage } from "@/lib/product-images";
import { InstrumentArt, artKindFor } from "./instrument-art";

export function ProductVisual({
  title,
  categorySlug,
  image,
  sizes,
  priority,
}: {
  title: string;
  categorySlug?: string | null;
  image: { url: string; alt: string } | null;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="media-frame relative aspect-[4/3] w-full overflow-hidden bg-surface">
      {image ? (
        <Image
          src={image.url}
          alt={image.alt || title}
          fill
          sizes={sizes}
          priority={priority}
          className="block h-full w-full object-contain p-4"
        />
      ) : (
        <InstrumentArt kind={artKindFor(title, categorySlug)} className="p-6" />
      )}
    </div>
  );
}

export function ProductCard({
  product,
  priority,
}: {
  product: CatalogueProduct;
  priority?: boolean;
}) {
  const href = `/products/${product.department.slug}/${product.slug}`;
  const catalogueImage = getCatalogueImage(product.sku, product.title);
  const image =
    (product.image?.isPlaceholder ? null : product.image) ??
    catalogueImage ??
    product.image;
  return (
    <article className="group lift flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="img-zoom block">
        <ProductVisual
          title={product.title}
          categorySlug={product.category?.slug}
          image={image}
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-teal-700">
          {product.department.name}
          {product.category ? ` / ${product.category.name}` : ""}
        </p>
        <h3 className="mt-1 text-base leading-snug">
          <Link href={href} className="link-slide hover:text-teal-700">
            {product.title}
          </Link>
        </h3>
        <p className="sku mt-1 text-sm text-muted">Code: {product.sku}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-sm font-semibold text-navy transition-colors hover:text-teal-700"
          >
            View specifications
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <AddToRfqButton
          full
          className="mt-3"
          product={{
            sku: product.sku,
            slug: product.slug,
            title: product.title,
            department: product.department.slug,
          }}
        />
      </div>
    </article>
  );
}
