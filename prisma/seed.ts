import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  departments,
  surgicalProducts,
  dentalProducts,
  type SeedProduct,
} from "../lib/catalogue-seed";

const prisma = new PrismaClient();

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  // Departments + categories
  const deptIds: Record<string, string> = {};
  const catIds: Record<string, string> = {}; // `${dept}/${cat}`
  let dOrder = 0;
  for (const d of departments) {
    const dept = await prisma.department.upsert({
      where: { slug: d.slug },
      update: { name: d.name, description: d.description, sortOrder: dOrder },
      create: {
        slug: d.slug,
        name: d.name,
        description: d.description,
        sortOrder: dOrder,
      },
    });
    deptIds[d.slug] = dept.id;
    dOrder++;
    let cOrder = 0;
    for (const c of d.categories) {
      const cat = await prisma.category.upsert({
        where: { departmentId_slug: { departmentId: dept.id, slug: c.slug } },
        update: { name: c.name, sortOrder: cOrder },
        create: {
          departmentId: dept.id,
          slug: c.slug,
          name: c.name,
          sortOrder: cOrder,
        },
      });
      catIds[`${d.slug}/${c.slug}`] = cat.id;
      cOrder++;
    }
  }

  async function seedProducts(dept: string, list: SeedProduct[]) {
    let order = 0;
    for (const p of list) {
      const slug = slugify(`${p.title}-${p.sku}`);
      await prisma.product.upsert({
        where: { sku: p.sku },
        update: {},
        create: {
          sku: p.sku,
          slug,
          title: p.title,
          summary: `${p.title} for international B2B supply and OEM enquiries.`,
          description:
            "Detailed specifications (dimensions, material grade, finish and packaging) are provided on request and are published here once verified by High Health Global.",
          departmentId: deptIds[dept],
          categoryId: catIds[`${dept}/${p.category}`],
          keywords: p.keywords ?? "",
          isFeatured: !!p.featured,
          specsVerified: false,
          sortOrder: order++,
        },
      });
    }
  }
  await seedProducts("surgical", surgicalProducts);
  await seedProducts("dental", dentalProducts);

  // Site settings (all contact data stays empty until verified by HHG)
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  // Super admin
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.upsert({
      where: { email: email.toLowerCase() },
      update: {},
      create: {
        email: email.toLowerCase(),
        name: "Super Admin",
        passwordHash,
        role: "SUPER_ADMIN",
      },
    });
    console.log(`Super admin ready: ${email}`);
  } else {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set: no admin user created.");
  }

  console.log(
    `Seeded ${surgicalProducts.length + dentalProducts.length} products.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
