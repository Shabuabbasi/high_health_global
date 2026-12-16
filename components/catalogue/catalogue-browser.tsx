"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as m from "motion/react-m";
import { LayoutGroup } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CatalogueProduct } from "@/lib/data";
import { ProductCard } from "./product-card";
import { duration, ease, spring } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

type Dept = {
  slug: string;
  name: string;
  categories: { slug: string; name: string }[];
};

type Filters = {
  q: string;
  dept: string;
  cat: string;
  material: string;
  finish: string;
  use: string;
  sort: string;
};

const EMPTY: Filters = {
  q: "",
  dept: "",
  cat: "",
  material: "",
  finish: "",
  use: "",
  sort: "",
};

const norm = (s: string) => s.toLowerCase().trim();
const compact = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function score(p: CatalogueProduct, q: string): number {
  if (!q) return 1;
  const cq = compact(q);
  const sku = compact(p.sku);
  if (cq && sku === cq) return 100; // exact article code
  const tokens = norm(q).split(/\s+/).filter(Boolean);
  const hay = norm(
    [
      p.title,
      p.keywords,
      p.summary,
      p.category?.name ?? "",
      p.department.name,
      p.sku,
    ].join(" "),
  );
  const hayCompact = compact(hay);
  let s = 0;
  for (const t of tokens) {
    if (hay.includes(t) || (compact(t) && hayCompact.includes(compact(t)))) {
      s += 1;
    } else {
      return 0; // every token must match
    }
  }
  if (cq && sku.includes(cq)) s += 10;
  if (norm(p.title).includes(norm(q))) s += 5;
  return s;
}

