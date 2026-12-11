import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { AdminHeading, Panel, StatusPill, td, th } from "@/components/admin/ui";
import { buyerTypeLabel } from "@/lib/buyer";

export const metadata = { title: "RFQ inbox" };

export default async function RfqInbox() {
  await requireUser();
  const rfqs = await db.rfq.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { _count: { select: { items: true, attachments: true } } },
  });

  return (
    <>
      <AdminHeading title="RFQ & enquiry inbox" />
      <Panel className="overflow-x-auto p-0">
        <table className="w-full min-w-[44rem]">
          <thead>
            <tr className="bg-surface">
              <th className={th}>Received</th>
              <th className={th}>Reference</th>
              <th className={th}>Buyer</th>
              <th className={th}>Type</th>
              <th className={th}>Items</th>
              <th className={th}>Email</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rfqs.map((r) => (
              <tr key={r.id} className="border-t border-line">
                <td className={`${td} whitespace-nowrap text-muted`}>
                  {r.createdAt.toISOString().slice(0, 16).replace("T", " ")}
                </td>
                <td className={td}>
                  <Link href={`/admin/rfqs/${r.id}`} className="sku font-semibold text-navy hover:underline">
                    {r.reference}
                  </Link>
                </td>
                <td className={td}>
                  {r.company}
                  <div className="text-xs text-muted">{r.fullName}, {r.country} - {buyerTypeLabel(r.buyerType)}</div>
                </td>
                <td className={td}>{r.kind}</td>
                <td className={`${td} tabular-nums`}>
                  {r._count.items}
                  {r._count.attachments ? ` (+${r._count.attachments} file)` : ""}
                </td>
                <td className={td}>
                  <StatusPill tone={r.emailStatus === "SENT" ? "ok" : r.emailStatus === "FAILED" ? "warn" : "off"}>
                    {r.emailStatus.toLowerCase()}
                  </StatusPill>
                </td>
                <td className={td}>
                  <StatusPill tone={r.status === "NEW" ? "warn" : "info"}>{r.status.replace("_", " ")}</StatusPill>
                </td>
              </tr>
            ))}
            {rfqs.length === 0 ? (
              <tr>
                <td className={`${td} text-muted`} colSpan={7}>No enquiries yet.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
