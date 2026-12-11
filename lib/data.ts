import "server-only";
import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { CONTENT_DEFAULTS, type ContentKey } from "@/lib/content-defaults";

export const TAGS = {
  catalogue: "catalogue",
  content: "content",
  settings: "settings",
  downloads: "downloads",
} as const;

const REVALIDATE = 3600;

export type CatalogueProduct = {
  id: string;
  sku: string;
  slug: string;
  title: string;
  summary: string;
  keywords: string;
  department: { slug: string; name: string };
  category: { slug: string; name: string } | null;
  material: string | null;
  finish: string | null;
  reusability: string | null;
  isFeatured: boolean;
  image: { url: string; alt: string; isPlaceholder: boolean } | null;
};

export const getDepartments = unstable_cache(
  async () =>
    db.department.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        categories: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
        },
        _count: { select: { products: { where: { isActive: true } } } },
      },
    }),
  ["departments"],
  { tags: [TAGS.catalogue], revalidate: REVALIDATE },
);

export const getCatalogue = unstable_cache(
  async (): Promise<CatalogueProduct[]> => {
    const rows = await db.product.findMany({
      where: {
        isActive: true,
        department: { isActive: true },
      },
      orderBy: [{ department: { sortOrder: "asc" } }, { sortOrder: "asc" }],
      include: {
        department: true,
        category: true,
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
    });
    return rows.map((p) => ({
      id: p.id,
      sku: p.sku,
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      keywords: p.keywords,
      department: { slug: p.department.slug, name: p.department.name },
      category: p.category
        ? { slug: p.category.slug, name: p.category.name }
        : null,
      material: p.material,
      finish: p.finish,
      reusability: p.reusability,
      isFeatured: p.isFeatured,
      image: p.images[0]
        ? {
            url: p.images[0].url,
            alt: p.images[0].alt,
            isPlaceholder: p.images[0].isPlaceholder,
          }
        : null,
    }));
  },
  ["catalogue"],
  { tags: [TAGS.catalogue], revalidate: REVALIDATE },
);

export const getFeaturedProducts = async (limit = 8) => {
  const all = await getCatalogue();
  return all.filter((p) => p.isFeatured).slice(0, limit);
};

export const getProductBySlug = unstable_cache(
  async (slug: string) =>
    db.product.findFirst({
      where: { slug, isActive: true, department: { isActive: true } },
      include: {
        department: true,
        category: true,
        images: { orderBy: { sortOrder: "asc" } },
        downloads: {
          where: { isPublished: true },
          orderBy: { sortOrder: "asc" },
        },
      },
    }),
  ["product-by-slug"],
  { tags: [TAGS.catalogue, TAGS.downloads], revalidate: REVALIDATE },
);

export const getRelatedProducts = async (
  departmentSlug: string,
  categorySlug: string | null,
  excludeId: string,
  limit = 4,
) => {
  const all = await getCatalogue();
  const same = all.filter(
    (p) => p.id !== excludeId && p.department.slug === departmentSlug,
  );
  same.sort(
    (a, b) =>
      Number(b.category?.slug === categorySlug) -
      Number(a.category?.slug === categorySlug),
  );
  return same.slice(0, limit);
};

export const getDownloads = unstable_cache(
  async () =>
    db.download.findMany({
      where: { isPublished: true, productId: null },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    }),
  ["downloads"],
  { tags: [TAGS.downloads], revalidate: REVALIDATE },
);

export const getSettings = unstable_cache(
  async () => {
    const s = await db.siteSettings.findUnique({ where: { id: 1 } });
    return (
      s ?? {
        id: 1,
        salesEmail: "",
        phone: "",
        whatsapp: "",
        address: "",
        addressPublished: false,
        mapEmbedUrl: "",
        certificationsPublished: false,
        certificationsNote: "",
      }
    );
  },
  ["settings"],
  { tags: [TAGS.settings], revalidate: REVALIDATE },
);

export const getBanners = unstable_cache(
  async () =>
    db.banner.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
  ["banners"],
  { tags: [TAGS.settings], revalidate: REVALIDATE },
);

const getContentOverrides = unstable_cache(
  async () => {
    const rows = await db.pageContent.findMany();
    return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<
      string,
      string
    >;
  },
  ["content-overrides"],
  { tags: [TAGS.content], revalidate: REVALIDATE },
);

export type Content = Record<ContentKey, string>;

export async function getContent(): Promise<Content> {
  const overrides = await getContentOverrides();
  const out = {} as Content;
  for (const key of Object.keys(CONTENT_DEFAULTS) as ContentKey[]) {
    const o = overrides[key];
    out[key] = o && o.trim() ? o : CONTENT_DEFAULTS[key].value;
  }
  return out;
}

/** Digits-only WhatsApp number for wa.me links. */
export function whatsappLink(raw: string, text?: string) {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
