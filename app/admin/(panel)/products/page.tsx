import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import {
  duplicateProductAction,
  moveProductAction,
  toggleProductAction,
} from "@/app/admin/actions";
import { AdminHeading, Panel, StatusPill, td, th } from "@/components/admin/ui";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Products" };

const small =
  "rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-navy hover:bg-surface";

export default async function ProductsAdmin() {
  await requireUser();
  const departments = await db.department.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      products: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        include: { category: true },
      },
    },
  });

  return (
    <>
      <AdminHeading title="Products">
        <ButtonLink href="/admin/products/new" size="sm">
          Add product
        </ButtonLink>
      </AdminHeading>
      <div className="space-y-6">
        {departments.map((d) => (
          <Panel key={d.id} className="overflow-x-auto p-0">
            <div className="border-b border-line px-5 py-4">
              <h2 className="text-lg">
                {d.name} <span className="text-sm font-normal text-muted">({d.products.length})</span>
              </h2>
            </div>
            <table className="w-full min-w-[40rem]">
              <thead>
                <tr className="bg-surface">
                  <th className={th}>Order</th>
                  <th className={th}>Code</th>
                  <th className={th}>Title</th>
                  <th className={th}>Sub-category</th>
                  <th className={th}>Status</th>
                  <th className={th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {d.products.map((p, i) => (
                  <tr key={p.id} className="border-t border-line">
                    <td className={td}>
                      <div className="flex gap-1">
                        <form action={moveProductAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <input type="hidden" name="dir" value="up" />
                          <button type="submit" disabled={i === 0} aria-label={`Move ${p.title} up`} className={`${small} disabled:opacity-30`}>
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                        </form>
                        <form action={moveProductAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <input type="hidden" name="dir" value="down" />
                          <button type="submit" disabled={i === d.products.length - 1} aria-label={`Move ${p.title} down`} className={`${small} disabled:opacity-30`}>
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                    </td>
                    <td className={`${td} sku`}>{p.sku}</td>
                    <td className={td}>
                      <Link href={`/admin/products/${p.id}`} className="font-semibold text-navy hover:underline">
                        {p.title}
                      </Link>
                    </td>
                    <td className={td}>{p.category?.name ?? "-"}</td>
                    <td className={td}>
                      <div className="flex flex-wrap gap-1">
                        <StatusPill tone={p.isActive ? "ok" : "off"}>{p.isActive ? "Visible" : "Hidden"}</StatusPill>
                        {p.specsVerified ? <StatusPill tone="info">Specs verified</StatusPill> : null}
                        {p.isFeatured ? <StatusPill tone="info">Featured</StatusPill> : null}
                      </div>
                    </td>
                    <td className={td}>
                      <div className="flex flex-wrap gap-1.5">
                        <Link href={`/admin/products/${p.id}`} className={small}>
                          Edit
                        </Link>
                        <form action={duplicateProductAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <button type="submit" className={small}>Duplicate</button>
                        </form>
                        <form action={toggleProductAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <button type="submit" className={small}>
                            {p.isActive ? "Deactivate" : "Activate"}
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        ))}
      </div>
    </>
  );
}
