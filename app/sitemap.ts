import type { MetadataRoute } from "next";
import { getCatalogue, getDepartments } from "@/lib/data";
import { SITE } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [departments, products] = await Promise.all([
    getDepartments(),
    getCatalogue(),
  ]);
  const now = new Date();
  const staticPaths = [
    "",
    "/about",
    "/products",
    "/manufacturing",
    "/quality",
    "/oem",
    "/resources",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticPaths.map((p) => ({
      url: `${SITE.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...departments.map((d) => ({
      url: `${SITE.url}/products/${d.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...products.map((p) => ({
      url: `${SITE.url}/products/${p.department.slug}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
