import type { Metadata } from "next";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/app/admin/actions";
import { Logo } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | HHG Admin" },
  robots: { index: false, follow: false },
};

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/rfqs", label: "RFQ inbox" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/downloads", label: "Downloads" },
  { href: "/admin/content", label: "Page content" },
  { href: "/admin/settings", label: "Settings" },
];

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const nav = [
    ...links,
    ...(user.role === "SUPER_ADMIN" ? [{ href: "/admin/users", label: "Users" }] : []),
    { href: "/admin/account", label: "My account" },
  ];

  return (
    <div className="min-h-dvh bg-surface lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-line bg-white lg:min-h-dvh lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-3 px-4 py-4 lg:block">
          <Link href="/admin" aria-label="Admin dashboard">
            <Logo />
          </Link>
          <p className="hidden pt-4 text-xs text-muted lg:block">
            {user.name}
            <br />
            <span className="sku">{user.email}</span>
          </p>
        </div>
        <nav aria-label="Admin" className="px-2 pb-3 lg:px-3">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {nav.map((l) => (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-navy hover:bg-surface"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="shrink-0">
              <Link
                href="/"
                target="_blank"
                className="block rounded-md px-3 py-2 text-sm text-muted hover:bg-surface"
              >
                View website
              </Link>
            </li>
          </ul>
          <form action={logoutAction} className="mt-2 px-1 lg:mt-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-muted hover:text-danger"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </form>
        </nav>
      </aside>
      <div className="min-w-0 p-4 sm:p-8">{children}</div>
    </div>
  );
}
