/**
 * Default Data Seeding
 * Seeds default categories on first launch (empty database).
 */

import { db } from './schedulerDb';
import { DEFAULT_CATEGORIES } from '../types/constants';

/**
 * Insert default categories if the categories table is empty.
 */
export async function seedDefaultCategories(): Promise<void> {
  const count = await db.categories.count();
  if (count === 0) {
    await db.categories.bulkAdd(DEFAULT_CATEGORIES);
  }
}
