import Link from "next/link";
import { Shield, Mail, Phone, MapPin, Building, Globe, Award, Download } from "lucide-react";

export function Footer() {
  return (
    /* Ocean-dark background = 30% structural element */
    <footer id="about" className="relative w-full border-t border-[#1b4f6e]/30 bg-[#0d2d3f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="#home" className="flex items-center gap-3 group">
              {/* Sky-tinted icon on Ocean background */}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8ecde4]/15 text-[#8ecde4] border border-[#8ecde4]/25">
                <Shield className="h-6 w-6 fill-[#8ecde4]/15" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold tracking-tight text-white text-lg leading-none">
                  HIGH HEALTH <span className="text-[#8ecde4] font-semibold">GLOBAL</span>
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-[#9fcbdb]/60 mt-1">
                  Medical Equipment Export · Rawalpindi, Pakistan
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-[#9fcbdb]/75 leading-relaxed max-w-sm">
              Pakistan&apos;s premier international medical equipment export enterprise.
              Supplying ISO 13485 &amp; CE-certified surgical instruments, OR suites, ICU infrastructure, and hospital furniture to 40+ countries.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-xs text-[#9fcbdb]/70">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#8ecde4] flex-shrink-0 mt-0.5" />
                <span>Export Directorate: The Mall, Saddar, Rawalpindi, Punjab 46000, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#8ecde4] flex-shrink-0" />
                <span>Export Hotline: +92 (51) 111-432-584</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <span>WhatsApp Trade Desk: +92 (300) 555-4321</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#8ecde4] flex-shrink-0" />
                <span>export@highhealthglobal.com · tenders@highhealthglobal.com</span>
              </div>
            </div>
          </div>

          {/* Equipment Lines */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Equipment Lines
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#9fcbdb]/70">
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Surgical &amp; Laparoscopy Sets
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Operating Room &amp; ICU Systems
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Hospital Beds &amp; Ward Furniture
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Autoclaves &amp; CSSD Systems
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Orthopedic Trauma &amp; Implants
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#e8734a] transition-colors">
                  Diagnostic &amp; Ultrasound Units
                </Link>
              </li>
            </ul>
          </div>

          {/* Export Trade Corridors */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Global Corridors
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#9fcbdb]/70">
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  Saudi Arabia &amp; UAE (GCC)
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  United Kingdom &amp; EU
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  Central Asia &amp; CIS States
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  East &amp; Southern Africa
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  Latin America Markets
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors cursor-pointer">
                  Turnkey Hospital Projects
                </span>
              </li>
            </ul>
          </div>

          {/* Accreditations & Compliance */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Trade Compliance
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#9fcbdb]/70">
              <li>
                <span className="hover:text-[#e8734a] transition-colors flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-[#8ecde4]" /> ISO 13485:2016 Certified
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" /> CE Mark Medical Directive
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors flex items-center gap-1.5">
                  <Building className="h-3.5 w-3.5 text-[#8ecde4]" /> DRAP Export License
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-amber-400" /> Rawalpindi Chamber Member
                </span>
              </li>
              <li>
                <span className="hover:text-[#e8734a] transition-colors">
                  Incoterms 2020 Compliant
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#1b4f6e]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9fcbdb]/50">
          <p>
            &copy; 2026 High Health Global. Registered Medical Equipment &amp; Surgical Instruments Exporter (Rawalpindi, Pakistan).
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#e8734a] cursor-pointer transition-colors">Export Terms &amp; Incoterms</span>
            <span className="hover:text-[#e8734a] cursor-pointer transition-colors">Quality Guarantee Policy</span>
            <span className="hover:text-[#e8734a] cursor-pointer transition-colors">Privacy &amp; Data Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
