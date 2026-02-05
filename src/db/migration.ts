/**
 * localStorage -> IndexedDB Migration
 * One-time migration of existing data from localStorage to Dexie/IndexedDB.
 */

import { db } from './schedulerDb';
import { STORAGE_KEYS } from '../types/constants';
import type { Category, TimeBlock, TaskBlock } from '../types';

const MIGRATION_FLAG = 'jared-scheduler-migrated-to-idb';

/**
 * JSON reviver that converts ISO 8601 date strings back to Date objects.
 * Matches the logic from the old useLocalStorage hook.
 */
function dateReviver(_key: string, value: unknown): unknown {
  if (typeof value === 'string') {
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/;
    if (isoDateRegex.test(value)) {
      return new Date(value);
    }
  }
  return value;
}

/**
 * Parse a localStorage key with dateReviver, returning null on failure.
 */
function readLocalStorageJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw, dateReviver) as T;
  } catch {
    return null;
  }
}

/**
 * Migrate all data from localStorage to IndexedDB.
 * No-op if already migrated or no data exists.
 */
export async function migrateFromLocalStorage(): Promise<void> {
  if (localStorage.getItem(MIGRATION_FLAG)) return;

  const categories = readLocalStorageJSON<Category[]>(STORAGE_KEYS.CATEGORIES);
  const timeBlocks = readLocalStorageJSON<TimeBlock[]>(STORAGE_KEYS.TIME_BLOCKS);
  const taskBlocks = readLocalStorageJSON<TaskBlock[]>(STORAGE_KEYS.TASK_BLOCKS);

  const hasData =
    (categories && categories.length > 0) ||
    (timeBlocks && timeBlocks.length > 0) ||
    (taskBlocks && taskBlocks.length > 0);

  if (hasData) {
    await db.transaction('rw', db.categories, db.timeBlocks, db.taskBlocks, async () => {
      if (categories?.length) await db.categories.bulkPut(categories);
      if (timeBlocks?.length) await db.timeBlocks.bulkPut(timeBlocks);
      if (taskBlocks?.length) await db.taskBlocks.bulkPut(taskBlocks);
    });
  }

  // Mark as migrated and clean up old keys
  localStorage.setItem(MIGRATION_FLAG, 'true');
  localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
  localStorage.removeItem(STORAGE_KEYS.TIME_BLOCKS);
  localStorage.removeItem(STORAGE_KEYS.TASK_BLOCKS);
  localStorage.removeItem(STORAGE_KEYS.PREFERENCES);
}
