"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { Loader2, Minus, Paperclip, Plus, Trash2 } from "lucide-react";
import * as m from "motion/react-m";
import { Input, Select, Textarea } from "@/components/ui/fields";
import { Button, ButtonLink } from "@/components/ui/button";
import { AnimatedCheck } from "@/components/motion/animated-check";
import { duration, ease, spring } from "@/components/motion/tokens";
import { basket, useBasket } from "@/lib/basket-store";
import { COUNTRIES } from "@/lib/countries";
import {
  ALLOWED_UPLOADS,
  BUYER_CTA,
  BUYER_TYPES,
  CURRENCIES,
  INCOTERMS,
  MAX_UPLOAD_BYTES,
  UPLOAD_ACCEPT,
  type BuyerType,
} from "@/lib/site";
import type { RfqFieldErrors, RfqResponse } from "@/lib/rfq-schema";
import { trackEvent } from "@/lib/analytics";
import { formatBytes } from "@/lib/utils";

type Kind = "RFQ" | "OEM" | "CONTACT";

const validTypes = BUYER_TYPES.map((b) => b.value) as string[];
const MAX_FILES = 3;

export function EnquiryForm({
  kind,
  idPrefix = "enq",
}: {
  kind: Kind;
  idPrefix?: string;
}) {
  const sp = useSearchParams();
  const typeParam = sp.get("type") ?? "";
  const initialType: BuyerType | "" = validTypes.includes(typeParam)
    ? (typeParam as BuyerType)
    : kind === "OEM"
      ? "OEM_BRAND"
      : "";
  const productParam = sp.get("product") ?? "";

  const { items, hydrated } = useBasket();
  const formRef = useRef<HTMLFormElement>(null);
  const [startedAt] = useState(() => Date.now());
  const [buyerType, setBuyerType] = useState<string>(initialType);
  const [errors, setErrors] = useState<RfqFieldErrors>({});
  const [formError, setFormError] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ reference: string; emailed: boolean } | null>(null);

  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const id = (n: string) => `${idPrefix}-${n}`;

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    const next: File[] = [];
    let err = "";
    for (const f of picked) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_UPLOADS[ext]) {
        err = `"${f.name}" is not an accepted file type.`;
      } else if (f.size > MAX_UPLOAD_BYTES) {
        err = `"${f.name}" is larger than 10 MB.`;
      } else next.push(f);
    }
    if (next.length > MAX_FILES) err = `Attach at most ${MAX_FILES} files.`;
    setFiles(next.slice(0, MAX_FILES));
    setErrors((prev) => ({ ...prev, attachments: err || undefined }));
    if (err) e.target.value = "";
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setFormError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const local: RfqFieldErrors = {};
    const country = String(data.get("country") ?? "");
    if (!(COUNTRIES as readonly string[]).includes(country))
      local.country = "Select your country from the list.";
    if (kind === "RFQ" && items.length === 0)
      local.items = "Add at least one product to your RFQ basket.";
    if (errors.attachments) local.attachments = errors.attachments;
    if (Object.keys(local).length) {
      setErrors(local);
      focusFirst(form, local);
      return;
    }

    data.set("kind", kind);
    data.set("startedAt", String(startedAt));
    data.set(
      "items",
      JSON.stringify(
        kind === "RFQ"
          ? items.map((i) => ({ sku: i.sku, quantity: i.quantity, notes: i.notes }))
          : [],
      ),
    );
    data.delete("attachments");
    for (const f of files) data.append("attachments", f);

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/rfq", { method: "POST", body: data });
      let body: RfqResponse;
      try {
        body = (await res.json()) as RfqResponse;
      } catch {
        body = { ok: false, message: "Unexpected server response." };
      }
      if (body.ok) {
        trackEvent(kind === "RFQ" ? "rfq_submit" : "contact_submit", {
          form_kind: kind,
          buyer_type: String(data.get("buyerType") ?? ""),
          item_count: items.length,
        });
        trackEvent("generate_lead", { form_kind: kind });
        if (kind === "RFQ") basket.clear();
        setDone({ reference: body.reference, emailed: body.emailed });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setFormError(body.message);
        const fe = body.fieldErrors ?? {};
        setErrors(fe);
        focusFirst(form, fe);
      }
    } catch {
      setFormError(
        "We could not reach the server. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <m.div
        role="status"
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...spring.soft }}
        className="rounded-lg border border-teal-100 bg-teal-50 p-6 sm:p-8"
      >
        <AnimatedCheck className="h-8 w-8 text-teal-700" />
        <m.h2
          className="mt-3 text-2xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, delay: 0.35, ease: ease.out }}
        >
          {kind === "CONTACT" ? "Message received" : "Request received"}
        </m.h2>
        <m.p
          className="mt-2 text-muted"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, delay: 0.45, ease: ease.out }}
        >
          Your reference is{" "}
          <span className="sku font-bold text-navy">{done.reference}</span>.{" "}
          {done.emailed
            ? "A confirmation has been sent to your email address."
            : "Our team will review it and reply by email."}
        </m.p>
        <m.div
          className="mt-5 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, delay: 0.55, ease: ease.out }}
        >
          <ButtonLink href="/products">Continue browsing</ButtonLink>
          <ButtonLink href="/" variant="outline">
            Back to home
          </ButtonLink>
        </m.div>
      </m.div>
    );
  }

  const submitLabel =
    kind === "RFQ"
      ? (BUYER_CTA[buyerType as BuyerType]?.cta ?? "Submit RFQ")
      : kind === "OEM"
        ? "Submit OEM / Custom Enquiry"
        : "Send message";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate={false}
      className="space-y-8"
      aria-describedby={formError ? id("form-error") : undefined}
    >
      {formError ? (
        <m.div
          id={id("form-error")}
          role="alert"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.fast, ease: ease.out }}
          className="rounded-md border border-danger/30 bg-danger-50 px-4 py-3 text-sm font-medium text-danger"
        >
          {formError}
        </m.div>
      ) : null}

      {kind === "RFQ" ? (
        <fieldset>
          <legend className="text-lg font-bold text-navy">
            Selected products <span className="text-danger">*</span>
          </legend>
          {!hydrated ? (
            <div className="mt-3 h-24 animate-pulse rounded-lg bg-surface" />
          ) : items.length === 0 ? (
            <div
              id="items"
              className="mt-3 rounded-lg border border-dashed border-line bg-surface p-6 text-center"
            >
              <p className="font-semibold text-navy">Your RFQ basket is empty</p>
              <p className="mt-1 text-sm text-muted">
                Add instruments from the catalogue to build your quotation
                request.
              </p>
              <ButtonLink href="/products" className="mt-4">
                Explore Catalogue
              </ButtonLink>
            </div>
          ) : (
            <ul id="items" className="mt-3 divide-y divide-line rounded-lg border border-line">
              {items.map((item) => (
                <li
                  key={item.sku}
                  className="grid gap-3 p-4 sm:grid-cols-[1fr_auto]"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/products/${item.department}/${item.slug}`}
                      className="font-semibold text-navy hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="sku text-xs text-muted">{item.sku}</p>
                    <input
                      type="text"
                      value={item.notes}
                      maxLength={500}
                      onChange={(e) => basket.setNotes(item.sku, e.target.value)}
                      aria-label={`Notes for ${item.title}`}
                      placeholder="Item notes: size, finish, laser logo"
                      className="mt-2 h-10 w-full rounded-md border border-line px-3 text-sm placeholder:text-slate-400 focus:border-teal focus:outline-2 focus:outline-teal/40"
                    />
                  </div>
                  <div className="flex items-start gap-2 sm:flex-col sm:items-end">
                    <div className="flex h-10 items-stretch overflow-hidden rounded-md border border-line">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => basket.setQuantity(item.sku, item.quantity - 1)}
                        className="px-3 hover:bg-surface"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={1000000}
                        aria-label={`Quantity of ${item.title}`}
                        value={item.quantity}
                        onChange={(e) =>
                          basket.setQuantity(item.sku, parseInt(e.target.value, 10))
                        }
                        className="w-20 border-x border-line text-center font-semibold tabular-nums outline-none focus:bg-teal-50"
                      />
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => basket.setQuantity(item.sku, item.quantity + 1)}
                        className="px-3 hover:bg-surface"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => basket.remove(item.sku)}
                      className="inline-flex h-10 items-center gap-1 px-2 text-sm font-medium text-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {errors.items ? (
            <p role="alert" className="mt-2 text-sm font-medium text-danger">
              {errors.items}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="text-lg font-bold text-navy">Buyer details</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input
            id={id("fullName")}
            name="fullName"
            label="Full name"
            required
            autoComplete="name"
            maxLength={120}
            error={errors.fullName}
          />
          <Input
            id={id("company")}
            name="company"
            label="Company name"
            required
            autoComplete="organization"
            maxLength={160}
            error={errors.company}
          />
          <Input
            id={id("email")}
            name="email"
            type="email"
            label="Business email"
            required
            autoComplete="email"
            maxLength={200}
            error={errors.email}
          />
          <div>
            <Input
              id={id("country")}
              name="country"
              label="Country"
              required
              list={id("countries")}
              autoComplete="country-name"
              placeholder="Start typing to search"
              error={errors.country}
            />
            <datalist id={id("countries")}>
              {COUNTRIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <Select
            id={id("buyerType")}
            name="buyerType"
            label="Buyer type"
            required
            value={buyerType}
            onChange={(e) => setBuyerType(e.target.value)}
            error={errors.buyerType}
            fieldClassName="sm:col-span-2"
          >
            <option value="" disabled>
              Select buyer type
            </option>
            {BUYER_TYPES.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </Select>
        </div>
      </fieldset>

      {kind !== "CONTACT" ? (
        <fieldset>
          <legend className="text-lg font-bold text-navy">Trade preferences</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Select
              id={id("incoterm")}
              name="incoterm"
              label="Preferred Incoterm"
              defaultValue=""
              error={errors.incoterm}
            >
              <option value="">No preference</option>
              {INCOTERMS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
            <Select
              id={id("currency")}
              name="currency"
              label="Preferred currency"
              defaultValue=""
              error={errors.currency}
            >
              <option value="">No preference</option>
              {CURRENCIES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          </div>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="text-lg font-bold text-navy">
          {kind === "CONTACT" ? "Your message" : "Requirements"}
        </legend>
        <div className="mt-4 space-y-4">
          {kind !== "CONTACT" ? (
            <Textarea
              id={id("customRequirements")}
              name="customRequirements"
              label="Custom requirements"
              required={kind === "OEM"}
              hint="Custom sizes, steel grade, private-label laser marking or packaging notes."
              maxLength={3000}
              error={errors.customRequirements}
            />
          ) : null}
          <Textarea
            id={id("message")}
            name="message"
            label={kind === "CONTACT" ? "How can we help?" : "Additional message"}
            required={kind === "CONTACT"}
            hint={
              kind === "CONTACT"
                ? undefined
                : "Target delivery timeline or general enquiry details."
            }
            maxLength={3000}
            defaultValue={
              productParam ? `Enquiry about article code ${productParam}.\n` : ""
            }
            error={errors.message}
          />
          <div>
            <label
              htmlFor={id("attachments")}
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Reference attachment{" "}
              <span className="text-xs font-normal text-muted">(optional)</span>
            </label>
            <label
              htmlFor={id("attachments")}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-navy/30 bg-surface px-4 py-4 text-sm text-navy hover:border-teal"
            >
              <Paperclip className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <span>
                <span className="font-semibold">Choose files</span>{" "}
                <span className="text-muted">
                  PDF, JPG, PNG, DOCX, XLSX, STEP or DXF. Up to {MAX_FILES} files,
                  10 MB each.
                </span>
              </span>
            </label>
            <input
              id={id("attachments")}
              name="attachments"
              type="file"
              multiple
              accept={UPLOAD_ACCEPT}
              onChange={onFiles}
              className="sr-only"
              aria-describedby={errors.attachments ? id("attachments-error") : undefined}
            />
            {files.length ? (
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {files.map((f) => (
                  <li key={f.name} className="flex items-center gap-2">
                    <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                    {f.name} ({formatBytes(f.size)})
                  </li>
                ))}
              </ul>
            ) : null}
            {errors.attachments ? (
              <p
                id={id("attachments-error")}
                role="alert"
                className="mt-1.5 text-sm font-medium text-danger"
              >
                {errors.attachments}
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {turnstileKey ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div className="cf-turnstile" data-sitekey={turnstileKey} />
        </>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <Button
          type="submit"
          size="lg"
          disabled={submitting || (kind === "RFQ" && hydrated && items.length === 0)}
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting
            </>
          ) : (
            submitLabel
          )}
        </Button>
        <p className="max-w-md text-xs text-muted">
          No payment is taken. We use your details only to respond to this
          request. See our{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

function focusFirst(form: HTMLFormElement, errs: RfqFieldErrors) {
  const keys = Object.keys(errs).filter((k) => errs[k]);
  for (const k of keys) {
    const el =
      form.querySelector<HTMLElement>(`[name="${k}"]`) ??
      document.getElementById(k);
    if (el) {
      el.focus({ preventScroll: false });
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
  }
}
