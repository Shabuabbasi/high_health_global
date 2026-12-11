import { ArrowDown, ArrowUp } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import {
  deleteCategoryAction,
  moveCategoryAction,
  saveCategoryAction,
  saveDepartmentAction,
} from "@/app/admin/actions";
import { AdminHeading, Flash, Panel } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/fields";

export const metadata = { title: "Categories" };

const small =
  "rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-navy hover:bg-surface";

export default async function CategoriesAdmin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireUser();
  const { error } = await searchParams;
  const departments = await db.department.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      categories: {
        orderBy: { sortOrder: "asc" },
        include: { _count: { select: { products: true } } },
      },
    },
  });

  return (
    <>
      <AdminHeading title="Departments & sub-categories" />
      <Flash
        error={
          error === "in-use"
            ? "That sub-category still has products. Move or hide them first."
            : null
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {departments.map((d) => (
          <Panel key={d.id}>
            <form action={saveDepartmentAction} className="space-y-3">
              <input type="hidden" name="id" value={d.id} />
              <Input name="name" label="Department name" required defaultValue={d.name} />
              <Input name="description" label="Description" defaultValue={d.description} />
              <label className="flex items-center gap-2 text-sm font-semibold text-navy">
                <input type="checkbox" name="isActive" defaultChecked={d.isActive} className="h-4 w-4 accent-teal" />
                Visible on website
              </label>
              <Button type="submit" size="sm">Save department</Button>
            </form>

            <h3 className="mt-8 text-base">Sub-categories</h3>
            <ul className="mt-3 divide-y divide-line">
              {d.categories.map((c, i) => (
                <li key={c.id} className="flex flex-wrap items-center gap-2 py-2.5">
                  <form action={saveCategoryAction} className="flex flex-1 flex-wrap items-center gap-2">
                    <input type="hidden" name="id" value={c.id} />
                    <input type="hidden" name="departmentId" value={d.id} />
                    <input
                      name="name"
                      defaultValue={c.name}
                      aria-label={`Name of ${c.name}`}
                      required
                      className="h-9 min-w-40 flex-1 rounded-md border border-line px-2 text-sm"
                    />
                    <label className="flex items-center gap-1.5 text-xs text-muted">
                      <input type="checkbox" name="isActive" defaultChecked={c.isActive} className="accent-teal" />
                      Visible
                    </label>
                    <span className="text-xs text-muted tabular-nums">{c._count.products} products</span>
                    <button type="submit" className={small}>Save</button>
                  </form>
                  <div className="flex gap-1">
                    <form action={moveCategoryAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="dir" value="up" />
                      <button type="submit" disabled={i === 0} aria-label={`Move ${c.name} up`} className={`${small} disabled:opacity-30`}>
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                    </form>
                    <form action={moveCategoryAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="dir" value="down" />
                      <button type="submit" disabled={i === d.categories.length - 1} aria-label={`Move ${c.name} down`} className={`${small} disabled:opacity-30`}>
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </form>
                    <form action={deleteCategoryAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <button type="submit" className={`${small} text-danger`}>Delete</button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>

            <form action={saveCategoryAction} className="mt-4 flex items-end gap-2 border-t border-line pt-4">
              <input type="hidden" name="departmentId" value={d.id} />
              <Input name="name" label="New sub-category" required fieldClassName="flex-1" />
              <Button type="submit" size="md">Add</Button>
            </form>
          </Panel>
        ))}
      </div>

      <Panel className="mt-6 max-w-xl">
        <h2 className="text-lg">Add department</h2>
        <form action={saveDepartmentAction} className="mt-3 space-y-3">
          <Input name="name" label="Department name" required />
          <Input name="description" label="Description" />
          <input type="hidden" name="isActive" value="on" />
          <Button type="submit" size="sm">Add department</Button>
        </form>
      </Panel>
    </>
  );
}
