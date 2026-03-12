import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString:
    process.env.DATABASE_URL ??
    'postgresql://otdj:password@localhost:5432/otogedojo?schema=public',
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.game.upsert({
    where: { code: 'maimai' },
    update: {},
    create: {
      code: 'maimai',
      name: 'maimai DX',
    },
  });

  console.log('Seed completed: Game "maimai" created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
