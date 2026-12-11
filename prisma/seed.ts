import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Categories (parent + children both)
  await prisma.category.upsert({
    where: { slug: "vehicles" },
    update: {},
    create: {
      name: "Vehicles",
      slug: "vehicles",
      children: {
        create: [
          { name: "Cars", slug: "cars" },
          { name: "Motorbikes", slug: "motorbikes" },
        ],
      },
    },
  });

  //Locations
  await prisma.location.upsert({
    where: { slug: "colombo" },
    update: {},
    create: { name: "Colombo", slug: "colombo" },
  });

  console.log("🌱 Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());