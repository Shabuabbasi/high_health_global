"use client";

import { useActionState, useState } from "react";
import {
  changePasswordAction,
  createUserAction,
  loginAction,
  saveProductAction,
  uploadDownloadAction,
  uploadProductImageAction,
  type FormState,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/fields";
import { Loader2 } from "lucide-react";

const initial: FormState = {};

function Msg({ state }: { state: FormState }) {
  if (state.error)
    return (
      <p role="alert" className="rounded-md bg-danger-50 px-4 py-3 text-sm font-medium text-danger">
        {state.error}
      </p>
    );
  if (state.ok)
    return (
      <p role="status" className="rounded-md bg-ok-50 px-4 py-3 text-sm font-medium text-ok">
        {state.ok}
      </p>
    );
  return null;
}

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </Button>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);
  return (
    <form action={action} className="space-y-4">
      <Msg state={state} />
      <Input
        name="email"
        type="email"
        label="Email"
        required
        autoComplete="username"
        defaultValue={state.values?.email}
      />
      <Input
        name="password"
        type="password"
        label="Password"
        required
        autoComplete="current-password"
      />
      <Submit pending={pending}>Sign in</Submit>
    </form>
  );
}

type Dept = { id: string; name: string; categories: { id: string; name: string }[] };
export type ProductFormValues = {
  id?: string;
  sku?: string;
  slug?: string;
  title?: string;
  summary?: string;
  description?: string;
  departmentId?: string;
  categoryId?: string | null;
  material?: string | null;
  finish?: string | null;
  sizes?: string | null;
  tipPattern?: string | null;
  packaging?: string | null;
  application?: string | null;
  reusability?: string | null;
  keywords?: string;
  specsVerified?: boolean;
  isActive?: boolean;
  isFeatured?: boolean;
  metaTitle?: string | null;
  metaDescription?: string | null;
};

