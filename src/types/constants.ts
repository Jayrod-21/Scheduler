/**
 * Constants - Jared Scheduler
 *
 * This file contains application constants including default colors,
 * time settings, and initial data values.
 *
 * @module constants
 */

import type { Category } from './index';

/* ============================================================
   COLOR PALETTE
   Default category colors from the spec (Section 5.2).
   Muted, professional tones for a clean appearance.
   ============================================================ */

/**
 * CategoryColors
 *
 * Mapping of category types to their default hex colors.
 * These are muted, professional tones as specified in the design.
 */
export const CATEGORY_COLORS = {
  /** Light purple - for Study/Learning blocks */
  STUDY: '#E8D5F0',
  /** Light green - for Work blocks */
  WORK: '#D5F0D5',
  /** Light pink - for Travel blocks */
  TRAVEL: '#F0D5D5',
  /** Light blue - for Personal blocks */
  PERSONAL: '#D5E8F0',
  /** Light yellow - for Health blocks */
  HEALTH: '#F0ECD5',
} as const;

/**
 * Additional color options for custom categories.
 * Users can pick from these when creating new categories.
 */
export const ADDITIONAL_COLORS = [
  '#FFE4C4', // Bisque (warm neutral)
  '#E0E0FF', // Lavender (soft purple)
  '#FFE4E1', // Misty Rose (soft pink)
  '#E0FFFF', // Light Cyan
  '#F5F5DC', // Beige
  '#E6E6FA', // Lavender
  '#FFF0F5', // Lavender Blush
  '#F0FFF0', // Honeydew
] as const;

/* ============================================================
   TIME CONFIGURATION
   Settings for the calendar time grid display.
   ============================================================ */

/**
 * Calendar time grid settings.
 */
export const TIME_CONFIG = {
  /** First hour displayed on the calendar (6 AM) */
  START_HOUR: 6,
  /** Last hour displayed on the calendar (11 PM) */
  END_HOUR: 23,
  /** Pixels per hour for positioning blocks */
  HOUR_HEIGHT: 60,
  /** Minimum block duration in minutes */
  MIN_BLOCK_DURATION: 5,
  /** Default block duration in minutes when creating new blocks */
  DEFAULT_BLOCK_DURATION: 60,
} as const;

/**
 * Zoom settings for the calendar view.
 */
export const ZOOM_CONFIG = {
  /** Default hour height in pixels */
  DEFAULT_HOUR_HEIGHT: 60,
  /** Minimum hour height when zoomed out */
  MIN_HOUR_HEIGHT: 30,
  /** Maximum hour height when zoomed in */
  MAX_HOUR_HEIGHT: 120,
  /** Step amount when using zoom buttons */
  ZOOM_STEP: 15,
} as const;

/**
 * Calculate the pixel position for a given hour.
 *
 * @param hour - The hour (0-23)
 * @returns The pixel offset from the top of the time grid
 */
export function hourToPixel(hour: number): number {
  return (hour - TIME_CONFIG.START_HOUR) * TIME_CONFIG.HOUR_HEIGHT;
}

/**
 * Calculate the hour for a given pixel position.
 *
 * @param pixel - The pixel offset from the top of the time grid
 * @returns The hour (may include fractional minutes)
 */
export function pixelToHour(pixel: number): number {
  return pixel / TIME_CONFIG.HOUR_HEIGHT + TIME_CONFIG.START_HOUR;
}

/* ============================================================
   TOUCH INTERACTION SETTINGS
   Thresholds for gesture detection.
   ============================================================ */

export const TOUCH_CONFIG = {
  /** Duration (ms) to trigger a long press */
  LONG_PRESS_DURATION: 500,
  /** Minimum swipe distance (px) to register as a swipe */
  SWIPE_THRESHOLD: 50,
  /** Maximum tap duration (ms) to register as a tap */
  TAP_MAX_DURATION: 300,
  /** Maximum movement (px) during a tap */
  TAP_MAX_DISTANCE: 10,
} as const;

/* ============================================================
   DEFAULT CATEGORIES
   Initial categories created on first app load.
   ============================================================ */

/**
 * Default categories for new users.
 * These match the spec's example categories with appropriate colors.
 */
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-study',
    name: 'Study/Learning',
    color: CATEGORY_COLORS.STUDY,
    subCategories: [],
  },
  {
    id: 'cat-work',
    name: 'Work',
    color: CATEGORY_COLORS.WORK,
    subCategories: [
      { id: 'sub-stats', name: 'Stats' },
      { id: 'sub-consulting', name: 'Consulting' },
      { id: 'sub-cafe', name: 'Cafe Admin' },
    ],
  },
  {
    id: 'cat-travel',
    name: 'Travel',
    color: CATEGORY_COLORS.TRAVEL,
    subCategories: [],
  },
  {
    id: 'cat-personal',
    name: 'Personal',
    color: CATEGORY_COLORS.PERSONAL,
    subCategories: [],
  },
  {
    id: 'cat-health',
    name: 'Health',
    color: CATEGORY_COLORS.HEALTH,
    subCategories: [],
  },
];

/* ============================================================
   LOCAL STORAGE KEYS
   Keys used for persisting data in browser localStorage.
   ============================================================ */

/**
 * @deprecated Only used for one-time migration from localStorage to IndexedDB.
 * New data is persisted via Dexie/IndexedDB (see src/db/).
 */
export const STORAGE_KEYS = {
  /** Key for storing categories */
  CATEGORIES: 'jared-scheduler-categories',
  /** Key for storing time blocks */
  TIME_BLOCKS: 'jared-scheduler-time-blocks',
  /** Key for storing task blocks */
  TASK_BLOCKS: 'jared-scheduler-task-blocks',
  /** Key for storing user preferences */
  PREFERENCES: 'jared-scheduler-preferences',
} as const;

/* ============================================================
   NOTIFICATION OPTIONS
   Pre-defined notification timing options.
   ============================================================ */

/**
 * Available notification timing options.
 * Users select from these when setting reminders.
 */
export const NOTIFICATION_OPTIONS = {
  DAYS: [1, 2] as const,
  HOURS: [1, 3, 6, 12] as const,
  MINUTES: [5, 10, 15, 30] as const,
} as const;

/* ============================================================
   DAYS OF WEEK
   Helper array for week display.
   ============================================================ */

/**
 * Day names for UI display.
 * Index corresponds to JavaScript's getDay() (0 = Sunday).
 */
export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/**
 * Short day names for compact UI (week strip).
 */
export const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
