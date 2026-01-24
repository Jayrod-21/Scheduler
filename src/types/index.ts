/**
 * Type Definitions - Jared Scheduler
 *
 * This file contains all TypeScript interfaces for the scheduler app.
 * These types define the shape of data throughout the application.
 *
 * @module types
 */

/* ============================================================
   CATEGORY TYPES
   Categories organize time blocks by type (Work, Personal, etc.)
   ============================================================ */

/**
 * SubCategory
 *
 * A subcategory belongs to a parent Category and provides
 * finer-grained organization (e.g., Work → Stats, Consulting).
 *
 * @example
 * {
 *   id: 'sub-1',
 *   name: 'Stats',
 *   color: '#C4E0C4'  // Optional override of parent color
 * }
 */
export interface SubCategory {
  /** Unique identifier (UUID) */
  id: string;
  /** Display name for the subcategory */
  name: string;
  /** Optional color override (hex). If not set, inherits from parent. */
  color?: string;
}

/**
 * Category
 *
 * A main category for organizing time blocks.
 * Each category has a color and can contain subcategories.
 *
 * @example
 * {
 *   id: 'cat-1',
 *   name: 'Work',
 *   color: '#D5F0D5',
 *   subCategories: [
 *     { id: 'sub-1', name: 'Stats' },
 *     { id: 'sub-2', name: 'Consulting' }
 *   ]
 * }
 */
export interface Category {
  /** Unique identifier (UUID) */
  id: string;
  /** Display name for the category */
  name: string;
  /** Category color (hex format, e.g., '#D5F0D5') */
  color: string;
  /** Array of subcategories belonging to this category */
  subCategories: SubCategory[];
}

/* ============================================================
   TODO AND CHECKLIST TYPES
   Embedded checklists within time blocks
   ============================================================ */

/**
 * TodoItem
 *
 * A single checkbox item within a time block's checklist.
 *
 * @example
 * {
 *   id: 'todo-1',
 *   text: 'Review quarterly report',
 *   completed: false
 * }
 */
export interface TodoItem {
  /** Unique identifier (UUID) */
  id: string;
  /** The todo item text */
  text: string;
  /** Whether the item has been completed */
  completed: boolean;
}

/* ============================================================
   NOTIFICATION TYPES
   Custom notification timing per block
   ============================================================ */

/**
 * NotificationType
 *
 * The unit of time for a notification reminder.
 */
export type NotificationType = 'days' | 'hours' | 'minutes';

/**
 * Notification
 *
 * Defines when to send a reminder before a time block starts.
 *
 * @example
 * { type: 'hours', value: 1 }   // 1 hour before
 * { type: 'minutes', value: 15 } // 15 minutes before
 */
export interface Notification {
  /** The unit of time (days, hours, or minutes) */
  type: NotificationType;
  /** The number of units before the event */
  value: number;
}

/* ============================================================
   REPEAT RULE TYPES
   Recurring event definitions
   ============================================================ */

/**
 * RepeatFrequency
 *
 * How often an event repeats.
 */
export type RepeatFrequency = 'daily' | 'weekly' | 'custom';

/**
 * RepeatRule
 *
 * Defines the recurrence pattern for a time block.
 *
 * @example
 * // Every day
 * { frequency: 'daily' }
 *
 * // Every week on the same day
 * { frequency: 'weekly' }
 *
 * // Every other Monday, Wednesday, Friday
 * { frequency: 'custom', interval: 2, daysOfWeek: [1, 3, 5] }
 */
export interface RepeatRule {
  /** The repeat pattern (daily, weekly, or custom) */
  frequency: RepeatFrequency;
  /** Interval for custom repeats (e.g., every 2 weeks) */
  interval?: number;
  /**
   * Days of the week for custom repeats.
   * 0 = Sunday, 1 = Monday, ..., 6 = Saturday
   */
  daysOfWeek?: number[];
}

/* ============================================================
   TIME BLOCK TYPES
   The primary data structure for calendar events
   ============================================================ */

