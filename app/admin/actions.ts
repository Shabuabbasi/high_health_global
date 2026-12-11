"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  clearLoginFailures,
  createSession,
  destroySession,
  hashPassword,
  loginThrottled,
  passwordPolicyError,
  recordLoginFailure,
  requireUser,
  verifyLogin,
  type Role,
} from "@/lib/auth";
import { TAGS } from "@/lib/data";
import { CONTENT_DEFAULTS } from "@/lib/content-defaults";
import { savePublic } from "@/lib/storage";
import { toWebp } from "@/lib/images";
import { slugify } from "@/lib/utils";

export type FormState = {
  error?: string;
  ok?: string;
  values?: Record<string, string>;
};

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => str(fd, k) || null;
const bool = (fd: FormData, k: string) => fd.get(k) === "on";

function valuesOf(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === "string") out[k] = v;
  return out;
}

function bust(...tags: string[]) {
  for (const t of tags) updateTag(t);
}

// ───────────────────────── Auth ─────────────────────────

export async function loginAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const key = `${ip}|${email}`;

  if (loginThrottled(key)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }
  if (!email || !password) return { error: "Enter your email and password." };

  const user = await verifyLogin(email, password);
  if (!user) {
    recordLoginFailure(key);
    return { error: "Incorrect email or password.", values: { email } };
  }
  clearLoginFailures(key);
  await createSession(user.id, user.role as Role);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

// ───────────────────────── Products ─────────────────────────

const productSchema = z.object({
  sku: z
    .string()
    .min(3, "Article code is required.")
    .max(40)
    .regex(/^[A-Za-z0-9._-]+$/, "Article code may use letters, numbers, dash, dot and underscore."),
  title: z.string().min(2, "Title is required.").max(160),
  departmentId: z.string().min(1, "Select a department."),
});

export async function saveProductAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireUser();
  const id = str(fd, "id");
  const values = valuesOf(fd);

  const parsed = productSchema.safeParse({
    sku: str(fd, "sku").toUpperCase(),
    title: str(fd, "title"),
    departmentId: str(fd, "departmentId"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message, values };
  }
  const { sku, title, departmentId } = parsed.data;

  const categoryId = optStr(fd, "categoryId");
  if (categoryId) {
    const cat = await db.category.findUnique({ where: { id: categoryId } });
    if (!cat || cat.departmentId !== departmentId) {
      return { error: "That sub-category does not belong to the department.", values };
    }
  }

  let slug = slugify(str(fd, "slug") || `${title}-${sku}`);
  if (!slug) slug = slugify(sku);

  const dupSku = await db.product.findFirst({
    where: { sku, NOT: id ? { id } : undefined },
  });
  if (dupSku) return { error: `Article code ${sku} is already used.`, values };
  const dupSlug = await db.product.findFirst({
    where: { slug, NOT: id ? { id } : undefined },
  });
  if (dupSlug) return { error: `The URL slug "${slug}" is already used.`, values };

  const reuse = str(fd, "reusability");
  const data = {
    sku,
    slug,
    title,
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    departmentId,
    categoryId,
    material: optStr(fd, "material"),
    finish: optStr(fd, "finish"),
    sizes: optStr(fd, "sizes"),
    tipPattern: optStr(fd, "tipPattern"),
    packaging: optStr(fd, "packaging"),
    application: optStr(fd, "application"),
    reusability: reuse === "REUSABLE" || reuse === "SINGLE_USE" ? reuse : null,
    keywords: str(fd, "keywords"),
    specsVerified: bool(fd, "specsVerified"),
    isActive: bool(fd, "isActive"),
    isFeatured: bool(fd, "isFeatured"),
    metaTitle: optStr(fd, "metaTitle"),
    metaDescription: optStr(fd, "metaDescription"),
  };

  let savedId = id;
  if (id) {
    await db.product.update({ where: { id }, data });
  } else {
    const max = await db.product.aggregate({
      where: { departmentId },
      _max: { sortOrder: true },
    });
    const created = await db.product.create({
      data: { ...data, sortOrder: (max._max.sortOrder ?? -1) + 1 },
    });
    savedId = created.id;
  }
  bust(TAGS.catalogue);
  redirect(`/admin/products/${savedId}?saved=1`);
}

