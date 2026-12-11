"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ShoppingBasket, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { basket, useBasketCount } from "@/lib/basket-store";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  const path = href.split("#")[0];
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function RfqBasketButton({ className }: { className?: string }) {
  const count = useBasketCount();
  return (
    <button
      type="button"
      onClick={() => basket.openDrawer()}
      aria-label={`Open RFQ basket, ${count} ${count === 1 ? "item" : "items"}`}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-md bg-teal px-3.5 text-sm font-semibold text-navy transition-colors hover:bg-[#2bbcd0] sm:px-4",
        className,
      )}
    >
      <ShoppingBasket className="h-[18px] w-[18px]" aria-hidden="true" />
      <span className="hidden sm:inline">RFQ Basket</span>
      <span
        className="inline-flex min-w-6 items-center justify-center rounded-full bg-navy px-1.5 text-xs font-bold text-white tabular-nums"
        aria-hidden="true"
      >
        {count}
      </span>
    </button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  // Menu closes automatically when the route changes.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const menuOpen = openFor === pathname;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href="/" aria-label="High Health Global home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  aria-current={
                    isActive(pathname, item.href) ? "page" : undefined
                  }
                  className={cn(
                    "inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-semibold text-navy transition-colors hover:bg-surface",
                    isActive(pathname, item.href) &&
                      "text-teal-700 underline decoration-teal decoration-2 underline-offset-[10px]",
                  )}
                >
                  {item.label}
                  {item.children ? (
                    <ChevronDown
                      className="h-3.5 w-3.5 text-muted transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute left-0 top-full z-50 pt-1 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-56 rounded-md border border-line bg-white p-1.5 shadow-lg">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded px-3 py-2 text-sm font-medium text-navy hover:bg-surface"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <RfqBasketButton />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy hover:bg-surface lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setOpenFor(menuOpen ? null : pathname)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <ul className="mx-auto max-w-7xl divide-y divide-line px-4 sm:px-6">
            {NAV.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-base font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown
                        className="h-4 w-4 text-muted transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="pb-3 pl-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded px-2 py-2.5 text-[0.9375rem] text-muted hover:text-navy"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-3.5 text-base font-semibold text-navy"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
