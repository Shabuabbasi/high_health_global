// Launch catalogue seed: 20 surgical + 10 dental instruments.
// Instrument NAMES and SKUs are placeholders pending High Health Global's
// signed-off spreadsheet. No steel grade, finish, size, standard or clinical
// claim is stated; those fields stay empty and render as "on request".

export type SeedCategory = { slug: string; name: string };
export type SeedProduct = {
  sku: string;
  title: string;
  category: string; // category slug
  featured?: boolean;
  keywords?: string;
};

export const departments = [
  {
    slug: "surgical",
    name: "Surgical Instruments",
    description:
      "General surgical instruments including forceps, scissors, needle holders, clamps, retractors and diagnostic instruments.",
    categories: [
      { slug: "forceps", name: "Forceps" },
      { slug: "scissors", name: "Scissors" },
      { slug: "needle-holders", name: "Needle Holders" },
      { slug: "clamps", name: "Clamps" },
      { slug: "retractors", name: "Retractors" },
      { slug: "handles-and-knives", name: "Handles & Knives" },
      { slug: "diagnostic", name: "Diagnostic" },
    ] satisfies SeedCategory[],
  },
  {
    slug: "dental",
    name: "Dental Instruments",
    description:
      "Dental instruments including extraction forceps, elevators, diagnostic and periodontal instruments.",
    categories: [
      { slug: "extraction", name: "Extraction" },
      { slug: "diagnostic", name: "Diagnostic" },
      { slug: "periodontal", name: "Periodontal" },
    ] satisfies SeedCategory[],
  },
];

export const surgicalProducts: SeedProduct[] = [
  { sku: "HHG-SI-001", title: "Mayo Dissecting Scissors", category: "scissors", featured: true, keywords: "mayo scissors dissecting" },
  { sku: "HHG-SI-002", title: "Adson Tissue Forceps", category: "forceps", featured: true, keywords: "adson forceps tissue" },
  { sku: "HHG-SI-003", title: "Metzenbaum Scissors", category: "scissors", featured: true, keywords: "metzenbaum dissecting scissors" },
  { sku: "HHG-SI-004", title: "Iris Scissors", category: "scissors", keywords: "iris fine scissors" },
  { sku: "HHG-SI-005", title: "DeBakey Atraumatic Forceps", category: "forceps", featured: true, keywords: "debakey atraumatic forceps vascular" },
  { sku: "HHG-SI-006", title: "Allis Tissue Forceps", category: "forceps", keywords: "allis tissue forceps" },
  { sku: "HHG-SI-007", title: "Mayo-Hegar Needle Holder", category: "needle-holders", featured: true, keywords: "mayo hegar needle holder driver" },
  { sku: "HHG-SI-008", title: "Olsen-Hegar Needle Holder", category: "needle-holders", keywords: "olsen hegar needle holder" },
  { sku: "HHG-SI-009", title: "Halsted Mosquito Forceps", category: "clamps", keywords: "halsted mosquito haemostatic" },
  { sku: "HHG-SI-010", title: "Kelly Haemostatic Forceps", category: "clamps", featured: true, keywords: "kelly hemostat haemostatic clamp" },
  { sku: "HHG-SI-011", title: "Kocher Forceps", category: "clamps", keywords: "kocher forceps clamp" },
  { sku: "HHG-SI-012", title: "Backhaus Towel Clamp", category: "clamps", keywords: "backhaus towel clamp" },
  { sku: "HHG-SI-013", title: "Weitlaner Retractor", category: "retractors", featured: true, keywords: "weitlaner self retaining retractor" },
  { sku: "HHG-SI-014", title: "Senn Retractor", category: "retractors", keywords: "senn retractor" },
  { sku: "HHG-SI-015", title: "Langenbeck Retractor", category: "retractors", keywords: "langenbeck retractor" },
  { sku: "HHG-SI-016", title: "Army-Navy Retractor", category: "retractors", keywords: "army navy retractor" },
  { sku: "HHG-SI-017", title: "Scalpel Handle No. 3", category: "handles-and-knives", featured: true, keywords: "scalpel handle bard parker" },
  { sku: "HHG-SI-018", title: "Bone Rongeur", category: "forceps", keywords: "rongeur bone cutting forceps" },
  { sku: "HHG-SI-019", title: "Double-Ended Probe", category: "diagnostic", keywords: "probe diagnostic" },
  { sku: "HHG-SI-020", title: "Percussion Hammer", category: "diagnostic", keywords: "percussion reflex hammer" },
];

export const dentalProducts: SeedProduct[] = [
  { sku: "HHG-DI-001", title: "Dental Extraction Forceps, Upper Universal", category: "extraction", featured: true, keywords: "extraction forceps upper universal" },
  { sku: "HHG-DI-002", title: "Dental Extraction Forceps, Lower Universal", category: "extraction", keywords: "extraction forceps lower universal" },
  { sku: "HHG-DI-003", title: "Straight Root Elevator", category: "extraction", keywords: "root elevator straight" },
  { sku: "HHG-DI-004", title: "Bein Elevator", category: "extraction", keywords: "bein elevator" },
  { sku: "HHG-DI-005", title: "Mouth Mirror Handle", category: "diagnostic", keywords: "mouth mirror handle" },
  { sku: "HHG-DI-006", title: "Dental Explorer", category: "diagnostic", keywords: "explorer probe dental" },
  { sku: "HHG-DI-007", title: "Periodontal Probe", category: "diagnostic", keywords: "periodontal probe" },
  { sku: "HHG-DI-008", title: "Gracey Curette", category: "periodontal", keywords: "gracey curette" },
  { sku: "HHG-DI-009", title: "Universal Scaler", category: "periodontal", keywords: "scaler universal" },
  { sku: "HHG-DI-010", title: "College Tweezers", category: "diagnostic", keywords: "college tweezers dental pliers" },
];