export async function duplicateProductAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const p = await db.product.findUnique({ where: { id } });
  if (!p) return;
  let n = 1;
  let sku = `${p.sku}-COPY`;
  while (await db.product.findUnique({ where: { sku } })) sku = `${p.sku}-COPY${++n}`;
  const slug = slugify(`${p.title}-${sku}`);
  const copy = await db.product.create({
    data: {
      sku,
      slug,
      title: `${p.title} (copy)`,
      summary: p.summary,
      description: p.description,
      departmentId: p.departmentId,
      categoryId: p.categoryId,
      material: p.material,
      finish: p.finish,
      sizes: p.sizes,
      tipPattern: p.tipPattern,
      packaging: p.packaging,
      application: p.application,
      reusability: p.reusability,
      keywords: p.keywords,
      specsVerified: false,
      isActive: false, // copies stay hidden until reviewed
      isFeatured: false,
      sortOrder: p.sortOrder + 1,
    },
  });
  bust(TAGS.catalogue);
  redirect(`/admin/products/${copy.id}?saved=1`);
}

export async function toggleProductAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const p = await db.product.findUnique({ where: { id } });
  if (!p) return;
  await db.product.update({ where: { id }, data: { isActive: !p.isActive } });
  bust(TAGS.catalogue);
  redirect("/admin/products");
}

export async function moveProductAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const dir = str(fd, "dir") === "up" ? -1 : 1;
  const p = await db.product.findUnique({ where: { id } });
  if (!p) return;
  const siblings = await db.product.findMany({
    where: { departmentId: p.departmentId },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true },
  });
  const i = siblings.findIndex((s) => s.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= siblings.length) return;
  [siblings[i], siblings[j]] = [siblings[j], siblings[i]];
  await db.$transaction(
    siblings.map((s, idx) =>
      db.product.update({ where: { id: s.id }, data: { sortOrder: idx } }),
    ),
  );
  bust(TAGS.catalogue);
  redirect("/admin/products");
}

// ───────────────────────── Product images ─────────────────────────

export async function uploadProductImageAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireUser();
  const productId = str(fd, "productId");
  const file = fd.get("image");
  if (!(file instanceof File) || file.size === 0)
    return { error: "Choose an image to upload." };
  const out = await toWebp(file);
  if (!out.ok) return { error: out.error };
  const url = await savePublic(out.buffer, out.name, "images");
  const count = await db.productImage.count({ where: { productId } });
  await db.productImage.create({
    data: {
      productId,
      url,
      alt: str(fd, "alt"),
      sortOrder: count,
      isPlaceholder: bool(fd, "isPlaceholder"),
    },
  });
  bust(TAGS.catalogue);
  return { ok: "Image uploaded." };
}

export async function deleteProductImageAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const img = await db.productImage.findUnique({ where: { id } });
  if (!img) return;
  await db.productImage.delete({ where: { id } });
  bust(TAGS.catalogue);
  redirect(`/admin/products/${img.productId}`);
}

export async function makePrimaryImageAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const img = await db.productImage.findUnique({ where: { id } });
  if (!img) return;
  const all = await db.productImage.findMany({
    where: { productId: img.productId },
    orderBy: { sortOrder: "asc" },
  });
  const ordered = [img, ...all.filter((a) => a.id !== id)];
  await db.$transaction(
    ordered.map((a, idx) =>
      db.productImage.update({ where: { id: a.id }, data: { sortOrder: idx } }),
    ),
  );
  bust(TAGS.catalogue);
  redirect(`/admin/products/${img.productId}`);
}

// ───────────────────────── Departments & categories ─────────────────────────

export async function saveDepartmentAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const name = str(fd, "name");
  if (!name) return;
  const data = {
    name,
    description: str(fd, "description"),
    isActive: bool(fd, "isActive"),
  };
  if (id) {
    await db.department.update({ where: { id }, data });
  } else {
    const slug = slugify(name);
    const count = await db.department.count();
    if (!slug || (await db.department.findUnique({ where: { slug } }))) return;
    await db.department.create({ data: { ...data, slug, sortOrder: count } });
  }
  bust(TAGS.catalogue);
  redirect("/admin/categories");
}

