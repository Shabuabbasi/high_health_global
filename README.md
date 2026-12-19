# High Health Global

B2B website for a surgical and dental instruments manufacturer and exporter. It is quotation-led: there is no pricing or checkout. Buyers build an RFQ basket and submit one consolidated enquiry.

Stack: Next.js 16 (App Router), React 19, Tailwind 4, Prisma 6 + PostgreSQL (Neon), Zod, Nodemailer, jose + bcryptjs, sharp.

## Run locally

```bash
npm install
cp .env.example .env        # add the pooled and unpooled Neon connection strings
npm run db:migrate
npm run db:seed             # 30 placeholder products, settings, first admin
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (uses `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`, created by the seed)

Admin passwords must be 12+ characters with upper, lower, digit and symbol. Change the seeded password after first login (`/admin/account`).

## Environment variables

See `.env.example`. Key ones:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled PostgreSQL connection string used by the app |
| `DATABASE_URL_UNPOOLED` | Neon direct PostgreSQL connection string used by Prisma migrations |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for sitemap, metadata, JSON-LD |
| `SESSION_SECRET` | 32+ random chars; signs admin sessions |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Seeded super admin |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `RFQ_TO_EMAIL` | Gmail SMTP settings for RFQ sales notifications and buyer confirmations. Without SMTP credentials, enquiries are stored and flagged `SKIPPED`. |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (optional) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console verification token (optional) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile CAPTCHA (optional; honeypot, time trap and rate limit are always on) |

For Gmail, use `smtp.gmail.com` on port `465` (SSL) or `587` (STARTTLS). Create a Google App Password with 2-Step Verification enabled and set `EMAIL_FROM` to the authenticated address or an authorized alias.

## Content management

Everything is managed at `/admin`:

- **Products**: create, edit, duplicate, publish/unpublish, feature, reorder, upload images (converted to WebP). Specifications are only shown publicly when "specs verified" is ticked; otherwise the PDP shows "Available on request".
- **Categories**: departments and sub-categories.
- **Downloads**: catalogue PDFs and documents.
- **Page content**: editable copy and meta tags for each page.
- **Settings**: contact details, WhatsApp, banner and other site-wide values.
- **RFQ inbox**: view enquiries, change status, download attachments (private).
- **Users**: roles Super Admin, Editor, Sales.

All seeded products are placeholders (`HHG-SI-001..020`, `HHG-DI-001..010`) with no verified specs. Replace with real data before launch. Product images are illustrative SVG graphics until real photography is uploaded.

## Compliance rules built in

No ISO/CE/FDA badges, invented metrics, testimonials or stock photos presented as company facilities. Add certifications only after documents are verified.

## Deployment notes

- **Database**: Neon PostgreSQL. Set `DATABASE_URL` to Neon’s pooled connection string and `DATABASE_URL_UNPOOLED` to its unpooled connection string in local `.env` and Vercel project settings. Vercel’s `vercel-build` script applies pending migrations before each build; Prisma uses the unpooled URL for migrations.
- **File storage**: uploads are written to `./storage` (private RFQ files in `storage/rfq`, public images in `storage/public`, served via `/uploads/*`). This needs a persistent disk (VPS, Docker volume). On serverless hosts such as Vercel the filesystem is ephemeral, so move storage to S3/R2 by implementing the `lib/storage.ts` interface.
- **Upload size**: RFQ attachments are limited to 10 MB per file. Vercel serverless functions cap request bodies at 4.5 MB, so large attachments need a direct-to-storage upload or a self-hosted Node server.
- **Backups**: `npm run backup` copies the database and `storage/` to `backups/<timestamp>` and keeps the latest 8. Schedule weekly (cron / Task Scheduler) and copy off-server.
- **Security**: CSP and security headers are set in `next.config.ts`; admin routes are gated by `proxy.ts` and re-checked in every page and server action. Login attempts are throttled. The throttle is in memory, so use a shared store if you run multiple instances.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm run vercel-build` | Apply database migrations and build for Vercel |
| `npm run lint` | ESLint |
| `npm run db:migrate` / `db:deploy` | Prisma migrations |
| `npm run db:seed` | Seed data |
| `npm run db:studio` | Prisma Studio |
| `npm run backup` | Database + uploads backup |