export function ProductForm({
  product,
  departments,
}: {
  product: ProductFormValues;
  departments: Dept[];
}) {
  const [state, action, pending] = useActionState(saveProductAction, initial);
  const v = state.values;
  // After a failed save, show what the user typed rather than the stored value.
  const val = (k: keyof ProductFormValues) =>
    v ? (v[k] ?? "") : ((product[k] as string | null | undefined) ?? "");
  const chk = (k: keyof ProductFormValues, def: boolean) =>
    v ? v[k] === "on" : ((product[k] as boolean | undefined) ?? def);

  const [dept, setDept] = useState(
    (v?.departmentId ?? product.departmentId ?? departments[0]?.id) as string,
  );
  const cats = departments.find((d) => d.id === dept)?.categories ?? [];

  return (
    <form action={action} className="space-y-8" key={state.values ? "retry" : "initial"}>
      <Msg state={state} />
      <input type="hidden" name="id" value={product.id ?? ""} />

      <section className="grid gap-4 sm:grid-cols-2">
        <Input name="sku" label="Article code (SKU)" required defaultValue={val("sku")} placeholder="HHG-SI-021" />
        <Input name="title" label="Product title" required defaultValue={val("title")} />
        <Select
          name="departmentId"
          label="Department"
          required
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        >
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </Select>
        <Select
          key={dept}
          name="categoryId"
          label="Sub-category"
          defaultValue={val("categoryId")}
        >
          <option value="">None</option>
          {cats.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Input
          name="slug"
          label="URL slug"
          hint="Leave blank to generate from title and code."
          defaultValue={val("slug")}
          fieldClassName="sm:col-span-2"
        />
        <Textarea name="summary" label="Short summary" defaultValue={val("summary")} fieldClassName="sm:col-span-2" className="min-h-20" />
        <Textarea name="description" label="Description" defaultValue={val("description")} fieldClassName="sm:col-span-2" />
        <Input name="keywords" label="Search keywords" defaultValue={val("keywords")} hint="Space-separated terms used by catalogue search." fieldClassName="sm:col-span-2" />
      </section>

      <section>
        <h2 className="text-lg">Technical specifications</h2>
        <p className="mt-1 text-sm text-muted">
          Only enter values confirmed by High Health Global, then tick
          &quot;Specifications verified&quot;. Unverified specs are never shown publicly.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input name="sizes" label="Lengths / sizes" defaultValue={val("sizes")} />
          <Input name="tipPattern" label="Tip pattern" defaultValue={val("tipPattern")} />
          <Input name="material" label="Stainless steel grade" defaultValue={val("material")} />
          <Input name="finish" label="Surface finish" defaultValue={val("finish")} hint="e.g. satin, mirror, TC" />
          <Input name="packaging" label="Packaging unit" defaultValue={val("packaging")} />
          <Select name="reusability" label="Reusable / single-use" defaultValue={val("reusability")}>
            <option value="">Not specified</option>
            <option value="REUSABLE">Reusable</option>
            <option value="SINGLE_USE">Single-use</option>
          </Select>
          <Textarea name="application" label="Intended application" defaultValue={val("application")} fieldClassName="sm:col-span-2" className="min-h-20" />
        </div>
        <label className="mt-4 flex items-center gap-2 text-sm font-semibold text-navy">
          <input type="checkbox" name="specsVerified" defaultChecked={chk("specsVerified", false)} className="h-4 w-4 accent-teal" />
          Specifications verified and approved for publication
        </label>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Input name="metaTitle" label="SEO title" defaultValue={val("metaTitle")} />
        <Input name="metaDescription" label="SEO description" defaultValue={val("metaDescription")} />
      </section>

      <section className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <input type="checkbox" name="isActive" defaultChecked={chk("isActive", true)} className="h-4 w-4 accent-teal" />
          Visible on website
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <input type="checkbox" name="isFeatured" defaultChecked={chk("isFeatured", false)} className="h-4 w-4 accent-teal" />
          Featured on homepage
        </label>
      </section>

      <Submit pending={pending}>{product.id ? "Save product" : "Create product"}</Submit>
    </form>
  );
}

export function ImageUploadForm({ productId }: { productId: string }) {
  const [state, action, pending] = useActionState(uploadProductImageAction, initial);
  return (
    <form action={action} className="space-y-3">
      <Msg state={state} />
      <input type="hidden" name="productId" value={productId} />
      <div>
        <label htmlFor="image" className="mb-1.5 block text-sm font-semibold text-navy">
          Image (JPG, PNG or WebP, converted to WebP)
        </label>
        <input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" required className="block w-full text-sm" />
      </div>
      <Input name="alt" label="Alt text" hint="Describe the instrument for screen readers." />
      <label className="flex items-center gap-2 text-sm text-navy">
        <input type="checkbox" name="isPlaceholder" className="h-4 w-4 accent-teal" />
        This is a placeholder / stock image (to be replaced)
      </label>
      <Submit pending={pending}>Upload image</Submit>
    </form>
  );
}

export function DownloadUploadForm({
  products,
}: {
  products: { id: string; sku: string; title: string }[];
}) {
  const [state, action, pending] = useActionState(uploadDownloadAction, initial);
  return (
    <form action={action} className="space-y-3">
      <Msg state={state} />
      <Input name="title" label="Title" required />
      <Textarea name="description" label="Description" className="min-h-16" />
      <Select name="kind" label="Category" required defaultValue="CATALOGUE">
        <option value="COMPANY_PROFILE">Company profile</option>
        <option value="CATALOGUE">Product catalogue</option>
        <option value="SPEC_SHEET">Technical data sheet</option>
        <option value="QUALITY_DOC">Approved quality document</option>
        <option value="OTHER">Other</option>
      </Select>
      <Select name="productId" label="Attach to a product" defaultValue="">
        <option value="">General resource (Resources page)</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.sku} - {p.title}
          </option>
        ))}
      </Select>
      <div>
        <label htmlFor="file" className="mb-1.5 block text-sm font-semibold text-navy">
          PDF file (max 25 MB)
        </label>
        <input id="file" name="file" type="file" accept="application/pdf,.pdf" required className="block w-full text-sm" />
      </div>
      <label className="flex items-center gap-2 text-sm text-navy">
        <input type="checkbox" name="isPublished" defaultChecked className="h-4 w-4 accent-teal" />
        Publish immediately (only documents approved by management)
      </label>
      <Submit pending={pending}>Upload document</Submit>
    </form>
  );
}

export function UserForm() {
  const [state, action, pending] = useActionState(createUserAction, initial);
  return (
    <form action={action} className="space-y-3">
      <Msg state={state} />
      <Input name="name" label="Name" required defaultValue={state.values?.name} />
      <Input name="email" label="Email" type="email" required defaultValue={state.values?.email} />
      <Input name="password" label="Temporary password" type="password" required autoComplete="new-password" hint="12+ characters with upper, lower, number and symbol." />
      <Select name="role" label="Role" defaultValue="EDITOR" required>
        <option value="EDITOR">Editor (content and products)</option>
        <option value="SUPER_ADMIN">Super admin (also manages users)</option>
      </Select>
      <Submit pending={pending}>Create user</Submit>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, initial);
  return (
    <form action={action} className="space-y-3">
      <Msg state={state} />
      <Input name="current" label="Current password" type="password" required autoComplete="current-password" />
      <Input name="next" label="New password" type="password" required autoComplete="new-password" hint="12+ characters with upper, lower, number and symbol." />
      <Submit pending={pending}>Update password</Submit>
    </form>
  );
}
