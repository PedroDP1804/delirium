import { kiaro } from "@/src/lib/FM/kiaro_novo";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const kiaro_teste = await prisma.personagemFM.create({data:kiaro})
    console.log({ kiaro_teste });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });