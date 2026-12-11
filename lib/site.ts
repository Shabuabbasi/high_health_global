export const SITE = {
  name: "High Health Global",
  tagline: "Precision in Healthcare. Excellence Worldwide.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  descriptor: "Surgical & Dental Instruments Manufacturer and Exporter",
} as const;

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Company", href: "/about" },
      { label: "Mission & Vision", href: "/about#mission" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Instruments", href: "/products" },
      { label: "Surgical Instruments", href: "/products/surgical" },
      { label: "Dental Instruments", href: "/products/dental" },
    ],
  },
  {
    label: "Manufacturing",
    href: "/manufacturing",
    children: [
      { label: "In-House Production", href: "/manufacturing#in-house" },
      { label: "Verified Partners", href: "/manufacturing#partners" },
    ],
  },
  {
    label: "Quality",
    href: "/quality",
    children: [
      { label: "QA Process", href: "/quality" },
      { label: "Documents", href: "/quality#documents" },
    ],
  },
  {
    label: "OEM",
    href: "/oem",
    children: [
      { label: "Custom Development", href: "/oem#custom-development" },
      { label: "Private Label", href: "/oem#private-label" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Catalogue PDF", href: "/resources#catalogue" },
      { label: "Spec Sheets", href: "/resources#spec-sheets" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const BUYER_TYPES = [
  { value: "IMPORTER", label: "Importer" },
  { value: "DISTRIBUTOR", label: "Distributor" },
  { value: "OEM_BRAND", label: "OEM Brand" },
  { value: "HOSPITAL_CLINIC", label: "Hospital or Clinic" },
  { value: "OTHER", label: "Other" },
] as const;

export type BuyerType = (typeof BUYER_TYPES)[number]["value"];

export const BUYER_CTA: Record<
  BuyerType,
  { cta: string; short: string }
> = {
  IMPORTER: { cta: "Request Bulk Quotation", short: "Bulk Quotation" },
  DISTRIBUTOR: {
    cta: "Discuss Distribution Partnership",
    short: "Distribution Partnership",
  },
  OEM_BRAND: { cta: "Submit OEM / Custom Enquiry", short: "OEM Enquiry" },
  HOSPITAL_CLINIC: {
    cta: "Request Institutional Quote",
    short: "Institutional Quote",
  },
  OTHER: { cta: "Request a Quotation", short: "Quotation" },
};

export const INCOTERMS = ["EXW", "FOB", "CIF", "DDP"] as const;
export const CURRENCIES = ["USD", "EUR", "GBP"] as const;

export const ALLOWED_UPLOADS: Record<string, string[]> = {
  pdf: ["application/pdf"],
  jpg: ["image/jpeg"],
  jpeg: ["image/jpeg"],
  png: ["image/png"],
  docx: [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  xlsx: [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ],
  // CAD formats have no reliable browser MIME type.
  step: ["", "application/octet-stream", "application/step", "model/step"],
  stp: ["", "application/octet-stream", "application/step", "model/step"],
  dxf: [
    "",
    "application/octet-stream",
    "application/dxf",
    "image/vnd.dxf",
    "image/x-dxf",
  ],
};
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const UPLOAD_ACCEPT = Object.keys(ALLOWED_UPLOADS)
  .map((e) => `.${e}`)
  .join(",");

export const PROCESS_STEPS = [
  { title: "Enquiry", text: "Submit an RFQ or OEM enquiry with your product list." },
  { title: "Requirements", text: "We confirm specifications, quantities and packaging." },
  { title: "Quotation", text: "A written quotation is issued against your requirements." },
  { title: "Sample", text: "Pre-production sample, where applicable.", footnote: true },
  { title: "Approval", text: "Buyer approves samples, artwork and terms." },
  { title: "Production", text: "Manufacture in-house or through verified partners." },
  { title: "Inspection", text: "Pre-shipment inspection against agreed requirements." },
  { title: "Dispatch", text: "Export documentation and shipment coordination." },
] as const;

export const SAMPLING_FOOTNOTE =
  "Pre-production sampling is arranged where applicable to custom or bulk orders.";

export const QA_STEPS = [
  {
    title: "Raw material verification",
    text: "Incoming material is checked against the order requirements before production starts.",
  },
  {
    title: "Dimensional gauging",
    text: "Critical dimensions are measured against drawings or approved samples.",
  },
  {
    title: "Functional and hardness testing",
    text: "Instruments are checked for action, alignment and hardness where the product calls for it.",
  },
  {
    title: "Surface finishing checks",
    text: "Finish consistency and surface condition are inspected visually and by touch.",
  },
  {
    title: "Final pre-shipment inspection",
    text: "A final check of quantity, marking and packaging before dispatch.",
  },
] as const;
