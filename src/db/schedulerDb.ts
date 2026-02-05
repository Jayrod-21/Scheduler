/**
 * Scheduler Database
 * Dexie.js wrapper for IndexedDB persistence.
 */

import Dexie from 'dexie';
import type { Table } from 'dexie';
import type { Category, TimeBlock, TaskBlock } from '../types';

export class SchedulerDatabase extends Dexie {
  categories!: Table<Category, string>;
  timeBlocks!: Table<TimeBlock, string>;
  taskBlocks!: Table<TaskBlock, string>;

  constructor() {
    super('jared-scheduler-db');

    this.version(1).stores({
      categories: 'id',
      timeBlocks: 'id, categoryId, startTime',
      taskBlocks: 'id, categoryId, date',
    });
  }
}

export const db = new SchedulerDatabase();
