import { notFound } from "next/navigation";
import { Paperclip } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { setRfqStatusAction } from "@/app/admin/actions";
import { AdminHeading, Panel, StatusPill, td, th } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { buyerTypeLabel } from "@/lib/buyer";
import { formatBytes } from "@/lib/utils";

export const metadata = { title: "Enquiry" };

const STATUSES = ["NEW", "IN_PROGRESS", "QUOTED", "CLOSED"];

export default async function RfqDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const { id } = await params;
  const r = await db.rfq.findUnique({
    where: { id },
    include: { items: true, attachments: true },
  });
  if (!r) notFound();

  const fields: [string, string | null][] = [
    ["Name", r.fullName],
    ["Company", r.company],
    ["Email", r.email],
    ["Country", r.country],
    ["Buyer type", buyerTypeLabel(r.buyerType)],
    ["Incoterm", r.incoterm],
    ["Currency", r.currency],
    ["Received", r.createdAt.toISOString().slice(0, 16).replace("T", " ") + " UTC"],
  ];

  return (
    <>
      <AdminHeading title={r.reference}>
        <StatusPill tone={r.status === "NEW" ? "warn" : "info"}>{r.status.replace("_", " ")}</StatusPill>
        <StatusPill tone="off">Email {r.emailStatus.toLowerCase()}</StatusPill>
      </AdminHeading>
      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <Panel>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {fields
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-bold tracking-wide text-muted uppercase">{k}</dt>
                    <dd className="text-sm font-semibold text-navy">
                      {k === "Email" ? <a className="hover:underline" href={`mailto:${v}`}>{v}</a> : v}
                    </dd>
                  </div>
                ))}
            </dl>
          </Panel>

          {r.items.length ? (
            <Panel className="overflow-x-auto p-0">
              <table className="w-full min-w-[30rem]">
                <thead>
                  <tr className="bg-surface">
                    <th className={th}>Code</th>
                    <th className={th}>Product</th>
                    <th className={`${th} text-right`}>Qty</th>
                    <th className={th}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {r.items.map((i) => (
                    <tr key={i.id} className="border-t border-line">
                      <td className={`${td} sku`}>{i.sku}</td>
                      <td className={td}>{i.title}</td>
                      <td className={`${td} text-right tabular-nums`}>{i.quantity}</td>
                      <td className={td}>{i.notes ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          ) : null}

          {r.customRequirements || r.message ? (
            <Panel className="space-y-4">
              {r.customRequirements ? (
                <div>
                  <h2 className="text-base">Custom requirements</h2>
                  <p className="mt-1 text-sm whitespace-pre-wrap text-muted">{r.customRequirements}</p>
                </div>
              ) : null}
              {r.message ? (
                <div>
                  <h2 className="text-base">Message</h2>
                  <p className="mt-1 text-sm whitespace-pre-wrap text-muted">{r.message}</p>
                </div>
              ) : null}
            </Panel>
          ) : null}
        </div>

        <div className="space-y-6">
          <Panel>
            <h2 className="text-base">Status</h2>
            <form action={setRfqStatusAction} className="mt-3 flex gap-2">
              <input type="hidden" name="id" value={r.id} />
              <select
                name="status"
                defaultValue={r.status}
                aria-label="Status"
                className="h-10 flex-1 rounded-md border border-line px-2 text-sm"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s.replace("_", " ")}</option>
                ))}
              </select>
              <Button type="submit" size="sm" className="h-10">Update</Button>
            </form>
          </Panel>
          <Panel>
            <h2 className="text-base">Attachments</h2>
            <ul className="mt-3 space-y-2">
              {r.attachments.map((a) => (
                <li key={a.id}>
                  <a
                    href={`/admin/rfqs/${r.id}/attachments/${a.id}`}
                    className="flex items-center gap-2 rounded-md border border-line p-2.5 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    <Paperclip className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate">{a.fileName}</span>
                    <span className="text-xs font-normal text-muted">{formatBytes(a.size)}</span>
                  </a>
                </li>
              ))}
              {r.attachments.length === 0 ? <li className="text-sm text-muted">None</li> : null}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
