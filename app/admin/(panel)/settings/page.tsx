import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import {
  deleteBannerAction,
  saveBannerAction,
  saveSettingsAction,
  toggleBannerAction,
} from "@/app/admin/actions";
import { AdminHeading, Flash, Panel, StatusPill } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/fields";

export const metadata = { title: "Settings" };

export default async function SettingsAdmin({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireUser();
  const { saved } = await searchParams;
  const [s, banners] = await Promise.all([
    db.siteSettings.findUnique({ where: { id: 1 } }),
    db.banner.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <>
      <AdminHeading title="Site settings" />
      <Flash saved={saved === "1"} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <form action={saveSettingsAction} className="space-y-4">
            <h2 className="text-lg">Contact details</h2>
            <Input name="salesEmail" type="email" label="Sales / RFQ email" defaultValue={s?.salesEmail} hint="Used when RFQ_TO_EMAIL is not set in the environment." />
            <Input name="phone" label="Phone" defaultValue={s?.phone} />
            <Input name="whatsapp" label="WhatsApp business number" defaultValue={s?.whatsapp} hint="International format, e.g. +92 300 0000000. Enables the click-to-chat button." />
            <Textarea name="address" label="Registered address" defaultValue={s?.address} className="min-h-20" />
            <label className="flex items-center gap-2 text-sm font-semibold text-navy">
              <input type="checkbox" name="addressPublished" defaultChecked={s?.addressPublished} className="h-4 w-4 accent-teal" />
              Publish address on website (after approval)
            </label>
            <Input name="mapEmbedUrl" label="Google Maps embed URL" defaultValue={s?.mapEmbedUrl} hint="Must start with https://www.google.com/maps/embed. Shown only when the address is published." />

            <h2 className="pt-4 text-lg">Certifications</h2>
            <p className="text-sm text-muted">
              Keep this off until certificate status, legal entity name, scope
              and validity dates are confirmed in writing.
            </p>
            <label className="flex items-center gap-2 text-sm font-semibold text-navy">
              <input type="checkbox" name="certificationsPublished" defaultChecked={s?.certificationsPublished} className="h-4 w-4 accent-teal" />
              Show certification statement on Quality page
            </label>
            <Textarea name="certificationsNote" label="Certification statement" defaultValue={s?.certificationsNote} hint="Exact wording, including scope and validity." />
            <Button type="submit">Save settings</Button>
          </form>
        </Panel>

        <Panel>
          <h2 className="text-lg">Announcement banner</h2>
          <p className="mt-1 text-sm text-muted">
            The first active banner appears above the header on every page.
          </p>
          <ul className="mt-4 divide-y divide-line">
            {banners.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0 text-sm">
                  <p className="font-semibold text-navy">{b.text}</p>
                  {b.linkHref ? <p className="text-xs text-muted">{b.linkLabel}: {b.linkHref}</p> : null}
                </div>
                <div className="flex items-center gap-2">
                  <StatusPill tone={b.isActive ? "ok" : "off"}>{b.isActive ? "Active" : "Off"}</StatusPill>
                  <form action={toggleBannerAction}>
                    <input type="hidden" name="id" value={b.id} />
                    <button className="rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-navy hover:bg-surface">Toggle</button>
                  </form>
                  <form action={deleteBannerAction}>
                    <input type="hidden" name="id" value={b.id} />
                    <button className="rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-danger hover:bg-surface">Delete</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
          <form action={saveBannerAction} className="mt-4 space-y-3 border-t border-line pt-4">
            <Input name="text" label="Banner text" required maxLength={200} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input name="linkLabel" label="Link label" />
              <Input name="linkHref" label="Link URL or path" placeholder="/rfq" />
            </div>
            <Button type="submit" size="sm">Add banner</Button>
          </form>
        </Panel>
      </div>
    </>
  );
}
