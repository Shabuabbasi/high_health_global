import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { AdminHeading, Flash, Panel, StatusPill, td, th } from "@/components/admin/ui";

export const metadata = { title: "Dashboard" };

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireUser();
  const { error } = await searchParams;
  const [products, active, newRfqs, recent] = await Promise.all([
    db.product.count(),
    db.product.count({ where: { isActive: true } }),
    db.rfq.count({ where: { status: "NEW" } }),
    db.rfq.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { _count: { select: { items: true } } },
    }),
  ]);

  const stats = [
    { label: "New enquiries", value: newRfqs, href: "/admin/rfqs" },
    { label: "Products (total)", value: products, href: "/admin/products" },
    { label: "Visible on website", value: active, href: "/admin/products" },
  ];

  return (
    <>
      <AdminHeading title="Dashboard" />
      <Flash error={error === "forbidden" ? "You do not have permission to open that page." : null} />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Panel className="hover:border-navy/40">
              <p className="text-sm text-muted">{s.label}</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-navy">{s.value}</p>
            </Panel>
          </Link>
        ))}
      </div>
      <Panel className="mt-6 overflow-x-auto p-0">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-lg">Latest enquiries</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-surface">
              <th className={th}>Reference</th>
              <th className={th}>Company</th>
              <th className={th}>Type</th>
              <th className={th}>Items</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((r) => (
              <tr key={r.id} className="border-t border-line">
                <td className={td}>
                  <Link href={`/admin/rfqs/${r.id}`} className="sku font-semibold text-navy hover:underline">
                    {r.reference}
                  </Link>
                </td>
                <td className={td}>{r.company} ({r.country})</td>
                <td className={td}>{r.kind}</td>
                <td className={`${td} tabular-nums`}>{r._count.items}</td>
                <td className={td}>
                  <StatusPill tone={r.status === "NEW" ? "warn" : "info"}>{r.status}</StatusPill>
                </td>
              </tr>
            ))}
            {recent.length === 0 ? (
              <tr>
                <td className={`${td} text-muted`} colSpan={5}>
                  No enquiries yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
