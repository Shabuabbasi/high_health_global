// Editable page copy. Each entry can be overridden from /admin/content.
// Defaults are intentionally factual and free of unverified claims
// (no certificates, years in business, export counts or capacity figures).

export type ContentField = {
  label: string;
  group: string;
  multiline?: boolean;
  value: string;
};

export const CONTENT_DEFAULTS = {
  // ---- SEO ----
  "meta.home.title": {
    group: "SEO",
    label: "Home page meta title",
    value:
      "Surgical & Dental Instruments Manufacturer and Exporter | High Health Global",
  },
  "meta.home.description": {
    group: "SEO",
    label: "Home page meta description",
    multiline: true,
    value:
      "High Health Global manufactures and exports surgical and dental instruments for importers, distributors, OEM brands and hospitals. Browse the catalogue and request a quotation.",
  },
  "meta.products.title": {
    group: "SEO",
    label: "Catalogue meta title",
    value: "Surgical & Dental Instruments Catalogue",
  },
  "meta.products.description": {
    group: "SEO",
    label: "Catalogue meta description",
    multiline: true,
    value:
      "Search and filter surgical and dental instruments by name, article code, category, material or finish. Add items to your RFQ basket for a bulk quotation.",
  },

  // ---- Home ----
  "home.hero.eyebrow": {
    group: "Home",
    label: "Hero eyebrow",
    value: "ISO-aligned quality practices - Global export",
  },
  "home.hero.headline": {
    group: "Home",
    label: "Hero headline",
    value: "Surgical & Dental Instruments Manufacturer and Exporter",
  },
  "home.hero.subline": {
    group: "Home",
    label: "Hero value proposition",
    multiline: true,
    value:
      "A structured B2B catalogue, flexible OEM and private-label options, and a single request-for-quotation workflow for importers, distributors, medical brands and institutions.",
  },
  "home.overview.body": {
    group: "Home",
    label: "Company overview",
    multiline: true,
    value:
      "High Health Global supplies surgical and dental instruments to international healthcare buyers. We combine in-house production with verified specialist manufacturing partners, and we state clearly which is which for every product line and process.",
  },

  // ---- About ----
  "meta.about.description": {
    group: "SEO",
    label: "About meta description",
    multiline: true,
    value:
      "Learn about High Health Global: surgical and dental instruments manufacturing and export through in-house production and verified partner manufacturers.",
  },
  "about.profile": {
    group: "About",
    label: "Company profile",
    multiline: true,
    value:
      "High Health Global is a surgical and dental instruments manufacturer and exporter serving international B2B buyers. Our work centres on a defined catalogue of instruments, OEM and private-label development, and export coordination from enquiry through dispatch.",
  },
  "about.model": {
    group: "About",
    label: "In-house plus partner model",
    multiline: true,
    value:
      "We operate a hybrid model. Some stages are carried out in-house; others are carried out by verified specialist manufacturing partners. Where a capability is partner-supported we say so on the relevant page, and High Health Global remains the point of contact for quotation, inspection coordination and dispatch.",
  },
  "about.mission": {
    group: "About",
    label: "Mission",
    multiline: true,
    value:
      "To supply international healthcare buyers with consistently made surgical and dental instruments, backed by clear specifications, transparent sourcing and responsive export coordination.",
  },
  "about.vision": {
    group: "About",
    label: "Vision",
    multiline: true,
    value:
      "To be a dependable long-term manufacturing and sourcing partner for importers, distributors, OEM brands and healthcare institutions.",
  },

  // ---- Manufacturing ----
  "meta.manufacturing.description": {
    group: "SEO",
    label: "Manufacturing meta description",
    multiline: true,
    value:
      "How High Health Global separates in-house production from verified partner-supported manufacturing for surgical and dental instruments.",
  },
  "manufacturing.intro": {
    group: "Manufacturing",
    label: "Introduction",
    multiline: true,
    value:
      "Our manufacturing model combines in-house production with verified partner manufacturers. This page separates the two so buyers know who performs each stage.",
  },
  "manufacturing.inhouse": {
    group: "Manufacturing",
    label: "In-house production stages",
    multiline: true,
    value:
      "In-house stages are listed here once confirmed by High Health Global management (for example forging, grinding, finishing or marking). Equipment and process details are published only when verified.",
  },
  "manufacturing.partners": {
    group: "Manufacturing",
    label: "Partner-supported processes",
    multiline: true,
    value:
      "Selected processes and product lines are produced by verified specialist partners. High Health Global specifies requirements, coordinates sampling and inspects against the agreed requirements before dispatch.",
  },
  "manufacturing.oversight": {
    group: "Manufacturing",
    label: "Oversight responsibilities",
    multiline: true,
    value:
      "Regardless of where a stage is carried out, High Health Global is responsible for the quotation, order coordination, pre-shipment inspection and export documentation.",
  },

  // ---- Quality ----
  "meta.quality.description": {
    group: "SEO",
    label: "Quality meta description",
    multiline: true,
    value:
      "The inspection steps High Health Global applies to surgical and dental instruments, from raw material verification to final pre-shipment inspection.",
  },
  "quality.intro": {
    group: "Quality",
    label: "Introduction",
    multiline: true,
    value:
      "Quality control is applied at defined points between raw material and dispatch. The steps below describe the inspection sequence; certificates and registrations are published only after written confirmation.",
  },
  "quality.documents": {
    group: "Quality",
    label: "Documents note",
    multiline: true,
    value:
      "Approved quality and compliance documents are published on the Resources page. Certificate details are shared with qualified buyers on request once confirmed in writing.",
  },

  // ---- OEM ----
  "meta.oem.description": {
    group: "SEO",
    label: "OEM meta description",
    multiline: true,
    value:
      "OEM and private-label surgical and dental instruments: custom development from drawings or samples, laser marking, custom packaging and procedural sets.",
  },
  "oem.intro": {
    group: "OEM",
    label: "Introduction",
    multiline: true,
    value:
      "Medical brands and distributors can develop instruments to their own specification or sell standard instruments under their own label.",
  },

  // ---- Resources / Contact ----
  "meta.resources.description": {
    group: "SEO",
    label: "Resources meta description",
    multiline: true,
    value:
      "Download the High Health Global company profile, product catalogue, technical data sheets and approved quality documents.",
  },
  "resources.intro": {
    group: "Resources",
    label: "Introduction",
    multiline: true,
    value:
      "Approved documents for buyers and procurement teams. Only documents signed off by High Health Global management are published here.",
  },
  "meta.contact.description": {
    group: "SEO",
    label: "Contact meta description",
    multiline: true,
    value:
      "Contact High Health Global for general enquiries, OEM projects and export questions. For product quotations, use the RFQ basket.",
  },
  "contact.intro": {
    group: "Contact",
    label: "Introduction",
    multiline: true,
    value:
      "For product quotations, add items to your RFQ basket. For general, partnership or OEM questions, use the form below.",
  },
} satisfies Record<string, Omit<ContentField, never>>;

export type ContentKey = keyof typeof CONTENT_DEFAULTS;
