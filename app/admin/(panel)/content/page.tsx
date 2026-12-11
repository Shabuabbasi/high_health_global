import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { saveContentAction } from "@/app/admin/actions";
import { CONTENT_DEFAULTS, type ContentField } from "@/lib/content-defaults";
import { AdminHeading, Flash, Panel } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/fields";

export const metadata = { title: "Page content" };

export default async function ContentAdmin({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireUser();
  const { saved } = await searchParams;
  const rows = await db.pageContent.findMany();
  const overrides = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  const groups = new Map<string, [string, ContentField][]>();
  for (const [key, field] of Object.entries(CONTENT_DEFAULTS) as [string, ContentField][]) {
    if (!groups.has(field.group)) groups.set(field.group, []);
    groups.get(field.group)!.push([key, field]);
  }

  return (
    <>
      <AdminHeading title="Page content" />
      <Flash saved={saved === "1"} />
      <p className="mb-6 max-w-2xl text-sm text-muted">
        Edit the copy shown on public pages. Clear a field (or restore the
        default text) to go back to the original wording. Do not add
        certifications, years in business, capacity figures or client names
        unless confirmed in writing.
      </p>
      <form action={saveContentAction} className="space-y-6">
        {[...groups].map(([group, fields]) => (
          <Panel key={group}>
            <h2 className="text-lg">{group}</h2>
            <div className="mt-4 space-y-4">
              {fields.map(([key, f]) =>
                f.multiline ? (
                  <Textarea
                    key={key}
                    name={`c:${key}`}
                    label={f.label}
                    defaultValue={overrides[key] ?? f.value}
                    className="min-h-24"
                  />
                ) : (
                  <Input
                    key={key}
                    name={`c:${key}`}
                    label={f.label}
                    defaultValue={overrides[key] ?? f.value}
                  />
                ),
              )}
            </div>
          </Panel>
        ))}
        <Button type="submit">Save all content</Button>
      </form>
    </>
  );
}
