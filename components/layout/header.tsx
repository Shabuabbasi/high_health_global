"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as m from "motion/react-m";
import {
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "motion/react";
import { ChevronDown, Menu, ShoppingBasket, X } from "lucide-react";
import { NAV, type NavItem } from "@/lib/site";
import { basket, useBasketCount } from "@/lib/basket-store";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { duration, ease, spring } from "@/components/motion/tokens";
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
        "inline-flex h-11 items-center gap-2 rounded-md bg-teal px-3.5 text-sm font-semibold text-navy-900 transition-[background-color,box-shadow,scale] duration-200 ease-out-soft hover:bg-[#2bbcd0] hover:shadow-[0_8px_18px_-8px_rgb(18_169_190/0.65)] dark:hover:bg-[#e4c04a] dark:hover:shadow-[0_8px_18px_-8px_rgb(212_175_55/0.55)] motion-safe:active:scale-[0.97] sm:px-4",
        className,
      )}
    >
      <ShoppingBasket className="h-[18px] w-[18px]" aria-hidden="true" />
      <span className="hidden sm:inline">RFQ Basket</span>
      <span
        className="relative inline-flex h-5 min-w-6 items-center justify-center overflow-hidden rounded-full bg-navy px-1.5 text-xs font-bold text-white tabular-nums"
        aria-hidden="true"
      >
        {/* The count rolls up/down when the basket changes. */}
        <AnimatePresence initial={false} mode="popLayout">
          <m.span
            key={count}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: duration.fast, ease: ease.out }}
          >
            {count}
          </m.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: -6, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: duration.fast, ease: ease.out },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: duration.micro, ease: ease.in },
  },
};

function DesktopNavItem({
  item,
  active,
  hovered,
  open,
  onEnter,
  onLeave,
  onClose,
}: {
  item: NavItem;
  active: boolean;
  hovered: boolean;
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onClose: () => void;
}) {
  return (
    <li
      className="relative"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onLeave();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      {hovered ? (
        <m.span
          layoutId="nav-hover"
          aria-hidden="true"
          className="absolute inset-0 rounded-md bg-surface dark:bg-elevated"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...spring.snappy }}
        />
      ) : null}
      {active ? (
        <m.span
          layoutId="nav-active"
          aria-hidden="true"
          className="absolute inset-x-3 -bottom-4 h-[2px] rounded-full bg-teal"
          transition={{ ...spring.soft }}
        />
      ) : null}
      <Link
        href={item.href}
        onClick={onClose}
        aria-current={active ? "page" : undefined}
        aria-haspopup={item.children ? "true" : undefined}
        aria-expanded={item.children ? open : undefined}
        className={cn(
          "relative inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-semibold text-navy transition-colors duration-150",
          active && "text-teal-700",
        )}
      >
        {item.label}
        {item.children ? (
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-muted transition-transform duration-200 ease-out-soft",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        ) : null}
      </Link>
      <AnimatePresence>
        {item.children && open ? (
          <m.div
            key="dropdown"
            className="absolute left-0 top-full z-50 origin-top-left pt-1"
            variants={dropdownVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <ul className="min-w-56 rounded-md border border-line bg-white p-1.5 shadow-lg">
              {item.children.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    onClick={onClose}
                    className="block rounded px-3 py-2 text-sm font-medium text-navy transition-[background-color,padding] duration-150 hover:bg-surface hover:pl-4"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

const mobileList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.06 } },
};
const mobileItem: Variants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.out },
  },
};

function MobileNavItem({
  item,
  active,
  pathname,
}: {
  item: NavItem;
  active: boolean;
  pathname: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `mobile-sub-${item.label.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <m.li variants={mobileItem}>
      {item.children ? (
        <>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((v) => !v)}
            className={cn(
              "flex w-full items-center justify-between py-3.5 text-left text-base font-semibold",
              active ? "text-teal-700" : "text-navy",
            )}
          >
            {item.label}
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted transition-transform duration-200 ease-out-soft",
                expanded && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
          <AnimatePresence initial={false}>
            {expanded ? (
              <m.ul
                id={panelId}
                key="panel"
                className="overflow-hidden pl-3"
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: "auto",
                  opacity: 1,
                  transition: { duration: duration.base, ease: ease.out },
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: duration.fast, ease: ease.in },
                }}
              >
                {item.children.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className={cn(
                        "block rounded px-2 py-2.5 text-[0.9375rem] transition-colors",
                        c.href.split("#")[0] === pathname && !c.href.includes("#")
                          ? "font-semibold text-teal-700"
                          : "text-muted hover:text-navy",
                      )}
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
                <li aria-hidden="true" className="h-2" />
              </m.ul>
            ) : null}
          </AnimatePresence>
        </>
      ) : (
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "block py-3.5 text-base font-semibold",
            active ? "text-teal-700" : "text-navy",
          )}
        >
          {item.label}
        </Link>
      )}
    </m.li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  // Menu closes automatically when the route changes.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const menuOpen = openFor === pathname;

  const [hovered, setHovered] = useState<string | null>(null);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  function enter(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setHovered(label);
    setDropdown(label);
  }
  function leave() {
    // Short grace period so the pointer can cross the gap to the dropdown.
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setHovered(null);
      setDropdown(null);
    }, 120);
  }
  function closeNow() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setHovered(null);
    setDropdown(null);
  }

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-40 border-b bg-page/95 backdrop-blur transition-[border-color,box-shadow,background-color] duration-300 supports-[backdrop-filter]:bg-page/85",
        scrolled
          ? "border-line shadow-[0_6px_20px_-14px_rgb(11_40_80/0.35)] dark:shadow-[0_6px_20px_-14px_rgb(212_175_55/0.2)]"
          : "border-line shadow-none",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href="/" aria-label="High Health Global home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((item) => (
              <DesktopNavItem
                key={item.label}
                item={item}
                active={isActive(pathname, item.href)}
                hovered={hovered === item.label}
                open={dropdown === item.label}
                onEnter={() => enter(item.label)}
                onLeave={leave}
                onClose={closeNow}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <RfqBasketButton />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy transition-[background-color,scale] duration-150 hover:bg-surface motion-safe:active:scale-95 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setOpenFor(menuOpen ? null : pathname)}
          >
            <AnimatePresence initial={false} mode="wait">
              <m.span
                key={menuOpen ? "close" : "open"}
                className="inline-flex"
                initial={{ rotate: -80, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 80, opacity: 0 }}
                transition={{ duration: duration.micro, ease: ease.out }}
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <m.nav
            key="mobile-nav"
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-elevated shadow-lg lg:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              transition: { duration: duration.base, ease: ease.out },
            }}
            exit={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              transition: { duration: duration.fast, ease: ease.in },
            }}
          >
            <m.ul
              className="mx-auto max-w-7xl divide-y divide-line px-4 sm:px-6"
              variants={mobileList}
              initial="hidden"
              animate="show"
            >
              {NAV.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  active={isActive(pathname, item.href)}
                  pathname={pathname}
                />
              ))}
            </m.ul>
          </m.nav>
        ) : null}
      </AnimatePresence>

      <ScrollProgress className="absolute inset-x-0 top-0 h-0.5 bg-teal" />
    </header>
  );
}
