import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   GLOBAL MARKETS SECTION — World region highlights
   ───────────────────────────────────────────────────────────── */

const regions = [
  {
    region: "Middle East",
    countries: "UAE · Saudi Arabia · Qatar · Kuwait · Bahrain · Oman · Iraq · Jordan",
    focus: "Hospital infrastructure & surgical instruments",
  },
  {
    region: "Africa",
    countries: "Nigeria · Kenya · Ghana · Tanzania · Ethiopia · South Africa · Sudan",
    focus: "WHO-compliant consumables & diagnostics",
  },
  {
    region: "Central Asia",
    countries: "Kazakhstan · Uzbekistan · Kyrgyzstan · Tajikistan · Azerbaijan",
    focus: "Orthopaedic implants & sterilization",
  },
  {
    region: "South Asia",
    countries: "Bangladesh · Sri Lanka · Nepal · Afghanistan · Maldives",
    focus: "Full-range hospital supply programmes",
  },
  {
    region: "Europe",
    countries: "Germany · Poland · Ukraine · Romania · Czech Republic · Hungary",
    focus: "CE-marked devices & OEM supply",
  },
  {
    region: "Americas",
    countries: "USA · Canada · Brazil · Colombia · Chile · Mexico",
    focus: "FDA-listed products & regulatory consulting",
  },
];

export function MarketsSection() {
  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-forest">
      <Container>
        {/* Header */}
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 md:col-span-7">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-sage mb-5">
              Global Reach
            </p>
            <h2
              className="font-serif font-normal text-parchment leading-[1.1] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2rem,4vw,3.25rem)" }}
            >
              40+ countries.<br />
              <em className="text-champagne">One reliable partner.</em>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 flex items-end">
            <p className="font-sans text-[0.9375rem] text-parchment/60 leading-relaxed">
              From Asia to the Americas, our export network is built on
              government tenders, private hospital procurement and NGO supply programmes.
            </p>
          </div>
        </div>

        {/* Region grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/5">
          {regions.map((r, i) => (
            <div
              key={r.region}
              className="bg-forest p-8 hover:bg-forest-light transition-colors duration-300 group border-b border-white/5"
            >
              {/* Number + region */}
              <div className="flex items-start justify-between mb-5">
                <span className="font-sans text-[0.6rem] uppercase tracking-[0.16em] text-sage/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-4 h-[1px] bg-champagne/40 mt-2.5" />
              </div>

              <h3 className="font-sans text-[1rem] font-semibold text-parchment mb-3 tracking-tight">
                {r.region}
              </h3>
              <p className="font-sans text-[0.75rem] text-sage leading-relaxed mb-4">
                {r.countries}
              </p>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-champagne flex-shrink-0" />
                <p className="font-sans text-[0.75rem] text-parchment/50 italic">
                  {r.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
