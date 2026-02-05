import { describe, it, expect } from 'vitest';
import {
  formatHeaderDate,
  formatDayNumber,
  formatDayName,
  formatMonthYear,
  getWeekDays,
  getWeekStart,
  getWeekEnd,
  nextWeek,
  prevWeek,
  nextDay,
  prevDay,
  areSameDay,
  isDateToday,
  getDayStart,
  toDate,
  toISOString,
  getMonthStart,
  getMonthEnd,
  nextMonth,
  prevMonth,
  isSameMonth,
  getDayName,
} from './dateUtils';

// Fixed reference date: Friday, January 23, 2026
const REF_DATE = new Date(2026, 0, 23, 10, 30, 0);

describe('dateUtils', () => {
  // ── Formatting ──────────────────────────────────────────

  describe('formatHeaderDate', () => {
    it('formats a date as "Day, Month D, YYYY"', () => {
      expect(formatHeaderDate(REF_DATE)).toBe('Friday, January 23, 2026');
    });

    it('formats first day of year', () => {
      const jan1 = new Date(2026, 0, 1);
      expect(formatHeaderDate(jan1)).toBe('Thursday, January 1, 2026');
    });
  });

  describe('formatDayNumber', () => {
    it('returns the day of the month as a string', () => {
      expect(formatDayNumber(REF_DATE)).toBe('23');
    });

    it('returns single digit for single-digit days', () => {
      expect(formatDayNumber(new Date(2026, 0, 5))).toBe('5');
    });
  });

  describe('formatDayName', () => {
    it('returns abbreviated day name', () => {
      expect(formatDayName(REF_DATE)).toBe('Fri');
    });

    it('returns Mon for Monday', () => {
      const monday = new Date(2026, 0, 19); // Monday
      expect(formatDayName(monday)).toBe('Mon');
    });
  });

  describe('formatMonthYear', () => {
    it('returns "Month YYYY" format', () => {
      expect(formatMonthYear(REF_DATE)).toBe('January 2026');
    });

    it('handles December correctly', () => {
      const dec = new Date(2025, 11, 25);
      expect(formatMonthYear(dec)).toBe('December 2025');
    });
  });

  describe('getDayName', () => {
    it('returns full day name', () => {
      expect(getDayName(REF_DATE)).toBe('Friday');
    });

    it('returns Sunday for a Sunday', () => {
      const sunday = new Date(2026, 0, 18); // Sunday
      expect(getDayName(sunday)).toBe('Sunday');
    });
  });

  // ── Week Operations ─────────────────────────────────────

  describe('getWeekDays', () => {
    it('returns exactly 7 days', () => {
      const days = getWeekDays(REF_DATE);
      expect(days).toHaveLength(7);
    });

    it('starts on Sunday', () => {
      const days = getWeekDays(REF_DATE);
      expect(days[0].getDay()).toBe(0); // Sunday
    });

    it('ends on Saturday', () => {
      const days = getWeekDays(REF_DATE);
      expect(days[6].getDay()).toBe(6); // Saturday
    });

    it('contains the original date', () => {
      const days = getWeekDays(REF_DATE);
      const hasSameDay = days.some(
        (d) => d.getDate() === 23 && d.getMonth() === 0
      );
      expect(hasSameDay).toBe(true);
    });
  });

  describe('getWeekStart', () => {
    it('returns a Sunday', () => {
      const start = getWeekStart(REF_DATE);
      expect(start.getDay()).toBe(0);
    });

    it('is on or before the input date', () => {
      const start = getWeekStart(REF_DATE);
      expect(start.getTime()).toBeLessThanOrEqual(REF_DATE.getTime());
    });
  });

  describe('getWeekEnd', () => {
    it('returns a Saturday', () => {
      const end = getWeekEnd(REF_DATE);
      expect(end.getDay()).toBe(6);
    });

    it('is on or after the input date', () => {
      const end = getWeekEnd(REF_DATE);
      expect(end.getTime()).toBeGreaterThanOrEqual(REF_DATE.getTime());
    });
  });

  describe('nextWeek / prevWeek', () => {
    it('nextWeek advances by 7 days', () => {
      const result = nextWeek(REF_DATE);
      const diff = (result.getTime() - REF_DATE.getTime()) / (1000 * 60 * 60 * 24);
      expect(diff).toBe(7);
    });

    it('prevWeek goes back by 7 days', () => {
      const result = prevWeek(REF_DATE);
      const diff = (REF_DATE.getTime() - result.getTime()) / (1000 * 60 * 60 * 24);
      expect(diff).toBe(7);
    });

    it('nextWeek then prevWeek returns the same date', () => {
      const result = prevWeek(nextWeek(REF_DATE));
      expect(areSameDay(result, REF_DATE)).toBe(true);
    });
  });

  // ── Day Operations ──────────────────────────────────────

  describe('nextDay / prevDay', () => {
    it('nextDay advances by 1 day', () => {
      const result = nextDay(REF_DATE);
      expect(result.getDate()).toBe(24);
    });

    it('prevDay goes back by 1 day', () => {
      const result = prevDay(REF_DATE);
      expect(result.getDate()).toBe(22);
    });

    it('handles month boundaries', () => {
      const jan31 = new Date(2026, 0, 31);
      const result = nextDay(jan31);
      expect(result.getMonth()).toBe(1); // February
      expect(result.getDate()).toBe(1);
    });
  });

  // ── Comparison ──────────────────────────────────────────

  describe('areSameDay', () => {
    it('returns true for same day at different times', () => {
      const morning = new Date(2026, 0, 23, 8, 0, 0);
      const evening = new Date(2026, 0, 23, 20, 0, 0);
      expect(areSameDay(morning, evening)).toBe(true);
    });

    it('returns false for different days', () => {
      const day1 = new Date(2026, 0, 23);
      const day2 = new Date(2026, 0, 24);
      expect(areSameDay(day1, day2)).toBe(false);
    });
  });

  describe('isDateToday', () => {
    it('returns true for today', () => {
      expect(isDateToday(new Date())).toBe(true);
    });

    it('returns false for yesterday', () => {
      const yesterday = prevDay(new Date());
      expect(isDateToday(yesterday)).toBe(false);
    });
  });

  describe('getDayStart', () => {
    it('returns midnight of the same day', () => {
      const start = getDayStart(REF_DATE);
      expect(start.getHours()).toBe(0);
      expect(start.getMinutes()).toBe(0);
      expect(start.getSeconds()).toBe(0);
      expect(start.getDate()).toBe(23);
    });
  });

  describe('isSameMonth', () => {
    it('returns true for dates in the same month', () => {
      const d1 = new Date(2026, 0, 1);
      const d2 = new Date(2026, 0, 31);
      expect(isSameMonth(d1, d2)).toBe(true);
    });

    it('returns false for dates in different months', () => {
      const d1 = new Date(2026, 0, 31);
      const d2 = new Date(2026, 1, 1);
      expect(isSameMonth(d1, d2)).toBe(false);
    });
  });

  // ── Month Operations ────────────────────────────────────

  describe('getMonthStart / getMonthEnd', () => {
    it('month start is the 1st', () => {
      const start = getMonthStart(REF_DATE);
      expect(start.getDate()).toBe(1);
      expect(start.getMonth()).toBe(0);
    });

    it('month end is the 31st for January', () => {
      const end = getMonthEnd(REF_DATE);
      expect(end.getDate()).toBe(31);
    });

    it('month end is the 28th for Feb 2026 (non-leap)', () => {
      const feb = new Date(2026, 1, 15);
      const end = getMonthEnd(feb);
      expect(end.getDate()).toBe(28);
    });
  });

  describe('nextMonth / prevMonth', () => {
    it('nextMonth advances by one month', () => {
      const result = nextMonth(REF_DATE);
      expect(result.getMonth()).toBe(1); // February
    });

    it('prevMonth goes back by one month', () => {
      const result = prevMonth(REF_DATE);
      expect(result.getMonth()).toBe(11); // December
      expect(result.getFullYear()).toBe(2025);
    });
  });

  // ── Parsing & Conversion ────────────────────────────────

  describe('toDate', () => {
    it('returns same Date object if given a Date', () => {
      const result = toDate(REF_DATE);
      expect(result).toBe(REF_DATE);
    });

    it('parses an ISO string into a Date', () => {
      const result = toDate('2026-01-23T10:30:00.000Z');
      expect(result).toBeInstanceOf(Date);
      expect(result.getFullYear()).toBe(2026);
    });

    it('parses a date-only ISO string', () => {
      const result = toDate('2026-01-23');
      expect(result).toBeInstanceOf(Date);
    });
  });

  describe('toISOString', () => {
    it('returns a valid ISO string', () => {
      const iso = toISOString(REF_DATE);
      expect(iso).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
    });

    it('roundtrips through toDate', () => {
      const iso = toISOString(REF_DATE);
      const parsed = toDate(iso);
      expect(parsed.getTime()).toBe(REF_DATE.getTime());
    });
  });
});
