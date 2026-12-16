/**
 * Local marketing photography for public pages.
 * Captions mark imagery as illustrative unless High Health Global has
 * verified the facility or process shown.
 */
export const MARKETING = {
  /** Sterile surgical tray — used for the surgical department. */
  surgical: {
    src: "/images/marketing/packaging-export.jpg",
    alt: "Surgical instruments laid out on a sterile tray",
  },
  /** Legacy file (cargo ship). Keep for export/logistics contexts only. */
  shipping: {
    src: "/images/marketing/surgical-overview.jpg",
    alt: "Illustrative export shipping for international medical supply",
  },
  dental: {
    src: "/images/marketing/dental-overview.jpg",
    alt: "Dental instruments prepared for clinical use",
  },
  dentalDetail: {
    src: "/images/marketing/dental-diagnostic.jpg",
    alt: "Dental mirror, explorer and cotton pliers on a sterile surface",
  },
  inspection: {
    src: "/images/marketing/inspection.jpg",
    alt: "Close inspection of stainless steel medical instruments",
  },
  manufacturing: {
    src: "/images/marketing/manufacturing-illustrative.jpg",
    alt: "Illustrative manufacturing environment for precision instruments",
  },
  packaging: {
    src: "/images/marketing/packaging-export.jpg",
    alt: "Surgical instruments prepared on a sterile tray",
  },
  arranged: {
    src: "/images/marketing/instruments-arranged.jpg",
    alt: "Surgical instruments laid out for quality review",
  },
  proceduralSet: {
    src: "/images/marketing/procedural-set.jpg",
    alt: "Dental and surgical instruments laid out as a procedural set",
  },
} as const;

/** Department slug → marketing photo for cards and department headers. */
export const DEPT_MEDIA: Record<
  string,
  (typeof MARKETING)[keyof typeof MARKETING]
> = {
  surgical: MARKETING.surgical,
  dental: MARKETING.dentalDetail,
};

type MarketingShot = (typeof MARKETING)[keyof typeof MARKETING];

/**
 * PageHeader photos matched to each route’s subject.
 * Home keeps SyntraHero and does not use these. Privacy/Terms stay plain.
 */
export const PAGE_HEADER_MEDIA = {
  about: { ...MARKETING.surgical, position: "center right" },
  manufacturing: { ...MARKETING.manufacturing, position: "center right" },
  quality: { ...MARKETING.inspection, position: "center" },
  oem: { ...MARKETING.proceduralSet, position: "center right" },
  products: { ...MARKETING.surgical, position: "center right" },
  rfq: { ...MARKETING.packaging, position: "center right" },
  contact: { ...MARKETING.dentalDetail, position: "center right" },
  resources: { ...MARKETING.proceduralSet, position: "center right" },
} as const satisfies Record<string, MarketingShot & { position?: string }>;

export function departmentHeaderMedia(slug: string) {
  const shot = DEPT_MEDIA[slug] ?? MARKETING.surgical;
  return {
    ...shot,
    position: slug === "dental" ? "center top" : "center right",
  };
}
