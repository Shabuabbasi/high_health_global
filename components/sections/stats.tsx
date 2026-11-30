import { Container } from "@/components/layout/container";

/* ─────────────────────────────────────────────────────────────
   STATS / NUMBERS SECTION — Dark forest background
   ───────────────────────────────────────────────────────────── */

const stats = [
  { value: "40+",    label: "Countries Served",      note: "Across 6 continents" },
  { value: "2,500+", label: "Product Lines",          note: "ISO & CE certified" },
  { value: "25",     label: "Years of Excellence",    note: "Established 1999" },
  { value: "98%",    label: "On-Time Delivery",       note: "Tracked & guaranteed" },
];

export function StatsSection() {
  return (
    <section className="bg-charcoal py-20 md:py-28 border-y border-white/5">
      <Container>
        {/* Top label */}
        <div className="flex items-center gap-4 mb-14 md:mb-18">
          <div className="h-[1px] w-10 bg-champagne" />
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-sage">
            By the Numbers
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/5">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-charcoal px-8 py-10 flex flex-col gap-3 group hover:bg-forest transition-colors duration-500"
            >
              <span
                className="font-serif font-light text-parchment leading-none tracking-tight"
                style={{ fontSize: "clamp(2.5rem,5vw,4rem)" }}
              >
                {s.value}
              </span>
              <span className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-sage">
                {s.label}
              </span>
              <span className="font-sans text-[0.75rem] text-parchment/40">
                {s.note}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
