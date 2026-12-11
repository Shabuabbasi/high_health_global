import "server-only";
import { createHash, randomInt } from "node:crypto";
import { db } from "@/lib/db";
import { savePrivate } from "@/lib/storage";
import type { ValidatedFile } from "@/lib/upload-validation";
import type { RfqInput } from "@/lib/rfq-schema";
import { sendEnquiryEmails } from "@/lib/email";
import { getSettings } from "@/lib/data";

const RATE_LIMIT_PER_HOUR = 6;

export function hashIp(ip: string) {
  const salt = process.env.SESSION_SECRET ?? "hhg";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export async function isRateLimited(ipHash: string) {
  const since = new Date(Date.now() - 60 * 60 * 1000);
  const n = await db.rfq.count({ where: { ipHash, createdAt: { gte: since } } });
  return n >= RATE_LIMIT_PER_HOUR;
}

const PREFIX: Record<string, string> = {
  IMPORTER: "IMP",
  DISTRIBUTOR: "DST",
  OEM_BRAND: "OEM",
  HOSPITAL_CLINIC: "INS",
  OTHER: "GEN",
};

function makeReference(input: RfqInput) {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const tag =
    input.kind === "CONTACT"
      ? "ENQ"
      : input.kind === "OEM"
        ? "OEM"
        : (PREFIX[input.buyerType] ?? "GEN");
  const rand = String(randomInt(0, 10000)).padStart(4, "0");
  return `HHG-${tag}-${ymd}-${rand}`;
}

export async function verifyTurnstile(token: string | null, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured
  if (!token) return false;
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      },
    );
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}

export async function createEnquiry(
  input: RfqInput,
  files: ValidatedFile[],
  ipHash: string,
) {
  // Resolve products from the database: titles are never trusted from the client.
  const skus = input.items.map((i) => i.sku);
  const products = skus.length
    ? await db.product.findMany({
        where: { sku: { in: skus }, isActive: true },
        select: { id: true, sku: true, title: true },
      })
    : [];
  const bySku = new Map(products.map((p) => [p.sku, p]));
  const missing = skus.filter((s) => !bySku.has(s));
  if (missing.length) {
    return {
      ok: false as const,
      message: `Some items are no longer available (${missing.join(", ")}). Please remove them from your basket and try again.`,
      missing,
    };
  }

  // Merge duplicate SKUs defensively.
  const merged = new Map<string, { sku: string; quantity: number; notes: string }>();
  for (const i of input.items) {
    const ex = merged.get(i.sku);
    if (ex) {
      ex.quantity += i.quantity;
      if (i.notes) ex.notes = [ex.notes, i.notes].filter(Boolean).join("; ");
    } else {
      merged.set(i.sku, { ...i });
    }
  }
  const lines = [...merged.values()].map((i) => ({
    productId: bySku.get(i.sku)!.id,
    sku: i.sku,
    title: bySku.get(i.sku)!.title,
    quantity: Math.min(i.quantity, 1_000_000),
    notes: i.notes || null,
  }));

  const stored = [];
  for (const f of files) {
    stored.push({
      fileName: f.fileName,
      mimeType: f.mimeType,
      size: f.size,
      storedName: await savePrivate(f.buffer, f.fileName),
    });
  }

  let reference = makeReference(input);
  for (let attempt = 0; attempt < 5; attempt++) {
    const exists = await db.rfq.findUnique({ where: { reference } });
    if (!exists) break;
    reference = makeReference(input);
  }

  const rfq = await db.rfq.create({
    data: {
      reference,
      kind: input.kind,
      fullName: input.fullName,
      company: input.company,
      email: input.email,
      country: input.country,
      buyerType: input.buyerType,
      incoterm: input.incoterm || null,
      currency: input.currency || null,
      customRequirements: input.customRequirements || null,
      message: input.message || null,
      ipHash,
      items: { create: lines },
      attachments: { create: stored },
    },
  });

  const settings = await getSettings();
  const to = process.env.RFQ_TO_EMAIL || settings.salesEmail;
  const emailStatus = await sendEnquiryEmails(
    {
      reference,
      kind: input.kind,
      fullName: input.fullName,
      company: input.company,
      email: input.email,
      country: input.country,
      buyerType: input.buyerType,
      incoterm: input.incoterm,
      currency: input.currency,
      customRequirements: input.customRequirements,
      message: input.message,
      items: lines.map((l) => ({
        sku: l.sku,
        title: l.title,
        quantity: l.quantity,
        notes: l.notes,
      })),
    },
    files.map((f) => ({ filename: f.fileName, content: f.buffer })),
    to,
  );
  await db.rfq.update({ where: { id: rfq.id }, data: { emailStatus } });

  return { ok: true as const, reference, emailed: emailStatus === "SENT" };
}
