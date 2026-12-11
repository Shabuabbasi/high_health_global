import "server-only";
import { Resend } from "resend";
import { BUYER_TYPES, BUYER_CTA, SITE, type BuyerType } from "@/lib/site";

export type EmailItem = {
  sku: string;
  title: string;
  quantity: number;
  notes?: string | null;
};

export type EnquiryEmailData = {
  reference: string;
  kind: "RFQ" | "OEM" | "CONTACT";
  fullName: string;
  company: string;
  email: string;
  country: string;
  buyerType: string;
  incoterm?: string | null;
  currency?: string | null;
  customRequirements?: string | null;
  message?: string | null;
  items: EmailItem[];
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

const KIND_LABEL = {
  RFQ: "RFQ",
  OEM: "OEM enquiry",
  CONTACT: "General enquiry",
} as const;

export function buyerTypeLabel(v: string) {
  return BUYER_TYPES.find((b) => b.value === v)?.label ?? v;
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 12px 6px 0;color:#475569;vertical-align:top;white-space:nowrap">${esc(label)}</td><td style="padding:6px 0;color:#0b2850;font-weight:600">${value}</td></tr>`;
}

function itemsTable(items: EmailItem[]) {
  if (!items.length) return "";
  const rows = items
    .map(
      (i) =>
        `<tr>
<td style="padding:8px;border:1px solid #dce3ea;font-family:monospace">${esc(i.sku)}</td>
<td style="padding:8px;border:1px solid #dce3ea">${esc(i.title)}</td>
<td style="padding:8px;border:1px solid #dce3ea;text-align:right">${i.quantity}</td>
<td style="padding:8px;border:1px solid #dce3ea">${i.notes ? esc(i.notes) : "-"}</td>
</tr>`,
    )
    .join("");
  return `<h3 style="margin:24px 0 8px;color:#0b2850">Requested products</h3>
<table style="border-collapse:collapse;width:100%;font-size:14px">
<thead><tr style="background:#f3f6f9;text-align:left">
<th style="padding:8px;border:1px solid #dce3ea">Code</th>
<th style="padding:8px;border:1px solid #dce3ea">Product</th>
<th style="padding:8px;border:1px solid #dce3ea;text-align:right">Qty</th>
<th style="padding:8px;border:1px solid #dce3ea">Notes</th>
</tr></thead><tbody>${rows}</tbody></table>`;
}

function shell(title: string, inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3f6f9;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:640px;margin:0 auto;background:#fff">
<div style="background:#0b2850;color:#fff;padding:18px 24px;font-size:18px;font-weight:700">${esc(SITE.name)}</div>
<div style="padding:24px;color:#0b2850;line-height:1.55;font-size:15px">
<h2 style="margin:0 0 16px">${esc(title)}</h2>${inner}</div>
<div style="padding:16px 24px;background:#f3f6f9;color:#475569;font-size:12px">${esc(SITE.name)} - ${esc(SITE.descriptor)}</div>
</div></body></html>`;
}

export function salesEmail(d: EnquiryEmailData, attachmentNames: string[]) {
  const subject = `[${d.kind}] ${d.reference} - ${d.company} (${d.country}) - ${buyerTypeLabel(d.buyerType)}`;
  const html = shell(
    `New ${KIND_LABEL[d.kind]}: ${d.reference}`,
    `<table style="font-size:15px;border-collapse:collapse">
${row("Reference", esc(d.reference))}
${row("Name", esc(d.fullName))}
${row("Company", esc(d.company))}
${row("Email", `<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`)}
${row("Country", esc(d.country))}
${row("Buyer type", esc(buyerTypeLabel(d.buyerType)))}
${d.incoterm ? row("Incoterm", esc(d.incoterm)) : ""}
${d.currency ? row("Currency", esc(d.currency)) : ""}
${attachmentNames.length ? row("Attachments", esc(attachmentNames.join(", "))) : ""}
</table>
${itemsTable(d.items)}
${d.customRequirements ? `<h3 style="margin:24px 0 8px">Custom requirements</h3><p style="margin:0">${nl2br(d.customRequirements)}</p>` : ""}
${d.message ? `<h3 style="margin:24px 0 8px">Message</h3><p style="margin:0">${nl2br(d.message)}</p>` : ""}`,
  );
  const text = [
    `New ${KIND_LABEL[d.kind]}: ${d.reference}`,
    `Name: ${d.fullName}`,
    `Company: ${d.company}`,
    `Email: ${d.email}`,
    `Country: ${d.country}`,
    `Buyer type: ${buyerTypeLabel(d.buyerType)}`,
    d.incoterm ? `Incoterm: ${d.incoterm}` : "",
    d.currency ? `Currency: ${d.currency}` : "",
    attachmentNames.length ? `Attachments: ${attachmentNames.join(", ")}` : "",
    "",
    ...d.items.map(
      (i) => `- ${i.sku} | ${i.title} | qty ${i.quantity}${i.notes ? ` | ${i.notes}` : ""}`,
    ),
    d.customRequirements ? `\nCustom requirements:\n${d.customRequirements}` : "",
    d.message ? `\nMessage:\n${d.message}` : "",
  ]
    .filter((l) => l !== "")
    .join("\n");
  return { subject, html, text };
}

export function buyerEmail(d: EnquiryEmailData) {
  const topic =
    d.kind === "RFQ"
      ? "request for quotation"
      : d.kind === "OEM"
        ? "OEM enquiry"
        : "enquiry";
  const cta = BUYER_CTA[d.buyerType as BuyerType]?.short ?? "enquiry";
  const subject = `We received your ${topic} (${d.reference})`;
  const html = shell(
    `Thank you, ${d.fullName.split(" ")[0]}`,
    `<p>We have received your ${esc(topic)} (${esc(cta)}). Our sales team will review it and reply by email.</p>
<p><strong>Reference:</strong> ${esc(d.reference)}<br><strong>Company:</strong> ${esc(d.company)}</p>
${itemsTable(d.items)}
<p style="margin-top:24px;color:#475569;font-size:13px">This is an automated acknowledgement and not a quotation. Prices, minimum order quantities and lead times are confirmed in writing after review. Please keep your reference when contacting us.</p>`,
  );
  const text = [
    `Thank you, ${d.fullName}.`,
    `We have received your ${topic}. Reference: ${d.reference}.`,
    "",
    ...d.items.map((i) => `- ${i.sku} | ${i.title} | qty ${i.quantity}`),
    "",
    "This is an automated acknowledgement and not a quotation.",
  ].join("\n");
  return { subject, html, text };
}

export type SendResult = "SENT" | "FAILED" | "SKIPPED";

export async function sendEnquiryEmails(
  data: EnquiryEmailData,
  attachments: { filename: string; content: Buffer }[],
  to: string,
): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from || !to) {
    console.warn(
      "[email] RESEND_API_KEY / EMAIL_FROM / recipient missing: enquiry stored, emails skipped.",
    );
    return "SKIPPED";
  }
  const resend = new Resend(key);
  const sales = salesEmail(data, attachments.map((a) => a.filename));
  const buyer = buyerEmail(data);

  try {
    const [s, b] = await Promise.all([
      resend.emails.send({
        from,
        to: [to],
        replyTo: data.email,
        subject: sales.subject,
        html: sales.html,
        text: sales.text,
        attachments,
      }),
      resend.emails.send({
        from,
        to: [data.email],
        replyTo: to,
        subject: buyer.subject,
        html: buyer.html,
        text: buyer.text,
      }),
    ]);
    if (s.error) console.error("[email] sales notification failed", s.error);
    if (b.error) console.error("[email] buyer acknowledgement failed", b.error);
    // The sales notification is the critical one.
    return s.error ? "FAILED" : "SENT";
  } catch (err) {
    console.error("[email] send threw", err);
    return "FAILED";
  }
}
