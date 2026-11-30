"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { Button, LinkButton } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   NAVIGATION COMPONENT
   Premium sticky nav · scroll-aware · editorial style
   ───────────────────────────────────────────────────────────── */

const navLinks = [
  { label: "Products",   href: "/products" },
  { label: "About",      href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Markets",    href: "/markets" },
  { label: "Contact",    href: "/contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center",
          "transition-all duration-300",
          scrolled
            ? "bg-parchment/95 backdrop-blur-sm border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* ── Wordmark ───────────────────────────────────────── */}
          <Link href="/" className="flex flex-col leading-none group" aria-label="High Health Global home">
            <span className="font-serif text-[1.35rem] font-normal tracking-[-0.02em] text-forest transition-colors group-hover:text-champagne-dark">
              High Health Global
            </span>
            <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted mt-0.5">
              Rawalpindi · Pakistan
            </span>
          </Link>

          {/* ── Desktop Nav Links ──────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.1em]",
                  "text-charcoal hover:text-forest",
                  "transition-colors duration-200",
                  "relative after:absolute after:bottom-[-2px] after:left-0",
                  "after:h-[1px] after:w-0 after:bg-champagne",
                  "after:transition-all after:duration-300 hover:after:w-full"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Desktop CTA ────────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-4">
            <LinkButton variant="ghost" size="sm" href="/inquiry">Inquiry</LinkButton>
            <LinkButton variant="primary" size="sm" href="/contact">Get in Touch</LinkButton>
          </div>

          {/* ── Mobile Hamburger ───────────────────────────────── */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-[5px] p-2 group"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className={cn(
              "block h-[1.5px] w-6 bg-charcoal transition-all duration-300",
              menuOpen && "translate-y-[6.5px] rotate-45"
            )} />
            <span className={cn(
              "block h-[1.5px] w-6 bg-charcoal transition-all duration-300",
              menuOpen && "opacity-0"
            )} />
            <span className={cn(
              "block h-[1.5px] w-6 bg-charcoal transition-all duration-300",
              menuOpen && "-translate-y-[6.5px] -rotate-45"
            )} />
          </button>
        </Container>
      </header>

      {/* ── Mobile Menu Overlay ───────────────────────────────── */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-parchment flex flex-col",
          "transition-all duration-500",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex-1 flex flex-col justify-center px-8 gap-2 mt-18">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "font-serif text-[2.25rem] font-normal text-charcoal",
                "border-b border-border py-5 leading-tight",
                "hover:text-forest hover:pl-2 transition-all duration-200",
              )}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="p-8 flex flex-col gap-3 border-t border-border">
          <LinkButton variant="primary" fullWidth size="lg" href="/contact">Get in Touch</LinkButton>
          <LinkButton variant="secondary" fullWidth size="lg" href="/inquiry">Submit Inquiry</LinkButton>
        </div>
      </div>
    </>
  );
}
