import { describe, it, expect } from 'vitest';
import {
  CATEGORY_COLORS,
  ADDITIONAL_COLORS,
  TIME_CONFIG,
  ZOOM_CONFIG,
  TOUCH_CONFIG,
  DEFAULT_CATEGORIES,
  STORAGE_KEYS,
  NOTIFICATION_OPTIONS,
  DAYS_OF_WEEK,
  DAYS_SHORT,
  hourToPixel,
  pixelToHour,
} from './constants';

describe('constants', () => {
  // ── Color Palette ───────────────────────────────────────

  describe('CATEGORY_COLORS', () => {
    it('has all 5 default category colors', () => {
      expect(CATEGORY_COLORS.STUDY).toBeDefined();
      expect(CATEGORY_COLORS.WORK).toBeDefined();
      expect(CATEGORY_COLORS.TRAVEL).toBeDefined();
      expect(CATEGORY_COLORS.PERSONAL).toBeDefined();
      expect(CATEGORY_COLORS.HEALTH).toBeDefined();
    });

    it('colors are valid hex strings', () => {
      const hexRegex = /^#[0-9A-Fa-f]{6}$/;
      Object.values(CATEGORY_COLORS).forEach((color) => {
        expect(color).toMatch(hexRegex);
      });
    });
  });

  describe('ADDITIONAL_COLORS', () => {
    it('has 8 additional color options', () => {
      expect(ADDITIONAL_COLORS).toHaveLength(8);
    });

    it('all are valid hex strings', () => {
      const hexRegex = /^#[0-9A-Fa-f]{6}$/;
      ADDITIONAL_COLORS.forEach((color) => {
        expect(color).toMatch(hexRegex);
      });
    });
  });

  // ── Time Config ─────────────────────────────────────────

  describe('TIME_CONFIG', () => {
    it('start hour is before end hour', () => {
      expect(TIME_CONFIG.START_HOUR).toBeLessThan(TIME_CONFIG.END_HOUR);
    });

    it('start hour is 6 AM', () => {
      expect(TIME_CONFIG.START_HOUR).toBe(6);
    });

    it('end hour is 11 PM', () => {
      expect(TIME_CONFIG.END_HOUR).toBe(23);
    });

    it('hour height is positive', () => {
      expect(TIME_CONFIG.HOUR_HEIGHT).toBeGreaterThan(0);
    });

    it('minimum block duration is reasonable', () => {
      expect(TIME_CONFIG.MIN_BLOCK_DURATION).toBeGreaterThanOrEqual(1);
      expect(TIME_CONFIG.MIN_BLOCK_DURATION).toBeLessThanOrEqual(30);
    });

    it('default block duration is 60 minutes', () => {
      expect(TIME_CONFIG.DEFAULT_BLOCK_DURATION).toBe(60);
    });
  });

  // ── Zoom Config ─────────────────────────────────────────

  describe('ZOOM_CONFIG', () => {
    it('min is less than max', () => {
      expect(ZOOM_CONFIG.MIN_HOUR_HEIGHT).toBeLessThan(ZOOM_CONFIG.MAX_HOUR_HEIGHT);
    });

    it('default is between min and max', () => {
      expect(ZOOM_CONFIG.DEFAULT_HOUR_HEIGHT).toBeGreaterThanOrEqual(ZOOM_CONFIG.MIN_HOUR_HEIGHT);
      expect(ZOOM_CONFIG.DEFAULT_HOUR_HEIGHT).toBeLessThanOrEqual(ZOOM_CONFIG.MAX_HOUR_HEIGHT);
    });

    it('zoom step is positive', () => {
      expect(ZOOM_CONFIG.ZOOM_STEP).toBeGreaterThan(0);
    });
  });

  // ── Touch Config ────────────────────────────────────────

  describe('TOUCH_CONFIG', () => {
    it('long press duration is positive', () => {
      expect(TOUCH_CONFIG.LONG_PRESS_DURATION).toBeGreaterThan(0);
    });

    it('swipe threshold is positive', () => {
      expect(TOUCH_CONFIG.SWIPE_THRESHOLD).toBeGreaterThan(0);
    });

    it('tap max duration is shorter than long press', () => {
      expect(TOUCH_CONFIG.TAP_MAX_DURATION).toBeLessThan(TOUCH_CONFIG.LONG_PRESS_DURATION);
    });
  });

  // ── Default Categories ──────────────────────────────────

  describe('DEFAULT_CATEGORIES', () => {
    it('has 5 default categories', () => {
      expect(DEFAULT_CATEGORIES).toHaveLength(5);
    });

    it('each category has required fields', () => {
      DEFAULT_CATEGORIES.forEach((cat) => {
        expect(cat.id).toBeTruthy();
        expect(cat.name).toBeTruthy();
        expect(cat.color).toBeTruthy();
        expect(Array.isArray(cat.subCategories)).toBe(true);
      });
    });

    it('each category has a unique ID', () => {
      const ids = DEFAULT_CATEGORIES.map((c) => c.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('each category has a unique name', () => {
      const names = DEFAULT_CATEGORIES.map((c) => c.name);
      expect(new Set(names).size).toBe(names.length);
    });

    it('contains the expected categories', () => {
      const names = DEFAULT_CATEGORIES.map((c) => c.name);
      expect(names).toContain('Study/Learning');
      expect(names).toContain('Work');
      expect(names).toContain('Travel');
      expect(names).toContain('Personal');
      expect(names).toContain('Health');
    });

    it('Work category has subcategories', () => {
      const work = DEFAULT_CATEGORIES.find((c) => c.name === 'Work');
      expect(work).toBeDefined();
      expect(work!.subCategories.length).toBeGreaterThan(0);
    });

    it('Work subcategories include Stats, Consulting, Cafe Admin', () => {
      const work = DEFAULT_CATEGORIES.find((c) => c.name === 'Work')!;
      const subNames = work.subCategories.map((s) => s.name);
      expect(subNames).toContain('Stats');
      expect(subNames).toContain('Consulting');
      expect(subNames).toContain('Cafe Admin');
    });
  });

  // ── Storage Keys ────────────────────────────────────────

  describe('STORAGE_KEYS', () => {
    it('has all required keys', () => {
      expect(STORAGE_KEYS.CATEGORIES).toBeDefined();
      expect(STORAGE_KEYS.TIME_BLOCKS).toBeDefined();
      expect(STORAGE_KEYS.TASK_BLOCKS).toBeDefined();
      expect(STORAGE_KEYS.PREFERENCES).toBeDefined();
    });

    it('all keys have the jared-scheduler prefix', () => {
      Object.values(STORAGE_KEYS).forEach((key) => {
        expect(key).toMatch(/^jared-scheduler-/);
      });
    });
  });

  // ── Notification Options ────────────────────────────────

  describe('NOTIFICATION_OPTIONS', () => {
    it('has days, hours, and minutes options', () => {
      expect(NOTIFICATION_OPTIONS.DAYS.length).toBeGreaterThan(0);
      expect(NOTIFICATION_OPTIONS.HOURS.length).toBeGreaterThan(0);
      expect(NOTIFICATION_OPTIONS.MINUTES.length).toBeGreaterThan(0);
    });

    it('all values are positive numbers', () => {
      [...NOTIFICATION_OPTIONS.DAYS, ...NOTIFICATION_OPTIONS.HOURS, ...NOTIFICATION_OPTIONS.MINUTES].forEach((val) => {
        expect(val).toBeGreaterThan(0);
      });
    });
  });

  // ── Days of Week ────────────────────────────────────────

  describe('DAYS_OF_WEEK', () => {
    it('has 7 days', () => {
      expect(DAYS_OF_WEEK).toHaveLength(7);
    });

    it('starts with Sunday (index 0 = JS getDay())', () => {
      expect(DAYS_OF_WEEK[0]).toBe('Sunday');
    });

    it('ends with Saturday', () => {
      expect(DAYS_OF_WEEK[6]).toBe('Saturday');
    });
  });

  describe('DAYS_SHORT', () => {
    it('has 7 short names', () => {
      expect(DAYS_SHORT).toHaveLength(7);
    });

    it('starts with Sun', () => {
      expect(DAYS_SHORT[0]).toBe('Sun');
    });

    it('each short name is 3 characters', () => {
      DAYS_SHORT.forEach((day) => {
        expect(day).toHaveLength(3);
      });
    });
  });

  // ── Helper Functions ────────────────────────────────────

  describe('hourToPixel', () => {
    it('returns 0 for the start hour', () => {
      expect(hourToPixel(TIME_CONFIG.START_HOUR)).toBe(0);
    });

    it('returns HOUR_HEIGHT for one hour after start', () => {
      expect(hourToPixel(TIME_CONFIG.START_HOUR + 1)).toBe(TIME_CONFIG.HOUR_HEIGHT);
    });

    it('scales linearly', () => {
      const h1 = hourToPixel(TIME_CONFIG.START_HOUR + 2);
      const h2 = hourToPixel(TIME_CONFIG.START_HOUR + 4);
      expect(h2).toBe(h1 * 2);
    });
  });

  describe('pixelToHour', () => {
    it('returns start hour at pixel 0', () => {
      expect(pixelToHour(0)).toBe(TIME_CONFIG.START_HOUR);
    });

    it('returns start hour + 1 at HOUR_HEIGHT pixels', () => {
      expect(pixelToHour(TIME_CONFIG.HOUR_HEIGHT)).toBe(TIME_CONFIG.START_HOUR + 1);
    });

    it('roundtrips with hourToPixel', () => {
      const hour = 10;
      const pixel = hourToPixel(hour);
      expect(pixelToHour(pixel)).toBe(hour);
    });
  });
});
