import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_CATEGORIES = [
  {
    id: 'cat-study',
    name: 'Study/Learning',
    color: '#E8D5F0',
    subCategories: [],
  },
  {
    id: 'cat-work',
    name: 'Work',
    color: '#D5F0D5',
    subCategories: [
      { id: 'sub-stats', name: 'Stats' },
      { id: 'sub-consulting', name: 'Consulting' },
      { id: 'sub-cafe', name: 'Cafe Admin' },
    ],
  },
  {
    id: 'cat-travel',
    name: 'Travel',
    color: '#F0D5D5',
    subCategories: [],
  },
  {
    id: 'cat-personal',
    name: 'Personal',
    color: '#D5E8F0',
    subCategories: [],
  },
  {
    id: 'cat-health',
    name: 'Health',
    color: '#F0ECD5',
    subCategories: [],
  },
];

async function main() {
  const count = await prisma.category.count();
  if (count === 0) {
    for (const cat of DEFAULT_CATEGORIES) {
      await prisma.category.create({ data: cat });
    }
    console.log(`Seeded ${DEFAULT_CATEGORIES.length} default categories`);
  } else {
    console.log(`Skipping seed: ${count} categories already exist`);
  }
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
