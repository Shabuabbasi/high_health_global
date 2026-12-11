// Weekly backup helper.
//   node scripts/backup.mjs
// Creates ./backups/<timestamp>/ containing the SQLite database (when used)
// and the storage folder (uploads + RFQ attachments). Keeps the 8 newest.
//
// Schedule weekly (Linux):  0 3 * * 0  cd /srv/hhg && node scripts/backup.mjs
// Windows Task Scheduler:   run `node scripts/backup.mjs` weekly.
// For Postgres, schedule `pg_dump "$DATABASE_URL" > backup.sql` instead of the DB copy
// (managed hosts such as Neon/Supabase also provide automated backups).
import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const dest = path.join(root, "backups", stamp);
await mkdir(dest, { recursive: true });

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

const db = path.join(root, "prisma", "dev.db");
if (await exists(db)) await cp(db, path.join(dest, "dev.db"));
const storage = path.join(root, "storage");
if (await exists(storage)) await cp(storage, path.join(dest, "storage"), { recursive: true });

const all = (await readdir(path.join(root, "backups"))).sort();
for (const old of all.slice(0, Math.max(0, all.length - 8))) {
  await rm(path.join(root, "backups", old), { recursive: true, force: true });
}
console.log(`Backup written to ${dest}`);
