import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Household
  const household = await prisma.household.upsert({
    where: { id: 'household-1' },
    update: {},
    create: { id: 'household-1', name: 'My Family' },
  });

  // Users (family members)
  const volodymyr = await prisma.user.upsert({
    where: { id: 'member-1' },
    update: {},
    create: { id: 'member-1', name: 'Volodymyr' },
  });

  const wife = await prisma.user.upsert({
    where: { id: 'member-2' },
    update: {},
    create: { id: 'member-2', name: 'Дружина' },
  });

  // Household members
  await prisma.householdMember.upsert({
    where: {
      householdId_userId: {
        householdId: household.id,
        userId: volodymyr.id,
      },
    },
    update: {},
    create: { householdId: household.id, userId: volodymyr.id, role: 'owner' },
  });

  await prisma.householdMember.upsert({
    where: {
      householdId_userId: {
        householdId: household.id,
        userId: wife.id,
      },
    },
    update: {},
    create: {
      householdId: household.id,
      userId: wife.id,
      role: 'member',
    },
  });

  // Income sources
  const sources = [
    {
      id: 'src-1',
      name: 'Основна робота',
      ownerId: 'member-1',
      color: '#4f46e5',
      isActive: true,
    },
    {
      id: 'src-2',
      name: 'Фріланс React',
      ownerId: 'member-1',
      color: '#06b6d4',
      isActive: true,
    },
    {
      id: 'src-3',
      name: 'Музичний канал',
      ownerId: 'member-1',
      color: '#f59e0b',
      isActive: true,
    },
    {
      id: 'src-4',
      name: 'Основна робота',
      ownerId: 'member-2',
      color: '#10b981',
      isActive: true,
    },
    {
      id: 'src-5',
      name: 'Репетиторство',
      ownerId: 'member-2',
      color: '#ec4899',
      isActive: true,
    },
    {
      id: 'src-6',
      name: 'Etsy магазин',
      ownerId: 'member-2',
      color: '#8b5cf6',
      isActive: false,
    },
  ];

  for (const src of sources) {
    await prisma.incomeSource.upsert({
      where: { id: src.id },
      update: {},
      create: { ...src, householdId: household.id },
    });
  }

  // Income entries — same data as frontend mock
  const amounts: Record<string, number[]> = {
    'src-1': [
      8000000, 8000000, 8500000, 8500000, 9000000, 9000000, 9000000, 9500000,
      9500000, 9500000, 10000000, 10000000,
    ],
    'src-2': [
      0, 0, 1500000, 2000000, 2500000, 3000000, 2000000, 3500000, 4000000,
      3000000, 2500000, 5000000,
    ],
    'src-3': [0, 0, 0, 0, 200000, 250000, 300000, 0, 0, 0, 0, 0],
    'src-4': [
      6000000, 6000000, 6000000, 6500000, 6500000, 6500000, 7000000, 7000000,
      7000000, 7000000, 7500000, 7500000,
    ],
    'src-5': [
      0, 0, 0, 800000, 800000, 1000000, 1000000, 1200000, 1200000, 1500000,
      1500000, 1500000,
    ],
    'src-6': [300000, 250000, 400000, 350000, 200000, 150000, 100000, 0, 0, 0, 0, 0],
  };

  for (const [sourceId, monthlyAmounts] of Object.entries(amounts)) {
    for (let m = 0; m < 12; m++) {
      const amount = monthlyAmounts[m];
      if (amount === 0) continue;
      const month = `2026-${String(m + 1).padStart(2, '0')}`;
      await prisma.incomeEntry.upsert({
        where: { sourceId_month: { sourceId, month } },
        update: {},
        create: {
          id: `entry-${sourceId}-${month}`,
          sourceId,
          amount,
          month,
          note: '',
        },
      });
    }
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
