const catalogueImageBySku: Record<string, string> = {
  "HHG-SI-001": "/images/products/HHG-SI-001.jpg",
  "HHG-SI-002": "/images/products/HHG-SI-002.jpg",
  "HHG-SI-003": "/images/products/HHG-SI-003.jpg",
  "HHG-SI-004": "/images/products/HHG-SI-004.jpg",
  "HHG-SI-005": "/images/products/HHG-SI-005.jpg",
  "HHG-SI-006": "/images/products/HHG-SI-006-uploaded.jpg",
  "HHG-SI-007": "/images/products/HHG-SI-007-uploaded.jpg",
  "HHG-SI-008": "/images/products/HHG-SI-008.jpg",
  "HHG-SI-009": "/images/products/HHG-SI-009.jpg",
  "HHG-SI-010": "/images/products/HHG-SI-010.jpg",
  "HHG-SI-011": "/images/products/HHG-SI-011.jpg",
  "HHG-SI-012": "/images/products/HHG-SI-012.jpg",
  "HHG-SI-013": "/images/products/HHG-SI-013-uploaded.jpg",
  "HHG-SI-014": "/images/products/HHG-SI-014.jpg",
  "HHG-SI-015": "/images/products/HHG-SI-015.jpg",
  "HHG-SI-016": "/images/products/HHG-SI-016.jpg",
  "HHG-SI-017": "/images/products/HHG-SI-017.jpg",
  "HHG-SI-018": "/images/products/HHG-SI-018.jpg",
  "HHG-SI-019": "/images/products/HHG-SI-019.jpg",
  "HHG-SI-020": "/images/products/HHG-SI-020.jpg",
  "HHG-DI-001": "/images/products/HHG-DI-001-uploaded.jpg",
  "HHG-DI-002": "/images/products/HHG-DI-002-uploaded.jpg",
  "HHG-DI-003": "/images/products/HHG-DI-003.jpg",
  "HHG-DI-004": "/images/products/HHG-DI-004-uploaded.jpg",
  "HHG-DI-005": "/images/products/HHG-DI-005.jpg",
  "HHG-DI-006": "/images/products/HHG-DI-006.jpg",
  "HHG-DI-007": "/images/products/HHG-DI-007-uploaded.jpg",
  "HHG-DI-008": "/images/products/HHG-DI-008-uploaded.jpg",
  "HHG-DI-009": "/images/products/HHG-DI-009-uploaded.jpg",
  "HHG-DI-010": "/images/products/HHG-DI-010-uploaded.jpg",
};

export function getCatalogueImage(sku: string, title: string) {
  const url = catalogueImageBySku[sku];
  return url ? { url, alt: title, isPlaceholder: false } : null;
}
