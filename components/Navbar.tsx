"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Shield,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  ArrowRight,
  Sparkles,
  FileSpreadsheet,
  CheckCircle2,
  Stethoscope,
  Scissors,
  Building2,
  Phone,
  Mail,
  FileText,
} from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      {/* Floating Pill Navbar — Sky background, Ocean structure */}
      <nav
        ref={navRef}
        aria-label="Primary"
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 pl-4 pr-2 sm:pl-6 sm:pr-3 rounded-full transition-all duration-300 ${
          isScrolled
            ? "h-16 bg-[#f0f8fb]/96 backdrop-blur-2xl border border-[#9fcbdb]/60 shadow-[0_12px_40px_rgba(27,79,110,0.10)]"
            : "h-16 sm:h-[4.5rem] bg-[#f0f8fb]/88 backdrop-blur-xl border border-[#bde2ef]/50 shadow-[0_8px_30px_rgba(27,79,110,0.06)]"
        }`}
      >
        {/* Brand Logo & Name */}
        <Link
          href="#home"
          className="flex shrink-0 items-center gap-2.5 rounded-full group py-1"
          onClick={() => setOpenDropdown(null)}
        >
          {/* Ocean icon container */}
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#1b4f6e]/12 text-[#1b4f6e] border border-[#1b4f6e]/22 transition-transform duration-300 group-hover:scale-105 shadow-xs">
            <Shield className="h-5 w-5 sm:h-6 sm:w-6 fill-[#1b4f6e]/15" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[1.1rem] sm:text-[1.2rem] font-bold tracking-tight text-slate-900 group-hover:text-[#1b4f6e] transition-colors leading-none">
              High Health <span className="text-[#1b4f6e]">Global</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Medical Equipment &amp; Surgical Tools
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <ul className="hidden items-center gap-1 lg:flex text-[0.92rem] font-medium text-slate-600">
          <li>
            <Link
              href="#home"
              className="rounded-full px-3.5 py-2 hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70 transition-colors"
            >
              Home
            </Link>
          </li>

          {/* About Dropdown */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("about")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer ${
                openDropdown === "about"
                  ? "text-[#1b4f6e] bg-[#dff0f7]"
                  : "hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70"
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "about" && (
              <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-[#f0f8fb]/98 backdrop-blur-2xl border border-[#9fcbdb]/50 shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <Link
                  href="#home"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#dff0f7]/80 transition-colors"
                >
                  <Building2 className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Company Overview</p>
                    <p className="text-[11px] text-slate-500">Rawalpindi HQ &amp; 40+ export corridors</p>
                  </div>
                </Link>
                <Link
                  href="#export"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#dff0f7]/80 transition-colors"
                >
                  <Sparkles className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Precision Metallurgy</p>
                    <p className="text-[11px] text-slate-500">AISI 420 German surgical stainless steel</p>
                  </div>
                </Link>
              </div>
            )}
          </li>

          {/* Products Dropdown */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("products")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer ${
                openDropdown === "products"
                  ? "text-[#1b4f6e] bg-[#dff0f7]"
                  : "hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70"
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === "products" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "products" && (
              <div className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-[#f0f8fb]/98 backdrop-blur-2xl border border-[#9fcbdb]/50 shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <Link
                  href="#marketplace"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#dff0f7]/80 transition-colors"
                >
                  <Scissors className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Surgical Instruments</p>
                    <p className="text-[11px] text-slate-500">TC Scissors, scalpels, bone rongeurs &amp; clamps</p>
                  </div>
                </Link>
                <Link
                  href="#products"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#dff0f7]/80 transition-colors"
                >
                  <Stethoscope className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Equipment Portfolio</p>
                    <p className="text-[11px] text-slate-500">Operating room suites, autoclaves &amp; diagnostics</p>
                  </div>
                </Link>
                <Link
                  href="#solutions"
                  onClick={() => setOpenDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#dff0f7]/80 transition-colors"
                >
                  <Building2 className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Turnkey Hospital Outfitting</p>
                    <p className="text-[11px] text-slate-500">ICU, CSSD &amp; emergency ward configurations</p>
                  </div>
                </Link>
              </div>
            )}
          </li>

          {/* Quality & Certifications */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("quality")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors cursor-pointer ${
                openDropdown === "quality"
                  ? "text-[#1b4f6e] bg-[#dff0f7]"
                  : "hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70"
              }`}
            >
              <span>Quality</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === "quality" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "quality" && (
              <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-[#f0f8fb]/98 backdrop-blur-2xl border border-[#9fcbdb]/50 shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-2.5 flex items-start gap-3 rounded-xl">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">ISO 13485:2016 Certified</p>
                    <p className="text-[11px] text-slate-500">Medical Devices QMS audited facility</p>
                  </div>
                </div>
                <div className="p-2.5 flex items-start gap-3 rounded-xl">
                  <CheckCircle2 className="h-5 w-5 text-[#1b4f6e] mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">CE &amp; DRAP Registered</p>
                    <p className="text-[11px] text-slate-500">Conformity with DRAP act &amp; EU directives</p>
                  </div>
                </div>
              </div>
            )}
          </li>

          <li>
            <Link
              href="#logistics"
              className="rounded-full px-3.5 py-2 hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70 transition-colors"
            >
              Logistics
            </Link>
          </li>

          <li>
            <Link
              href="#rfq"
              className="rounded-full px-3.5 py-2 hover:text-[#1b4f6e] hover:bg-[#dff0f7]/70 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Controls: Theme Toggle + "Get a quote" Coral Button + Hamburger */}
        <div className="flex items-center gap-2">
          {/* Theme Pill */}
          <div
            role="radiogroup"
            aria-label="Colour theme"
            className="hidden sm:inline-flex items-center gap-0.5 rounded-full bg-[#dff0f7]/80 p-1 border border-[#9fcbdb]/50"
          >
            <button
              type="button"
              role="radio"
              aria-checked={theme === "light"}
              onClick={() => setTheme("light")}
              title="Light theme"
              className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-all ${
                theme === "light"
                  ? "bg-white text-[#1b4f6e] shadow-xs"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span className="sr-only">Light</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={theme === "dark"}
              onClick={() => setTheme("dark")}
              title="Dark theme"
              className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium transition-all ${
                theme === "dark"
                  ? "bg-[#0d2d3f] text-[#8ecde4] shadow-xs"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span className="sr-only">Dark</span>
            </button>
          </div>

          {/* "Get a quote" — Coral accent CTA */}
          <a
            href="#rfq"
            className="relative inline-flex select-none items-center justify-center rounded-full font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] h-10 px-5 sm:px-6 text-xs sm:text-sm gap-2 bg-[#e05c35] hover:bg-[#cc4a28] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.20),0_8px_20px_-6px_rgba(224,92,53,0.50)] hover:shadow-[0_10px_25px_-5px_rgba(224,92,53,0.60)] hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Get a quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1b4f6e] hover:bg-[#dff0f7] lg:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation — Ocean structure, Sky background */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-7xl rounded-3xl bg-[#f0f8fb]/97 backdrop-blur-2xl border border-[#9fcbdb]/50 shadow-2xl p-6 animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col gap-4 text-sm font-semibold text-slate-700">
            <Link
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Home
            </Link>
            <Link
              href="#marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Surgical Marketplace
            </Link>
            <Link
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Equipment Portfolio
            </Link>
            <Link
              href="#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Turnkey Projects
            </Link>
            <Link
              href="#logistics"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Global Logistics
            </Link>
            <Link
              href="#rfq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-xl hover:bg-[#dff0f7] hover:text-[#1b4f6e]"
            >
              Contact &amp; RFQ
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-[#9fcbdb]/40 flex flex-col gap-3">
            {/* Coral CTA in mobile menu */}
            <a
              href="#rfq"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-full bg-[#e05c35] hover:bg-[#cc4a28] text-white font-semibold text-sm shadow-md transition-colors"
            >
              <span>Get a quote</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <div className="flex items-center justify-between text-xs text-slate-500 px-2 pt-1">
              <span>Rawalpindi Export HQ</span>
              <span>ISO 13485 &amp; CE</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
