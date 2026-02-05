import { describe, it, expect, beforeEach } from 'vitest';
import Dexie from 'dexie';
import { SchedulerDatabase } from './schedulerDb';
import type { Category, TimeBlock, TaskBlock } from '../types';

// Create a fresh database for each test to avoid cross-test pollution
function createTestDb(): SchedulerDatabase {
  const db = new SchedulerDatabase();
  return db;
}

describe('SchedulerDatabase', () => {
  let db: SchedulerDatabase;

  beforeEach(async () => {
    // Delete any previous test database
    await Dexie.delete('jared-scheduler-db');
    db = createTestDb();
  });

  // ── Schema ──────────────────────────────────────────────

  describe('schema', () => {
    it('creates three tables', () => {
      const tableNames = db.tables.map((t) => t.name).sort();
      expect(tableNames).toEqual(['categories', 'taskBlocks', 'timeBlocks']);
    });

    it('opens the database successfully', async () => {
      await db.open();
      expect(db.isOpen()).toBe(true);
      db.close();
    });
  });

  // ── Categories CRUD ─────────────────────────────────────

  describe('categories table', () => {
    it('inserts and retrieves a category', async () => {
      const category: Category = {
        id: 'cat-test',
        name: 'Test Category',
        color: '#FF0000',
        subCategories: [],
      };

      await db.categories.add(category);
      const result = await db.categories.get('cat-test');

      expect(result).toBeDefined();
      expect(result!.name).toBe('Test Category');
      expect(result!.color).toBe('#FF0000');
    });

    it('stores subcategories correctly', async () => {
      const category: Category = {
        id: 'cat-with-subs',
        name: 'Work',
        color: '#00FF00',
        subCategories: [
          { id: 'sub-1', name: 'Design' },
          { id: 'sub-2', name: 'Code', color: '#0000FF' },
        ],
      };

      await db.categories.add(category);
      const result = await db.categories.get('cat-with-subs');

      expect(result!.subCategories).toHaveLength(2);
      expect(result!.subCategories[0].name).toBe('Design');
      expect(result!.subCategories[1].color).toBe('#0000FF');
    });

    it('updates a category', async () => {
      const category: Category = {
        id: 'cat-update',
        name: 'Original',
        color: '#111111',
        subCategories: [],
      };

      await db.categories.add(category);
      await db.categories.update('cat-update', { name: 'Updated', color: '#222222' });

      const result = await db.categories.get('cat-update');
      expect(result!.name).toBe('Updated');
      expect(result!.color).toBe('#222222');
    });

    it('deletes a category', async () => {
      await db.categories.add({
        id: 'cat-delete',
        name: 'To Delete',
        color: '#000000',
        subCategories: [],
      });

      await db.categories.delete('cat-delete');
      const result = await db.categories.get('cat-delete');
      expect(result).toBeUndefined();
    });

    it('counts categories', async () => {
      await db.categories.bulkAdd([
        { id: 'c1', name: 'A', color: '#111', subCategories: [] },
        { id: 'c2', name: 'B', color: '#222', subCategories: [] },
        { id: 'c3', name: 'C', color: '#333', subCategories: [] },
      ]);

      const count = await db.categories.count();
      expect(count).toBe(3);
    });
  });

  // ── TimeBlocks CRUD ─────────────────────────────────────

  describe('timeBlocks table', () => {
    const sampleBlock: TimeBlock = {
      id: 'block-1',
      title: 'Meeting',
      categoryId: 'cat-work',
      startTime: new Date(2026, 0, 23, 10, 0).toISOString(),
      endTime: new Date(2026, 0, 23, 11, 0).toISOString(),
      notes: 'Discuss roadmap',
      todos: [{ id: 'todo-1', text: 'Prepare slides', completed: false }],
      notifications: [{ type: 'minutes', value: 15 }],
      repeat: null,
    };

    it('inserts and retrieves a time block', async () => {
      await db.timeBlocks.add(sampleBlock);
      const result = await db.timeBlocks.get('block-1');

      expect(result).toBeDefined();
      expect(result!.title).toBe('Meeting');
      expect(result!.categoryId).toBe('cat-work');
    });

    it('stores todos correctly', async () => {
      await db.timeBlocks.add(sampleBlock);
      const result = await db.timeBlocks.get('block-1');

      expect(result!.todos).toHaveLength(1);
      expect(result!.todos[0].text).toBe('Prepare slides');
      expect(result!.todos[0].completed).toBe(false);
    });

    it('stores notifications correctly', async () => {
      await db.timeBlocks.add(sampleBlock);
      const result = await db.timeBlocks.get('block-1');

      expect(result!.notifications).toHaveLength(1);
      expect(result!.notifications[0].type).toBe('minutes');
      expect(result!.notifications[0].value).toBe(15);
    });

    it('queries by categoryId index', async () => {
      await db.timeBlocks.bulkAdd([
        { ...sampleBlock, id: 'b1', categoryId: 'cat-work' },
        { ...sampleBlock, id: 'b2', categoryId: 'cat-personal' },
        { ...sampleBlock, id: 'b3', categoryId: 'cat-work' },
      ]);

      const workBlocks = await db.timeBlocks.where('categoryId').equals('cat-work').toArray();
      expect(workBlocks).toHaveLength(2);
    });

    it('stores repeat rules', async () => {
      const repeating: TimeBlock = {
        ...sampleBlock,
        id: 'block-repeat',
        repeat: { frequency: 'weekly' },
      };

      await db.timeBlocks.add(repeating);
      const result = await db.timeBlocks.get('block-repeat');
      expect(result!.repeat).toEqual({ frequency: 'weekly' });
    });
  });

  // ── TaskBlocks CRUD ─────────────────────────────────────

  describe('taskBlocks table', () => {
    const sampleTask: TaskBlock = {
      id: 'task-1',
      title: 'Call dentist',
      categoryId: 'cat-personal',
      date: new Date(2026, 0, 23).toISOString(),
      completed: false,
      notes: 'Schedule cleaning',
    };

    it('inserts and retrieves a task block', async () => {
      await db.taskBlocks.add(sampleTask);
      const result = await db.taskBlocks.get('task-1');

      expect(result).toBeDefined();
      expect(result!.title).toBe('Call dentist');
      expect(result!.completed).toBe(false);
    });

    it('updates completion status', async () => {
      await db.taskBlocks.add(sampleTask);
      await db.taskBlocks.update('task-1', { completed: true });

      const result = await db.taskBlocks.get('task-1');
      expect(result!.completed).toBe(true);
    });

    it('queries by categoryId', async () => {
      await db.taskBlocks.bulkAdd([
        { ...sampleTask, id: 't1', categoryId: 'cat-personal' },
        { ...sampleTask, id: 't2', categoryId: 'cat-work' },
      ]);

      const personalTasks = await db.taskBlocks.where('categoryId').equals('cat-personal').toArray();
      expect(personalTasks).toHaveLength(1);
    });
  });

  // ── Transactions ────────────────────────────────────────

  describe('transactions', () => {
    it('supports read-write transactions across tables', async () => {
      await db.transaction('rw', db.categories, db.timeBlocks, async () => {
        await db.categories.add({
          id: 'cat-tx',
          name: 'TX Test',
          color: '#999',
          subCategories: [],
        });
        await db.timeBlocks.add({
          id: 'block-tx',
          title: 'TX Block',
          categoryId: 'cat-tx',
          startTime: new Date().toISOString(),
          endTime: new Date().toISOString(),
          notes: '',
          todos: [],
          notifications: [],
          repeat: null,
        });
      });

      const cat = await db.categories.get('cat-tx');
      const block = await db.timeBlocks.get('block-tx');
      expect(cat).toBeDefined();
      expect(block).toBeDefined();
    });
  });
});
