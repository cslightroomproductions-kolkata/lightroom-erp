import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function seedCategories() {
  console.log("🌱 Seeding Service Categories...");

  const categories = [
    {
      name: "Wedding",
      slug: "wedding",
      description: "Wedding Photography Packages",
    },
    {
      name: "Birthday",
      slug: "birthday",
      description: "Birthday Photography Packages",
    },
    {
      name: "Rice Ceremony",
      slug: "rice-ceremony",
      description: "Rice Ceremony Packages",
    },
    {
      name: "Baby Photography",
      slug: "baby-photography",
      description: "Baby Photography Packages",
    },
    {
      name: "Maternity",
      slug: "maternity",
      description: "Maternity Photography Packages",
    },
    {
      name: "Fashion",
      slug: "fashion",
      description: "Fashion Photography",
    },
    {
      name: "Corporate",
      slug: "corporate",
      description: "Corporate Photography",
    },
    {
      name: "Musical Events",
      slug: "musical-events",
      description: "Concert & Musical Event Coverage",
    },
    {
      name: "Pre Wedding",
      slug: "pre-wedding",
      description: "Pre Wedding Photography",
    },
    {
      name: "Reception",
      slug: "reception",
      description: "Reception Photography",
    },
  ];

  for (const category of categories) {
    await prisma.serviceCategory.upsert({
      where: {
        slug: category.slug,
      },
      update: category,
      create: category,
    });
  }

  console.log("✅ Service Categories Seeded");
}