import { z } from "zod";
import { COUNTRIES } from "@/lib/countries";
import { BUYER_TYPES, CURRENCIES, INCOTERMS } from "@/lib/site";

const buyerValues = BUYER_TYPES.map((b) => b.value) as [string, ...string[]];

const trimmed = (max: number, min = 0) =>
  z
    .string()
    .trim()
    .min(min, min ? "This field is required." : undefined)
    .max(max, `Please keep this under ${max} characters.`);

export const rfqItemSchema = z.object({
  sku: trimmed(40, 1),
  quantity: z.coerce
    .number({ error: "Enter a valid quantity." })
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(1_000_000, "Quantity is too large."),
  notes: trimmed(500).optional().default(""),
});

export const enquiryKinds = ["RFQ", "OEM", "CONTACT"] as const;

export const rfqSchema = z
  .object({
    kind: z.enum(enquiryKinds),
    fullName: trimmed(120, 2).refine((v) => v.length >= 2, "Enter your full name."),
    company: trimmed(160, 2),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(200)
      .pipe(z.email("Enter a valid business email address.")),
    country: z.enum(COUNTRIES, { error: "Select your country." }),
    buyerType: z.enum(buyerValues, { error: "Select a buyer type." }),
    incoterm: z
      .enum([...INCOTERMS, ""] as [string, ...string[]])
      .optional()
      .default(""),
    currency: z
      .enum([...CURRENCIES, ""] as [string, ...string[]])
      .optional()
      .default(""),
    customRequirements: trimmed(3000).optional().default(""),
    message: trimmed(3000).optional().default(""),
    items: z.array(rfqItemSchema).max(100),
  })
  .superRefine((v, ctx) => {
    if (v.kind === "RFQ" && v.items.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["items"],
        message: "Add at least one product to your RFQ basket.",
      });
    }
    if (v.kind === "CONTACT" && !v.message && !v.customRequirements) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message: "Please tell us how we can help.",
      });
    }
    if (v.kind === "OEM" && !v.customRequirements && !v.message) {
      ctx.addIssue({
        code: "custom",
        path: ["customRequirements"],
        message: "Describe your custom requirements or attach a drawing.",
      });
    }
  });

export type RfqInput = z.infer<typeof rfqSchema>;

export type RfqFieldErrors = Partial<Record<string, string>>;

export type RfqResponse =
  | { ok: true; reference: string; emailed: boolean }
  | { ok: false; message: string; fieldErrors?: RfqFieldErrors };
