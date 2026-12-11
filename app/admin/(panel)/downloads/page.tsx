import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteDownloadAction, toggleDownloadAction } from "@/app/admin/actions";
import { AdminHeading, Panel, StatusPill, td, th } from "@/components/admin/ui";
import { DownloadUploadForm } from "@/components/admin/forms";
import { formatBytes } from "@/lib/utils";

export const metadata = { title: "Downloads" };

const small =
  "rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-navy hover:bg-surface";

export default async function DownloadsAdmin() {
  await requireUser();
  const [downloads, products] = await Promise.all([
    db.download.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: { select: { sku: true } } },
    }),
    db.product.findMany({
      orderBy: { sku: "asc" },
      select: { id: true, sku: true, title: true },
    }),
  ]);

  return (
    <>
      <AdminHeading title="Downloads & resources" />
      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <Panel className="overflow-x-auto p-0">
          <table className="w-full min-w-[34rem]">
            <thead>
              <tr className="bg-surface">
                <th className={th}>Title</th>
                <th className={th}>Type</th>
                <th className={th}>Attached to</th>
                <th className={th}>Status</th>
                <th className={th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {downloads.map((d) => (
                <tr key={d.id} className="border-t border-line">
                  <td className={td}>
                    <a href={d.url} target="_blank" className="font-semibold text-navy hover:underline">
                      {d.title}
                    </a>
                    <div className="text-xs text-muted">{formatBytes(d.size)}</div>
                  </td>
                  <td className={td}>{d.kind.replace("_", " ").toLowerCase()}</td>
                  <td className={`${td} sku`}>{d.product?.sku ?? "Resources page"}</td>
                  <td className={td}>
                    <StatusPill tone={d.isPublished ? "ok" : "off"}>
                      {d.isPublished ? "Published" : "Hidden"}
                    </StatusPill>
                  </td>
                  <td className={td}>
                    <div className="flex gap-1.5">
                      <form action={toggleDownloadAction}>
                        <input type="hidden" name="id" value={d.id} />
                        <button type="submit" className={small}>{d.isPublished ? "Hide" : "Publish"}</button>
                      </form>
                      <form action={deleteDownloadAction}>
                        <input type="hidden" name="id" value={d.id} />
                        <button type="submit" className={`${small} text-danger`}>Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {downloads.length === 0 ? (
                <tr>
                  <td className={`${td} text-muted`} colSpan={5}>No documents uploaded yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </Panel>
        <Panel>
          <h2 className="text-lg">Upload a PDF</h2>
          <p className="mt-1 mb-4 text-xs text-muted">
            Publish only documents explicitly approved by management.
          </p>
          <DownloadUploadForm products={products} />
        </Panel>
      </div>
    </>
  );
}