export async function saveCategoryAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const name = str(fd, "name");
  const departmentId = str(fd, "departmentId");
  if (!name || !departmentId) return;
  if (id) {
    await db.category.update({
      where: { id },
      data: { name, isActive: bool(fd, "isActive") },
    });
  } else {
    const slug = slugify(name);
    const exists = await db.category.findUnique({
      where: { departmentId_slug: { departmentId, slug } },
    });
    if (!slug || exists) return;
    const count = await db.category.count({ where: { departmentId } });
    await db.category.create({
      data: { departmentId, name, slug, sortOrder: count },
    });
  }
  bust(TAGS.catalogue);
  redirect("/admin/categories");
}

export async function moveCategoryAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const dir = str(fd, "dir") === "up" ? -1 : 1;
  const c = await db.category.findUnique({ where: { id } });
  if (!c) return;
  const sibs = await db.category.findMany({
    where: { departmentId: c.departmentId },
    orderBy: { sortOrder: "asc" },
    select: { id: true },
  });
  const i = sibs.findIndex((s) => s.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= sibs.length) return;
  [sibs[i], sibs[j]] = [sibs[j], sibs[i]];
  await db.$transaction(
    sibs.map((s, idx) =>
      db.category.update({ where: { id: s.id }, data: { sortOrder: idx } }),
    ),
  );
  bust(TAGS.catalogue);
  redirect("/admin/categories");
}

export async function deleteCategoryAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const n = await db.product.count({ where: { categoryId: id } });
  if (n > 0) redirect("/admin/categories?error=in-use");
  await db.category.delete({ where: { id } });
  bust(TAGS.catalogue);
  redirect("/admin/categories");
}

// ───────────────────────── Content, settings, banners ─────────────────────────

export async function saveContentAction(fd: FormData) {
  await requireUser();
  const ops = [];
  for (const key of Object.keys(CONTENT_DEFAULTS)) {
    const raw = fd.get(`c:${key}`);
    if (typeof raw !== "string") continue;
    const value = raw.trim();
    const def = (CONTENT_DEFAULTS as Record<string, { value: string }>)[key].value;
    if (!value || value === def) {
      ops.push(db.pageContent.deleteMany({ where: { key } }));
    } else {
      ops.push(
        db.pageContent.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        }),
      );
    }
  }
  await db.$transaction(ops);
  bust(TAGS.content);
  redirect("/admin/content?saved=1");
}

export async function saveSettingsAction(fd: FormData) {
  await requireUser();
  const data = {
    salesEmail: str(fd, "salesEmail"),
    phone: str(fd, "phone"),
    whatsapp: str(fd, "whatsapp"),
    address: str(fd, "address"),
    addressPublished: bool(fd, "addressPublished"),
    mapEmbedUrl: str(fd, "mapEmbedUrl"),
    certificationsPublished: bool(fd, "certificationsPublished"),
    certificationsNote: str(fd, "certificationsNote"),
  };
  await db.siteSettings.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });
  bust(TAGS.settings);
  redirect("/admin/settings?saved=1");
}

export async function saveBannerAction(fd: FormData) {
  await requireUser();
  const text = str(fd, "text");
  if (!text) return;
  const href = str(fd, "linkHref");
  // Only same-site paths or https links are allowed.
  const safeHref = href.startsWith("/") || href.startsWith("https://") ? href : null;
  await db.banner.create({
    data: {
      text: text.slice(0, 200),
      linkLabel: safeHref ? str(fd, "linkLabel") || null : null,
      linkHref: safeHref,
      isActive: true,
    },
  });
  bust(TAGS.settings);
  redirect("/admin/settings?saved=1");
}

export async function toggleBannerAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const b = await db.banner.findUnique({ where: { id } });
  if (!b) return;
  await db.banner.update({ where: { id }, data: { isActive: !b.isActive } });
  bust(TAGS.settings);
  redirect("/admin/settings");
}

export async function deleteBannerAction(fd: FormData) {
  await requireUser();
  await db.banner.deleteMany({ where: { id: str(fd, "id") } });
  bust(TAGS.settings);
  redirect("/admin/settings");
}

