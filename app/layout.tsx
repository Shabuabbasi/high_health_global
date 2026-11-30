import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "High Health Global | Certified Medical Equipment & Surgical Export | Pakistan",
  description:
    "High Health Global is Pakistan's premier international medical equipment exporter, headquartered in Rawalpindi. Supplying ISO 13485 & CE certified surgical instruments, OR equipment, hospital furniture, and ICU systems to 40+ countries.",
  keywords: [
    "High Health Global",
    "Pakistan medical equipment export",
    "surgical instruments exporter Pakistan",
    "hospital furniture manufacturer Rawalpindi",
    "operating room equipment export",
    "ISO 13485 medical devices Pakistan",
    "medical tender supplier",
    "CE certified surgical instruments",
    "Rawalpindi medical export",
  ],
  icons: {
    icon: "/shield.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen bg-gradient-to-b from-[#f0f8fb] via-[#eaf4f9] to-[#dff0f7] text-slate-800 antialiased selection:bg-[#1b4f6e]/20 selection:text-[#1b4f6e]">
        {children}
      </body>
    </html>
  );
}