/**
 * TimeBlock
 *
 * A scheduled event with a specific start and end time.
 * This is the main data structure for calendar entries.
 *
 * @example
 * {
 *   id: 'block-1',
 *   title: 'Team Meeting',
 *   categoryId: 'cat-1',
 *   subCategoryId: 'sub-2',
 *   startTime: new Date('2026-01-23T10:00:00'),
 *   endTime: new Date('2026-01-23T11:30:00'),
 *   notes: 'Discuss Q1 goals',
 *   todos: [{ id: 'todo-1', text: 'Prepare slides', completed: true }],
 *   notifications: [{ type: 'minutes', value: 15 }],
 *   repeat: null
 * }
 */
export interface TimeBlock {
  /** Unique identifier (UUID) */
  id: string;
  /** Short title displayed on the block face */
  title: string;
  /** Reference to the parent Category ID */
  categoryId: string;
  /** Optional reference to a SubCategory ID */
  subCategoryId?: string;
  /** When the block starts (ISO date string or Date object) */
  startTime: Date | string;
  /** When the block ends (ISO date string or Date object) */
  endTime: Date | string;
  /** Rich text notes for the block */
  notes: string;
  /** Embedded checklist items */
  todos: TodoItem[];
  /** Notification reminders */
  notifications: Notification[];
  /** Recurrence rule (null for non-repeating blocks) */
  repeat: RepeatRule | null;
}

/* ============================================================
   TASK BLOCK TYPES
   Zero-duration markers (reminders without time span)
   ============================================================ */

/**
 * TaskBlock
 *
 * A zero-duration task marker that appears as a thin indicator
 * rather than a time-spanning block. Useful for quick reminders
 * without blocking calendar space.
 *
 * @example
 * {
 *   id: 'task-1',
 *   title: 'Call dentist',
 *   categoryId: 'cat-3',
 *   date: new Date('2026-01-23'),
 *   time: new Date('2026-01-23T14:00:00'),  // Optional
 *   completed: false,
 *   notes: 'Schedule cleaning'
 * }
 */
export interface TaskBlock {
  /** Unique identifier (UUID) */
  id: string;
  /** Short title for the task */
  title: string;
  /** Reference to the parent Category ID */
  categoryId: string;
  /** Optional reference to a SubCategory ID */
  subCategoryId?: string;
  /** The date this task is pinned to */
  date: Date | string;
  /** Optional specific time (if null, floats at day level) */
  time?: Date | string;
  /** Whether the task has been completed */
  completed: boolean;
  /** Optional notes for the task */
  notes: string;
}

/* ============================================================
   VIEW AND UI STATE TYPES
   Application state types
   ============================================================ */

/**
 * CalendarView
 *
 * The available calendar view modes.
 */
export type CalendarView = 'daily' | 'weekly' | 'monthly';

/**
 * TabId
 *
 * The available bottom navigation tabs.
 */
export type TabId = 'home' | 'calendar' | 'tasks' | 'settings';

/**
 * AppState
 *
 * The global application state shape.
 * Used by the SchedulerContext provider.
 */
export interface AppState {
  /** All user-defined categories */
  categories: Category[];
  /** All time blocks */
  timeBlocks: TimeBlock[];
  /** All task blocks */
  taskBlocks: TaskBlock[];
  /** Currently selected date */
  selectedDate: Date;
  /** Current calendar view mode */
  currentView: CalendarView;
  /** Block currently being edited (null if none) */
  editingBlock: TimeBlock | null;
}

/* ============================================================
   ACTION TYPES
   For use with useReducer or context actions
   ============================================================ */

/**
 * TimeBlockAction
 *
 * Actions that can be dispatched to modify time blocks.
 */
export type TimeBlockAction =
  | { type: 'ADD_BLOCK'; payload: TimeBlock }
  | { type: 'UPDATE_BLOCK'; payload: TimeBlock }
  | { type: 'DELETE_BLOCK'; payload: string }
  | { type: 'MOVE_BLOCK'; payload: { id: string; startTime: Date; endTime: Date } }
  | { type: 'RESIZE_BLOCK'; payload: { id: string; endTime: Date } };

/**
 * CategoryAction
 *
 * Actions that can be dispatched to modify categories.
 */
export type CategoryAction =
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'ADD_SUBCATEGORY'; payload: { categoryId: string; subCategory: SubCategory } }
  | { type: 'DELETE_SUBCATEGORY'; payload: { categoryId: string; subCategoryId: string } };