export function CatalogueBrowser({
  products,
  departments,
  fixedDepartment,
}: {
  products: CatalogueProduct[];
  departments: Dept[];
  fixedDepartment?: string;
}) {
  const sp = useSearchParams();
  const [f, setF] = useState<Filters>(() => ({
    q: sp.get("q") ?? "",
    dept: fixedDepartment ?? sp.get("dept") ?? "",
    cat: sp.get("cat") ?? "",
    material: sp.get("material") ?? "",
    finish: sp.get("finish") ?? "",
    use: sp.get("use") ?? "",
    sort: sp.get("sort") ?? "",
  }));
  const [mobileOpen, setMobileOpen] = useState(false);

  function update(patch: Partial<Filters>) {
    setF((prev) => {
      const next = { ...prev, ...patch };
      if (patch.dept !== undefined && patch.dept !== prev.dept) next.cat = "";
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(next)) {
        if (!v) continue;
        if (k === "dept" && fixedDepartment) continue;
        qs.set(k, v);
      }
      const s = qs.toString();
      // History API keeps URL shareable without a server round-trip.
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${s ? `?${s}` : ""}`,
      );
      return next;
    });
  }

  const scoped = useMemo(
    () =>
      fixedDepartment
        ? products.filter((p) => p.department.slug === fixedDepartment)
        : products,
    [products, fixedDepartment],
  );

  const activeDept = fixedDepartment ?? f.dept;
  const categoryOptions = useMemo(() => {
    if (activeDept) {
      return departments.find((d) => d.slug === activeDept)?.categories ?? [];
    }
    const seen = new Map<string, string>();
    for (const d of departments)
      for (const c of d.categories) seen.set(c.slug, c.name);
    return [...seen].map(([slug, name]) => ({ slug, name }));
  }, [departments, activeDept]);

  const materials = useMemo(
    () =>
      [...new Set(scoped.map((p) => p.material).filter(Boolean))] as string[],
    [scoped],
  );
  const finishes = useMemo(
    () =>
      [...new Set(scoped.map((p) => p.finish).filter(Boolean))] as string[],
    [scoped],
  );
  const hasUse = scoped.some((p) => p.reusability);

  const results = useMemo(() => {
    const scored = scoped
      .filter((p) => (!f.dept || p.department.slug === f.dept))
      .filter((p) => !f.cat || p.category?.slug === f.cat)
      .filter((p) => !f.material || p.material === f.material)
      .filter((p) => !f.finish || p.finish === f.finish)
      .filter((p) => !f.use || p.reusability === f.use)
      .map((p) => ({ p, s: score(p, f.q) }))
      .filter((x) => x.s > 0);
    if (f.sort === "name")
      scored.sort((a, b) => a.p.title.localeCompare(b.p.title));
    else if (f.sort === "sku")
      scored.sort((a, b) => a.p.sku.localeCompare(b.p.sku));
    else if (f.q) scored.sort((a, b) => b.s - a.s);
    return scored.map((x) => x.p);
  }, [scoped, f]);

  const activeCount = [
    !fixedDepartment && f.dept,
    f.cat,
    f.material,
    f.finish,
    f.use,
  ].filter(Boolean).length;

  const selectCls =
    "h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink hover:border-navy/40 focus:border-teal focus:outline-2 focus:outline-teal/40";

  const filterPanel = (
    <div className="space-y-4">
      {!fixedDepartment ? (
        <div>
          <label htmlFor="f-dept" className="mb-1.5 block text-sm font-semibold">
            Department
          </label>
          <select
            id="f-dept"
            className={selectCls}
            value={f.dept}
            onChange={(e) => update({ dept: e.target.value })}
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div>
        <label htmlFor="f-cat" className="mb-1.5 block text-sm font-semibold">
          Sub-category
        </label>
        <select
          id="f-cat"
          className={selectCls}
          value={f.cat}
          onChange={(e) => update({ cat: e.target.value })}
        >
          <option value="">All sub-categories</option>
          {categoryOptions.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      {materials.length ? (
        <div>
          <label htmlFor="f-mat" className="mb-1.5 block text-sm font-semibold">
            Material grade
          </label>
          <select
            id="f-mat"
            className={selectCls}
            value={f.material}
            onChange={(e) => update({ material: e.target.value })}
          >
            <option value="">Any material</option>
            {materials.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      {finishes.length ? (
        <div>
          <label htmlFor="f-fin" className="mb-1.5 block text-sm font-semibold">
            Finish
          </label>
          <select
            id="f-fin"
            className={selectCls}
            value={f.finish}
            onChange={(e) => update({ finish: e.target.value })}
          >
            <option value="">Any finish</option>
            {finishes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      {hasUse ? (
        <div>
          <label htmlFor="f-use" className="mb-1.5 block text-sm font-semibold">
            Classification
          </label>
          <select
            id="f-use"
            className={selectCls}
            value={f.use}
            onChange={(e) => update({ use: e.target.value })}
          >
            <option value="">Reusable or single-use</option>
            <option value="REUSABLE">Reusable</option>
            <option value="SINGLE_USE">Single-use</option>
          </select>
        </div>
      ) : null}
      {!materials.length && !finishes.length && !hasUse ? (
        <p className="rounded-md bg-surface p-3 text-xs text-muted">
          Material, finish and reusable / single-use filters appear here once
          those specifications are verified and published.
        </p>
      ) : null}
      {activeCount > 0 ? (
        <button
          type="button"
          onClick={() =>
            update({ ...EMPTY, q: f.q, dept: fixedDepartment ?? "", sort: f.sort })
          }
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Clear filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-3 lg:hidden">
          <button
            type="button"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-11 w-full items-center justify-between rounded-md border border-line bg-white px-4 text-sm font-semibold text-navy"
          >
            <span className="inline-flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
              {activeCount ? ` (${activeCount})` : ""}
            </span>
            <span className="text-muted">{mobileOpen ? "Hide" : "Show"}</span>
          </button>
        </div>
        <div
          className={cn(
            "rounded-lg border border-line bg-white p-4 lg:block",
            mobileOpen ? "block" : "hidden",
          )}
        >
          <h2 className="mb-4 hidden text-sm font-bold tracking-wide text-navy uppercase lg:block">
            Filter instruments
          </h2>
          {filterPanel}
        </div>
      </aside>

      <div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="catalogue-search" className="sr-only">
              Search by product name, keyword or article code
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={f.q}
              autoComplete="off"
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search name, keyword or article code (e.g. HHG-SI-001)"
              className="h-12 w-full rounded-md border border-line bg-white pr-4 pl-11 text-[0.9375rem] placeholder:text-slate-400 hover:border-navy/40 focus:border-teal focus:outline-2 focus:outline-teal/40"
            />
          </div>
          <div>
            <label htmlFor="f-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="f-sort"
              className="h-12 w-full rounded-md border border-line bg-white px-3 text-sm sm:w-44"
              value={f.sort}
              onChange={(e) => update({ sort: e.target.value })}
            >
              <option value="">Catalogue order</option>
              <option value="name">Name A-Z</option>
              <option value="sku">Article code</option>
            </select>
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-sm text-muted tabular-nums"
        >
          {results.length} {results.length === 1 ? "instrument" : "instruments"}
          {f.q ? ` for "${f.q}"` : ""}
        </p>

        {results.length === 0 ? (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease: ease.out }}
            className="mt-6 rounded-lg border border-dashed border-line bg-surface p-10 text-center"
          >
            <p className="font-semibold text-navy">No instruments match</p>
            <p className="mt-2 text-sm text-muted">
              Try a different keyword or clear the filters. If you need an
              instrument that is not listed, send us a custom enquiry.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  update({ ...EMPTY, dept: fixedDepartment ?? "" })
                }
                className="text-sm font-semibold text-teal-700 hover:underline"
              >
                Reset search
              </button>
              <a
                href="/oem#enquiry"
                className="text-sm font-semibold text-navy hover:underline"
              >
                Custom enquiry
              </a>
            </div>
          </m.div>
        ) : (
          <LayoutGroup>
            <m.div
              layout
              className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {results.map((p, i) => (
                <m.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    ...spring.soft,
                    delay: Math.min(i, 8) * 0.03,
                  }}
                  className="h-full"
                >
                  <ProductCard product={p} priority={i < 3} />
                </m.div>
              ))}
            </m.div>
          </LayoutGroup>
        )}
      </div>
    </div>
  );
}
