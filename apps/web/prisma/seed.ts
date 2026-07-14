import { PrismaClient } from "@prisma/client";

import { seedCategories } from "./seed/categories";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Lightroom CRM Seeder");

  await seedCategories();

  console.log("✅ Database Ready");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });