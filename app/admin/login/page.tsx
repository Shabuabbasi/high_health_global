import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { LoginForm } from "@/components/admin/forms";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface px-4">
      <div className="w-full max-w-sm rounded-lg border border-line bg-white p-6 sm:p-8">
        <Logo />
        <h1 className="mt-6 text-xl">Admin sign in</h1>
        <p className="mt-1 mb-6 text-sm text-muted">
          Authorised High Health Global staff only.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
