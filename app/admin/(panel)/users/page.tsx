import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteUserAction } from "@/app/admin/actions";
import { AdminHeading, Flash, Panel, StatusPill, td, th } from "@/components/admin/ui";
import { UserForm } from "@/components/admin/forms";

export const metadata = { title: "Users" };

export default async function UsersAdmin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const me = await requireUser("SUPER_ADMIN");
  const { error } = await searchParams;
  const users = await db.user.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <>
      <AdminHeading title="Users & roles" />
      <Flash error={error === "self" ? "You cannot delete your own account." : null} />
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <Panel className="overflow-x-auto p-0">
          <table className="w-full min-w-[28rem]">
            <thead>
              <tr className="bg-surface">
                <th className={th}>Name</th>
                <th className={th}>Email</th>
                <th className={th}>Role</th>
                <th className={th}></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-line">
                  <td className={td}>{u.name}</td>
                  <td className={`${td} sku`}>{u.email}</td>
                  <td className={td}>
                    <StatusPill tone={u.role === "SUPER_ADMIN" ? "info" : "off"}>
                      {u.role === "SUPER_ADMIN" ? "Super admin" : "Editor"}
                    </StatusPill>
                  </td>
                  <td className={td}>
                    {u.id !== me.id ? (
                      <form action={deleteUserAction}>
                        <input type="hidden" name="id" value={u.id} />
                        <button className="rounded-md border border-line px-2.5 py-1 text-xs font-semibold text-danger hover:bg-surface">Remove</button>
                      </form>
                    ) : (
                      <span className="text-xs text-muted">You</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel>
          <h2 className="text-lg">Add user</h2>
          <div className="mt-4">
            <UserForm />
          </div>
        </Panel>
      </div>
    </>
  );
}
