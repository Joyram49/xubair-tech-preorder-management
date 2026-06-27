import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.preorder.deleteMany();

  await prisma.preorder.createMany({
    data: [
      {
        name: "Multi variant 3",
        productsCount: 1,
        preorderWhen: "out_of_stock",
        startsAt: new Date("2025-12-15T20:24:00"),
        endsAt: null,
        isActive: false,
      },
      {
        name: "Multi variant 2",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-12-15T20:24:00"),
        endsAt: new Date("2025-12-15T20:27:00"),
        isActive: true,
      },
      {
        name: "Multi variants 1",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-12-15T20:24:00"),
        endsAt: null,
        isActive: true,
      },
      {
        name: "Partial payment",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-08-17T16:56:00"),
        endsAt: null,
        isActive: true,
      },
      {
        name: "Shipping not sure",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-08-17T16:56:00"),
        endsAt: null,
        isActive: true,
      },
      {
        name: "Full payment",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-08-17T16:56:00"),
        endsAt: null,
        isActive: true,
      },
      {
        name: "Coming soon",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-12-11T04:42:00"),
        endsAt: null,
        isActive: true,
      },
      {
        name: "With ends",
        productsCount: 1,
        preorderWhen: "regardless_of_stock",
        startsAt: new Date("2025-08-14T15:59:00"),
        endsAt: null,
        isActive: true,
      },
    ],
  });

  console.log("Seeded 8 preorders.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
