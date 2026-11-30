import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SurgicalMarketplace } from "@/components/SurgicalMarketplace";
import { ServicesGrid } from "@/components/ServicesGrid";
import { TurnkeySolutions } from "@/components/TurnkeySolutions";
import { ExportShowcase } from "@/components/ExportShowcase";
import { GlobalLogistics } from "@/components/GlobalLogistics";
import { RfqEngine } from "@/components/RfqEngine";
import { Footer } from "@/components/Footer";
import {
  Building2,
  Globe2,
  ShieldCheck,
  Award,
  Boxes,
} from "lucide-react";

export default function Home() {
  const globalInstitutions = [
    { name: "GCC Ministries of Health (KSA / UAE / Qatar)", icon: Globe2 },
    { name: "European Medical Device Distributors Network", icon: ShieldCheck },
    { name: "African Hospital Development Consortium", icon: Building2 },
    { name: "Central Asian Healthcare Procurement Group", icon: Boxes },
    { name: "International Red Cross & NGO Relief Supply", icon: Award },
  ];

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-[#1b4f6e]/20 selection:text-[#1b4f6e] overflow-x-hidden">
      {/* 1. Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero */}
        <Hero />

        {/* 3. Surgical Marketplace */}
        <SurgicalMarketplace />

        {/* 4. Equipment Categories */}
        <ServicesGrid />

        {/* 5. Turnkey Solutions */}
        <TurnkeySolutions />

        {/* 6. Export Showcase */}
        <ExportShowcase />

        {/* 7. Global Logistics */}
        <GlobalLogistics />

        {/* 8. RFQ Engine */}
        <RfqEngine />

        {/* 9. Institutional Trust Strip — Ocean dark background */}
        <section className="py-16 w-full border-t border-[#1b4f6e]/20 bg-gradient-to-r from-[#eaf4f9]/60 via-white to-[#eaf4f9]/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
              Supplying Government Health Authorities, Hospital Groups &amp; Global Distributors Worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-80">
              {globalInstitutions.map((inst) => {
                const Icon = inst.icon;
                return (
                  <div
                    key={inst.name}
                    className="flex items-center gap-2.5 text-slate-700 hover:text-[#1b4f6e] transition-colors"
                  >
                    {/* Ocean icons */}
                    <Icon className="h-6 w-6 text-[#1b4f6e]" />
                    <span className="text-sm font-semibold tracking-tight">{inst.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