// ───────────────────────── Downloads ─────────────────────────

const KINDS = ["COMPANY_PROFILE", "CATALOGUE", "SPEC_SHEET", "QUALITY_DOC", "OTHER"];

export async function uploadDownloadAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireUser();
  const title = str(fd, "title");
  const file = fd.get("file");
  if (!title) return { error: "Give the document a title." };
  if (!(file instanceof File) || file.size === 0)
    return { error: "Choose a PDF to upload." };
  if (file.size > 25 * 1024 * 1024) return { error: "PDF must be 25 MB or smaller." };
  const buf = Buffer.from(await file.arrayBuffer());
  if (!buf.subarray(0, 1024).includes("%PDF-"))
    return { error: "Only PDF files can be published as resources." };
  const kind = KINDS.includes(str(fd, "kind")) ? str(fd, "kind") : "OTHER";
  const url = await savePublic(
    buf,
    `${file.name.replace(/\.[^.]*$/, "") || "document"}.pdf`,
    "documents",
  );
  const productId = optStr(fd, "productId");
  await db.download.create({
    data: {
      title,
      description: str(fd, "description"),
      kind,
      url,
      size: buf.length,
      productId,
      isPublished: bool(fd, "isPublished"),
    },
  });
  bust(TAGS.downloads, TAGS.catalogue);
  return { ok: "Document uploaded." };
}

export async function toggleDownloadAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const d = await db.download.findUnique({ where: { id } });
  if (!d) return;
  await db.download.update({ where: { id }, data: { isPublished: !d.isPublished } });
  bust(TAGS.downloads, TAGS.catalogue);
  redirect("/admin/downloads");
}

export async function deleteDownloadAction(fd: FormData) {
  await requireUser();
  await db.download.deleteMany({ where: { id: str(fd, "id") } });
  bust(TAGS.downloads, TAGS.catalogue);
  redirect("/admin/downloads");
}

// ───────────────────────── RFQ inbox ─────────────────────────

export async function setRfqStatusAction(fd: FormData) {
  await requireUser();
  const id = str(fd, "id");
  const status = str(fd, "status");
  if (!["NEW", "IN_PROGRESS", "QUOTED", "CLOSED"].includes(status)) return;
  await db.rfq.update({ where: { id }, data: { status } });
  redirect(`/admin/rfqs/${id}`);
}

// ───────────────────────── Users ─────────────────────────

export async function createUserAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  await requireUser("SUPER_ADMIN");
  const email = str(fd, "email").toLowerCase();
  const name = str(fd, "name");
  const password = String(fd.get("password") ?? "");
  const role = str(fd, "role") === "SUPER_ADMIN" ? "SUPER_ADMIN" : "EDITOR";
  if (!z.email().safeParse(email).success) return { error: "Enter a valid email." };
  if (!name) return { error: "Enter a name." };
  const pwErr = passwordPolicyError(password);
  if (pwErr) return { error: pwErr, values: { email, name } };
  if (await db.user.findUnique({ where: { email } }))
    return { error: "A user with that email already exists.", values: { name } };
  await db.user.create({
    data: { email, name, role, passwordHash: await hashPassword(password) },
  });
  return { ok: `User ${email} created.` };
}

export async function deleteUserAction(fd: FormData) {
  const me = await requireUser("SUPER_ADMIN");
  const id = str(fd, "id");
  if (id === me.id) redirect("/admin/users?error=self");
  await db.user.delete({ where: { id } });
  redirect("/admin/users");
}

export async function changePasswordAction(
  _prev: FormState,
  fd: FormData,
): Promise<FormState> {
  const me = await requireUser();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const user = await db.user.findUnique({ where: { id: me.id } });
  if (!user) return { error: "User not found." };
  const bcrypt = await import("bcryptjs");
  if (!(await bcrypt.compare(current, user.passwordHash)))
    return { error: "Current password is incorrect." };
  const pwErr = passwordPolicyError(next);
  if (pwErr) return { error: pwErr };
  await db.user.update({
    where: { id: me.id },
    data: { passwordHash: await hashPassword(next) },
  });
  return { ok: "Password updated." };
}
