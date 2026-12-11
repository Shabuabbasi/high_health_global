import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { AdminHeading, Panel } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/forms";

export const metadata = { title: "Add product" };

export default async function NewProduct() {
  await requireUser();
  const departments = await db.department.findMany({
    orderBy: { sortOrder: "asc" },
    include: { categories: { orderBy: { sortOrder: "asc" } } },
  });
  return (
    <>
      <AdminHeading title="Add product" />
      <Panel className="max-w-4xl">
        <ProductForm
          product={{ isActive: true }}
          departments={departments.map((d) => ({
            id: d.id,
            name: d.name,
            categories: d.categories.map((c) => ({ id: c.id, name: c.name })),
          }))}
        />
      </Panel>
    </>
  );
}
