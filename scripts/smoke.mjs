/**
 * Production/dev smoke checks for High Health Global.
 * Usage: node scripts/smoke.mjs [baseUrl]
 */
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");

const pages = [
  "/",
  "/about",
  "/products",
  "/products/surgical",
  "/products/dental",
  "/manufacturing",
  "/quality",
  "/oem",
  "/resources",
  "/contact",
  "/rfq",
  "/privacy",
  "/terms",
  "/robots.txt",
  "/sitemap.xml",
  "/admin/login",
];

async function check(path, init) {
  const url = `${base}${path}`;
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: "manual",
      ...init,
    });
    const ms = Date.now() - started;
    return { path, status: res.status, ms, ok: res.status >= 200 && res.status < 400 };
  } catch (e) {
    return {
      path,
      status: 0,
      ms: Date.now() - started,
      ok: false,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

const results = [];
for (const path of pages) {
  results.push(await check(path));
}

// RFQ API should reject empty/invalid payloads (not 500).
const rfq = await check("/api/rfq", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({}),
});
results.push({
  ...rfq,
  path: "POST /api/rfq (empty)",
  ok: rfq.status === 400 || rfq.status === 422 || rfq.status === 429,
});

// Admin home should redirect unauthenticated users.
const admin = await check("/admin");
results.push({
  ...admin,
  path: "GET /admin (auth gate)",
  ok: admin.status === 307 || admin.status === 302 || admin.status === 401,
});

const failed = results.filter((r) => !r.ok);
for (const r of results) {
  const mark = r.ok ? "PASS" : "FAIL";
  console.log(
    `${mark}  ${String(r.status).padStart(3)}  ${String(r.ms).padStart(4)}ms  ${r.path}${r.error ? `  (${r.error})` : ""}`,
  );
}

console.log(
  `\n${results.length - failed.length}/${results.length} checks passed against ${base}`,
);
if (failed.length) process.exitCode = 1;
