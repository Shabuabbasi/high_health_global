import { NextResponse, type NextRequest } from "next/server";
import { rfqSchema, type RfqResponse } from "@/lib/rfq-schema";
import { validateUpload, type ValidatedFile } from "@/lib/upload-validation";
import {
  createEnquiry,
  hashIp,
  isRateLimited,
  verifyTurnstile,
} from "@/lib/rfq-service";

export const runtime = "nodejs";

const MAX_FILES = 3;
const MAX_REQUEST_BYTES = 36 * 1024 * 1024;

const json = (body: RfqResponse, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_REQUEST_BYTES) {
    return json({ ok: false, message: "The submission is too large." }, 413);
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, message: "Invalid form submission." }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success, store nothing.
  if (String(form.get("website") ?? "").trim() !== "") {
    return json({ ok: true, reference: "HHG-RECEIVED", emailed: false });
  }

  // Time trap: humans take more than a couple of seconds.
  const startedAt = Number(form.get("startedAt"));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2500) {
    return json(
      { ok: false, message: "Please review the form and submit again." },
      400,
    );
  }

  const ip = clientIp(req);
  const ipHash = hashIp(ip);

  if (await isRateLimited(ipHash)) {
    return json(
      {
        ok: false,
        message:
          "Too many submissions from your network. Please try again later or contact us directly.",
      },
      429,
    );
  }

  const human = await verifyTurnstile(
    String(form.get("cf-turnstile-response") ?? "") || null,
    ip,
  );
  if (!human) {
    return json(
      { ok: false, message: "Spam check failed. Please refresh and try again." },
      400,
    );
  }

  let items: unknown = [];
  try {
    items = JSON.parse(String(form.get("items") ?? "[]"));
  } catch {
    return json({ ok: false, message: "Your basket could not be read." }, 400);
  }

  const parsed = rfqSchema.safeParse({
    kind: form.get("kind"),
    fullName: form.get("fullName"),
    company: form.get("company"),
    email: form.get("email"),
    country: form.get("country"),
    buyerType: form.get("buyerType"),
    incoterm: form.get("incoterm") ?? "",
    currency: form.get("currency") ?? "",
    customRequirements: form.get("customRequirements") ?? "",
    message: form.get("message") ?? "",
    items,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json(
      {
        ok: false,
        message: "Please correct the highlighted fields.",
        fieldErrors,
      },
      422,
    );
  }

  const rawFiles = form
    .getAll("attachments")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (rawFiles.length > MAX_FILES) {
    return json(
      { ok: false, message: `Attach at most ${MAX_FILES} files.` },
      422,
    );
  }
  const files: ValidatedFile[] = [];
  for (const f of rawFiles) {
    const v = await validateUpload(f);
    if (!v.ok) {
      return json(
        {
          ok: false,
          message: v.message,
          fieldErrors: { attachments: v.message },
        },
        422,
      );
    }
    files.push(v.file);
  }

  try {
    const result = await createEnquiry(parsed.data, files, ipHash);
    if (!result.ok) {
      return json(
        { ok: false, message: result.message, fieldErrors: { items: result.message } },
        409,
      );
    }
    return json({
      ok: true,
      reference: result.reference,
      emailed: result.emailed,
    });
  } catch (err) {
    console.error("[rfq] failed to store enquiry", err);
    return json(
      {
        ok: false,
        message:
          "We could not submit your request right now. Please try again or contact us directly.",
      },
      500,
    );
  }
}
