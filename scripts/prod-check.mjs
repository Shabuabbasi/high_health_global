import { PrismaClient } from "@prisma/client";

const p = new PrismaClient();

try {
  const [departments, products, users, settings, rfqs] = await Promise.all([
    p.department.count({ where: { isActive: true } }),
    p.product.count({ where: { isActive: true } }),
    p.user.count(),
    p.siteSettings.findUnique({ where: { id: 1 } }),
    p.rfq.count(),
  ]);
  console.log(
    JSON.stringify(
      {
        ok: true,
        departments,
        products,
        users,
        hasSettings: Boolean(settings),
        rfqs,
      },
      null,
      2,
    ),
  );
} catch (e) {
  console.error("FAIL", e instanceof Error ? e.message : e);
  process.exitCode = 1;
} finally {
  await p.$disconnect();
}
