import { describe, it, expect, beforeEach } from 'vitest';
import Dexie from 'dexie';
import { db } from './schedulerDb';
import { migrateFromLocalStorage } from './migration';
import { STORAGE_KEYS } from '../types/constants';

const MIGRATION_FLAG = 'jared-scheduler-migrated-to-idb';

describe('migrateFromLocalStorage', () => {
  beforeEach(async () => {
    // Clean up IndexedDB and localStorage before each test
    await Dexie.delete('jared-scheduler-db');
    await db.open();
    localStorage.clear();
  });

  it('skips migration if already migrated', async () => {
    localStorage.setItem(MIGRATION_FLAG, 'true');
    localStorage.setItem(
      STORAGE_KEYS.CATEGORIES,
      JSON.stringify([{ id: 'c1', name: 'Test', color: '#000', subCategories: [] }])
    );

    await migrateFromLocalStorage();

    // Data should NOT have been migrated because flag was already set
    const count = await db.categories.count();
    expect(count).toBe(0);
  });

  it('migrates categories from localStorage to IndexedDB', async () => {
    const categories = [
      { id: 'cat-1', name: 'Work', color: '#D5F0D5', subCategories: [] },
      { id: 'cat-2', name: 'Personal', color: '#D5E8F0', subCategories: [] },
    ];
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));

    await migrateFromLocalStorage();

    const dbCategories = await db.categories.toArray();
    expect(dbCategories).toHaveLength(2);
    expect(dbCategories.map((c) => c.name).sort()).toEqual(['Personal', 'Work']);
  });

  it('migrates time blocks from localStorage to IndexedDB', async () => {
    const blocks = [
      {
        id: 'b1',
        title: 'Meeting',
        categoryId: 'cat-1',
        startTime: '2026-01-23T10:00:00.000Z',
        endTime: '2026-01-23T11:00:00.000Z',
        notes: '',
        todos: [],
        notifications: [],
        repeat: null,
      },
    ];
    localStorage.setItem(STORAGE_KEYS.TIME_BLOCKS, JSON.stringify(blocks));

    await migrateFromLocalStorage();

    const dbBlocks = await db.timeBlocks.toArray();
    expect(dbBlocks).toHaveLength(1);
    expect(dbBlocks[0].title).toBe('Meeting');
  });

  it('migrates task blocks from localStorage to IndexedDB', async () => {
    const tasks = [
      {
        id: 't1',
        title: 'Call dentist',
        categoryId: 'cat-1',
        date: '2026-01-23T00:00:00.000Z',
        completed: false,
        notes: '',
      },
    ];
    localStorage.setItem(STORAGE_KEYS.TASK_BLOCKS, JSON.stringify(tasks));

    await migrateFromLocalStorage();

    const dbTasks = await db.taskBlocks.toArray();
    expect(dbTasks).toHaveLength(1);
    expect(dbTasks[0].title).toBe('Call dentist');
  });

  it('sets the migration flag after successful migration', async () => {
    localStorage.setItem(
      STORAGE_KEYS.CATEGORIES,
      JSON.stringify([{ id: 'c1', name: 'Test', color: '#000', subCategories: [] }])
    );

    await migrateFromLocalStorage();

    expect(localStorage.getItem(MIGRATION_FLAG)).toBe('true');
  });

  it('cleans up old localStorage keys after migration', async () => {
    localStorage.setItem(
      STORAGE_KEYS.CATEGORIES,
      JSON.stringify([{ id: 'c1', name: 'X', color: '#000', subCategories: [] }])
    );
    localStorage.setItem(STORAGE_KEYS.TIME_BLOCKS, '[]');
    localStorage.setItem(STORAGE_KEYS.TASK_BLOCKS, '[]');
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, '{}');

    await migrateFromLocalStorage();

    expect(localStorage.getItem(STORAGE_KEYS.CATEGORIES)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.TIME_BLOCKS)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.TASK_BLOCKS)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.PREFERENCES)).toBeNull();
  });

  it('handles empty localStorage gracefully', async () => {
    await migrateFromLocalStorage();

    // Should still set the flag
    expect(localStorage.getItem(MIGRATION_FLAG)).toBe('true');

    // No data migrated
    const catCount = await db.categories.count();
    expect(catCount).toBe(0);
  });

  it('converts ISO date strings back to Date objects during migration', async () => {
    const blocks = [
      {
        id: 'b1',
        title: 'Test',
        categoryId: 'cat-1',
        startTime: '2026-01-23T10:00:00.000Z',
        endTime: '2026-01-23T11:00:00.000Z',
        notes: '',
        todos: [],
        notifications: [],
        repeat: null,
      },
    ];
    localStorage.setItem(STORAGE_KEYS.TIME_BLOCKS, JSON.stringify(blocks));

    await migrateFromLocalStorage();

    const dbBlocks = await db.timeBlocks.toArray();
    // The dateReviver should have converted ISO strings to Date objects
    const startTime = dbBlocks[0].startTime;
    expect(startTime instanceof Date).toBe(true);
  });
});
