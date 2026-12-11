import { requireUser } from "@/lib/auth";
import { AdminHeading, Panel } from "@/components/admin/ui";
import { PasswordForm } from "@/components/admin/forms";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  await requireUser();
  return (
    <>
      <AdminHeading title="My account" />
      <Panel className="max-w-md">
        <h2 className="text-lg">Change password</h2>
        <div className="mt-4">
          <PasswordForm />
        </div>
      </Panel>
    </>
  );
}
