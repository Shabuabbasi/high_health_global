type SpecProduct = {
  sku: string;
  specsVerified: boolean;
  department: { name: string };
  category: { name: string } | null;
  sizes: string | null;
  tipPattern: string | null;
  material: string | null;
  finish: string | null;
  packaging: string | null;
  application: string | null;
  reusability: string | null;
};

const REUSE_LABEL: Record<string, string> = {
  REUSABLE: "Reusable",
  SINGLE_USE: "Single-use",
};

export function SpecTable({ product: p }: { product: SpecProduct }) {
  // Technical values are only shown once High Health Global has verified them.
  const v = (x: string | null) => (p.specsVerified && x ? x : null);
  const rows: [string, string | null, boolean][] = [
    ["Article code", p.sku, true],
    ["Department", p.department.name, true],
    ["Sub-category", p.category?.name ?? null, true],
    ["Available lengths / sizes", v(p.sizes), false],
    ["Tip pattern", v(p.tipPattern), false],
    ["Stainless steel grade", v(p.material), false],
    ["Surface finish", v(p.finish), false],
    ["Packaging unit", v(p.packaging), false],
    ["Intended application", v(p.application), false],
    [
      "Classification",
      p.specsVerified && p.reusability
        ? (REUSE_LABEL[p.reusability] ?? null)
        : null,
      false,
    ],
  ];

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <table className="w-full border-collapse text-left text-[0.9375rem]">
        <caption className="sr-only">Technical specifications</caption>
        <tbody>
          {rows.map(([label, value, always], i) => (
            <tr
              key={label}
              className={i % 2 === 0 ? "bg-white" : "bg-surface"}
            >
              <th
                scope="row"
                className="w-2/5 px-4 py-3 align-top font-semibold text-navy"
              >
                {label}
              </th>
              <td
                className={
                  always || value
                    ? "sku px-4 py-3 text-ink"
                    : "px-4 py-3 text-muted italic"
                }
              >
                {value ?? "Available on request"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
