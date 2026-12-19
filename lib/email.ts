import "server-only";
import { createTransport } from "nodemailer";
import type { SentMessageInfo } from "nodemailer";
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
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM;
  if (!user || !pass || !from || !to) {
    console.warn(
      "[email] SMTP_USER / SMTP_PASS / EMAIL_FROM / recipient missing: enquiry stored, emails skipped.",
    );
    return "SKIPPED";
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("[email] Invalid SMTP_PORT; enquiry stored, emails not sent.");
    return "FAILED";
  }

  const sales = salesEmail(data, attachments.map((a) => a.filename));
  const buyer = buyerEmail(data);

  try {
    const transporter = createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    const results = await Promise.allSettled([
      transporter.sendMail({
        from,
        to,
        replyTo: data.email,
        subject: sales.subject,
        html: sales.html,
        text: sales.text,
        attachments,
      }),
      transporter.sendMail({
        from,
        to: data.email,
        replyTo: to,
        subject: buyer.subject,
        html: buyer.html,
        text: buyer.text,
      }),
    ]);

    const [salesResult, buyerResult] = results;
    if (salesResult.status === "rejected") {
      console.error("[email] sales notification failed", salesResult.reason);
      return "FAILED";
    }
    if (!hasAcceptedRecipient(salesResult.value)) {
      console.error("[email] sales notification was not accepted by the SMTP server.");
      return "FAILED";
    }

    if (buyerResult.status === "rejected") {
      console.error("[email] buyer acknowledgement failed", buyerResult.reason);
    } else if (!hasAcceptedRecipient(buyerResult.value)) {
      console.error("[email] buyer acknowledgement was not accepted by the SMTP server.");
    }
    return "SENT";
  } catch (err) {
    console.error("[email] SMTP send threw", err);
    return "FAILED";
  }
}

function hasAcceptedRecipient(info: SentMessageInfo) {
  return (info.accepted?.length ?? 0) > 0 && (info.rejected?.length ?? 0) === 0;
}
