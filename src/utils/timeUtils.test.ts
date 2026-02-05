import { describe, it, expect } from 'vitest';
import {
  formatTime,
  formatTime24,
  formatTimeRange,
  getTimeComponents,
  setTime,
  getDurationMinutes,
  addMinutesToDate,
  pixelToTime,
  timeToPixel,
  durationToPixels,
  snapToInterval,
  isTimeVisible,
  getGridHours,
  formatHourLabel,
} from './timeUtils';
import { TIME_CONFIG } from '../types/constants';

// Fixed reference date: January 23, 2026
const BASE_DATE = new Date(2026, 0, 23, 0, 0, 0);

describe('timeUtils', () => {
  // ── Formatting ──────────────────────────────────────────

  describe('formatTime', () => {
    it('formats morning time correctly', () => {
      const date = new Date(2026, 0, 23, 9, 30, 0);
      expect(formatTime(date)).toBe('9:30 AM');
    });

    it('formats afternoon time correctly', () => {
      const date = new Date(2026, 0, 23, 14, 15, 0);
      expect(formatTime(date)).toBe('2:15 PM');
    });

    it('formats noon correctly', () => {
      const date = new Date(2026, 0, 23, 12, 0, 0);
      expect(formatTime(date)).toBe('12:00 PM');
    });

    it('formats midnight correctly', () => {
      const date = new Date(2026, 0, 23, 0, 0, 0);
      expect(formatTime(date)).toBe('12:00 AM');
    });
  });

  describe('formatTime24', () => {
    it('formats in 24-hour format', () => {
      const date = new Date(2026, 0, 23, 14, 30, 0);
      expect(formatTime24(date)).toBe('14:30');
    });

    it('pads single-digit hours', () => {
      const date = new Date(2026, 0, 23, 9, 5, 0);
      expect(formatTime24(date)).toBe('09:05');
    });
  });

  describe('formatTimeRange', () => {
    it('formats a time range with dash separator', () => {
      const start = new Date(2026, 0, 23, 10, 0, 0);
      const end = new Date(2026, 0, 23, 11, 30, 0);
      expect(formatTimeRange(start, end)).toBe('10:00 AM - 11:30 AM');
    });

    it('handles AM to PM crossover', () => {
      const start = new Date(2026, 0, 23, 11, 0, 0);
      const end = new Date(2026, 0, 23, 13, 0, 0);
      expect(formatTimeRange(start, end)).toBe('11:00 AM - 1:00 PM');
    });
  });

  // ── Time Components ─────────────────────────────────────

  describe('getTimeComponents', () => {
    it('extracts hour and minute', () => {
      const date = new Date(2026, 0, 23, 14, 45, 0);
      const { hour, minute } = getTimeComponents(date);
      expect(hour).toBe(14);
      expect(minute).toBe(45);
    });

    it('handles midnight', () => {
      const { hour, minute } = getTimeComponents(BASE_DATE);
      expect(hour).toBe(0);
      expect(minute).toBe(0);
    });
  });

  describe('setTime', () => {
    it('sets hour and minute on a date', () => {
      const result = setTime(BASE_DATE, 14, 30);
      expect(result.getHours()).toBe(14);
      expect(result.getMinutes()).toBe(30);
    });

    it('preserves the date portion', () => {
      const result = setTime(BASE_DATE, 10, 0);
      expect(result.getFullYear()).toBe(2026);
      expect(result.getMonth()).toBe(0);
      expect(result.getDate()).toBe(23);
    });
  });

  // ── Duration ────────────────────────────────────────────

  describe('getDurationMinutes', () => {
    it('calculates duration between two times', () => {
      const start = new Date(2026, 0, 23, 10, 0, 0);
      const end = new Date(2026, 0, 23, 11, 30, 0);
      expect(getDurationMinutes(start, end)).toBe(90);
    });

    it('returns 0 for same time', () => {
      const date = new Date(2026, 0, 23, 10, 0, 0);
      expect(getDurationMinutes(date, date)).toBe(0);
    });

    it('returns negative for reversed times', () => {
      const start = new Date(2026, 0, 23, 11, 0, 0);
      const end = new Date(2026, 0, 23, 10, 0, 0);
      expect(getDurationMinutes(start, end)).toBe(-60);
    });
  });

  describe('addMinutesToDate', () => {
    it('adds minutes to a date', () => {
      const date = new Date(2026, 0, 23, 10, 0, 0);
      const result = addMinutesToDate(date, 45);
      expect(result.getHours()).toBe(10);
      expect(result.getMinutes()).toBe(45);
    });

    it('handles crossing hour boundary', () => {
      const date = new Date(2026, 0, 23, 10, 45, 0);
      const result = addMinutesToDate(date, 30);
      expect(result.getHours()).toBe(11);
      expect(result.getMinutes()).toBe(15);
    });
  });

  // ── Pixel Conversions ───────────────────────────────────

  describe('timeToPixel', () => {
    it('returns 0 for the start hour', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.START_HOUR, 0);
      expect(timeToPixel(date)).toBe(0);
    });

    it('returns HOUR_HEIGHT for one hour after start', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.START_HOUR + 1, 0);
      expect(timeToPixel(date)).toBe(TIME_CONFIG.HOUR_HEIGHT);
    });

    it('handles half-hour offsets', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.START_HOUR, 30);
      expect(timeToPixel(date)).toBe(TIME_CONFIG.HOUR_HEIGHT / 2);
    });
  });

  describe('pixelToTime', () => {
    it('returns start hour at pixel 0', () => {
      const result = pixelToTime(0, BASE_DATE);
      expect(result.getHours()).toBe(TIME_CONFIG.START_HOUR);
      expect(result.getMinutes()).toBe(0);
    });

    it('returns one hour later at HOUR_HEIGHT pixels', () => {
      const result = pixelToTime(TIME_CONFIG.HOUR_HEIGHT, BASE_DATE);
      expect(result.getHours()).toBe(TIME_CONFIG.START_HOUR + 1);
    });

    it('roundtrips with timeToPixel', () => {
      const original = setTime(BASE_DATE, 10, 0);
      const pixel = timeToPixel(original);
      const recovered = pixelToTime(pixel, BASE_DATE);
      expect(recovered.getHours()).toBe(10);
      expect(recovered.getMinutes()).toBe(0);
    });
  });

  describe('durationToPixels', () => {
    it('converts a 1-hour duration to HOUR_HEIGHT pixels', () => {
      const start = new Date(2026, 0, 23, 10, 0, 0);
      const end = new Date(2026, 0, 23, 11, 0, 0);
      expect(durationToPixels(start, end)).toBe(TIME_CONFIG.HOUR_HEIGHT);
    });

    it('converts a 30-min duration to half HOUR_HEIGHT', () => {
      const start = new Date(2026, 0, 23, 10, 0, 0);
      const end = new Date(2026, 0, 23, 10, 30, 0);
      expect(durationToPixels(start, end)).toBe(TIME_CONFIG.HOUR_HEIGHT / 2);
    });
  });

  // ── Snapping ────────────────────────────────────────────

  describe('snapToInterval', () => {
    it('snaps to nearest 15-minute mark', () => {
      const date = new Date(2026, 0, 23, 10, 7, 0);
      const snapped = snapToInterval(date, 15);
      expect(snapped.getMinutes()).toBe(0);
    });

    it('snaps 8 minutes up to 15', () => {
      const date = new Date(2026, 0, 23, 10, 8, 0);
      const snapped = snapToInterval(date, 15);
      expect(snapped.getMinutes()).toBe(15);
    });

    it('snaps to nearest 5-minute mark', () => {
      const date = new Date(2026, 0, 23, 10, 13, 0);
      const snapped = snapToInterval(date, 5);
      expect(snapped.getMinutes()).toBe(15);
    });

    it('keeps already-snapped times unchanged', () => {
      const date = new Date(2026, 0, 23, 10, 30, 0);
      const snapped = snapToInterval(date, 15);
      expect(snapped.getMinutes()).toBe(30);
    });
  });

  // ── Grid Helpers ────────────────────────────────────────

  describe('isTimeVisible', () => {
    it('returns true for a time within the grid range', () => {
      const date = new Date(2026, 0, 23, 12, 0, 0);
      expect(isTimeVisible(date)).toBe(true);
    });

    it('returns true for the start hour', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.START_HOUR, 0);
      expect(isTimeVisible(date)).toBe(true);
    });

    it('returns true for the end hour', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.END_HOUR, 0);
      expect(isTimeVisible(date)).toBe(true);
    });

    it('returns false for before start hour', () => {
      const date = setTime(BASE_DATE, TIME_CONFIG.START_HOUR - 1, 0);
      expect(isTimeVisible(date)).toBe(false);
    });
  });

  describe('getGridHours', () => {
    it('returns an array from START_HOUR to END_HOUR', () => {
      const hours = getGridHours();
      expect(hours[0]).toBe(TIME_CONFIG.START_HOUR);
      expect(hours[hours.length - 1]).toBe(TIME_CONFIG.END_HOUR);
    });

    it('has the expected length', () => {
      const hours = getGridHours();
      const expectedLength = TIME_CONFIG.END_HOUR - TIME_CONFIG.START_HOUR + 1;
      expect(hours).toHaveLength(expectedLength);
    });

    it('has consecutive hours', () => {
      const hours = getGridHours();
      for (let i = 1; i < hours.length; i++) {
        expect(hours[i]).toBe(hours[i - 1] + 1);
      }
    });
  });

  describe('formatHourLabel', () => {
    it('formats midnight as 12 AM', () => {
      expect(formatHourLabel(0)).toBe('12 AM');
    });

    it('formats noon as 12 PM', () => {
      expect(formatHourLabel(12)).toBe('12 PM');
    });

    it('formats morning hours', () => {
      expect(formatHourLabel(9)).toBe('9 AM');
    });

    it('formats afternoon hours', () => {
      expect(formatHourLabel(13)).toBe('1 PM');
      expect(formatHourLabel(17)).toBe('5 PM');
    });

    it('formats 11 AM and 11 PM', () => {
      expect(formatHourLabel(11)).toBe('11 AM');
      expect(formatHourLabel(23)).toBe('11 PM');
    });
  });
});
