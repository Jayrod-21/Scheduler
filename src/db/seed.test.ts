import { describe, it, expect, beforeEach } from 'vitest';
import Dexie from 'dexie';
import { db } from './schedulerDb';
import { seedDefaultCategories } from './seed';
import { DEFAULT_CATEGORIES } from '../types/constants';

describe('seedDefaultCategories', () => {
  beforeEach(async () => {
    await Dexie.delete('jared-scheduler-db');
    await db.open();
  });

  it('seeds default categories when table is empty', async () => {
    await seedDefaultCategories();
    const categories = await db.categories.toArray();
    expect(categories).toHaveLength(DEFAULT_CATEGORIES.length);
  });

  it('seeds the correct category names', async () => {
    await seedDefaultCategories();
    const names = (await db.categories.toArray()).map((c) => c.name).sort();
    const expectedNames = DEFAULT_CATEGORIES.map((c) => c.name).sort();
    expect(names).toEqual(expectedNames);
  });

  it('does NOT re-seed if categories already exist', async () => {
    // First seed
    await seedDefaultCategories();
    const countAfterFirst = await db.categories.count();

    // Add a custom category
    await db.categories.add({
      id: 'custom-cat',
      name: 'Custom',
      color: '#ABCDEF',
      subCategories: [],
    });

    // Second seed should be a no-op (count > 0)
    await seedDefaultCategories();
    const countAfterSecond = await db.categories.count();

    expect(countAfterSecond).toBe(countAfterFirst + 1);
  });

  it('preserves subcategories in seeded data', async () => {
    await seedDefaultCategories();
    const work = await db.categories.get('cat-work');
    expect(work).toBeDefined();
    expect(work!.subCategories.length).toBeGreaterThan(0);
  });
});
