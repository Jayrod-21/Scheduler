/**
 * Date Utilities
 * Helper functions for date manipulation using date-fns.
 */

import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  addDays,
  subDays,
  addMonths,
  subMonths,
  isSameDay,
  isSameMonth as dateFnsIsSameMonth,
  isToday,
  parseISO,
  startOfDay,
  addWeeks,
  subWeeks,
} from 'date-fns';

// Re-export date-fns functions directly for components
export { isSameDay, isToday, addDays };

/**
 * Format a date for display in the header.
 * @example "Thursday, January 23, 2026"
 */
export function formatHeaderDate(date: Date): string {
  return format(date, 'EEEE, MMMM d, yyyy');
}

/**
 * Format a short date for the week strip.
 * @example "23"
 */
export function formatDayNumber(date: Date): string {
  return format(date, 'd');
}

/**
 * Format the day name for the week strip.
 * @example "Thu"
 */
export function formatDayName(date: Date): string {
  return format(date, 'EEE');
}

/**
 * Format month and year.
 * @example "January 2026"
 */
export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}

/**
 * Get all days in a week containing the given date.
 */
export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 0 }); // Sunday
  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    days.push(addDays(start, i));
  }
  return days;
}

/**
 * Get the start of the week (Sunday) for a given date.
 */
export function getWeekStart(date: Date): Date {
  return startOfWeek(date, { weekStartsOn: 0 });
}

/**
 * Get the end of the week (Saturday) for a given date.
 */
export function getWeekEnd(date: Date): Date {
  return endOfWeek(date, { weekStartsOn: 0 });
}

/**
 * Move to the next week.
 */
export function nextWeek(date: Date): Date {
  return addWeeks(date, 1);
}

/**
 * Move to the previous week.
 */
export function prevWeek(date: Date): Date {
  return subWeeks(date, 1);
}

/**
 * Move to the next day.
 */
export function nextDay(date: Date): Date {
  return addDays(date, 1);
}

/**
 * Move to the previous day.
 */
export function prevDay(date: Date): Date {
  return subDays(date, 1);
}

/**
 * Check if two dates are the same day.
 */
export function areSameDay(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}

/**
 * Check if a date is today.
 */
export function isDateToday(date: Date): boolean {
  return isToday(date);
}

/**
 * Get the start of a day (midnight).
 */
export function getDayStart(date: Date): Date {
  return startOfDay(date);
}

/**
 * Parse an ISO date string to a Date object.
 * If already a Date, returns it as-is.
 */
export function toDate(dateOrString: Date | string): Date {
  if (dateOrString instanceof Date) {
    return dateOrString;
  }
  return parseISO(dateOrString);
}

/**
 * Convert a Date to an ISO string for storage.
 */
export function toISOString(date: Date): string {
  return date.toISOString();
}

/**
 * Get the start of a month.
 */
export function getMonthStart(date: Date): Date {
  return startOfMonth(date);
}

/**
 * Get the end of a month.
 */
export function getMonthEnd(date: Date): Date {
  return endOfMonth(date);
}

/**
 * Move to the next month.
 */
export function nextMonth(date: Date): Date {
  return addMonths(date, 1);
}

/**
 * Move to the previous month.
 */
export function prevMonth(date: Date): Date {
  return subMonths(date, 1);
}

/**
 * Check if two dates are in the same month.
 */
export function isSameMonth(date1: Date, date2: Date): boolean {
  return dateFnsIsSameMonth(date1, date2);
}

/**
 * Get the full day name (e.g., "Monday").
 */
export function getDayName(date: Date): string {
  return format(date, 'EEEE');
}
