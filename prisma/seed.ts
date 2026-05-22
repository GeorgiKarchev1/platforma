import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  // Add fixtures here when needed for local dev.
  console.log("Seed: nothing to do yet.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
