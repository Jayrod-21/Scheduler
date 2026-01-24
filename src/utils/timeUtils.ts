/**
 * Time Utilities
 * Helper functions for time calculations and formatting.
 */

import { format, setHours, setMinutes, differenceInMinutes, addMinutes } from 'date-fns';
import { TIME_CONFIG } from '../types/constants';

/**
 * Format a time for display.
 * @example "10:30 AM"
 */
export function formatTime(date: Date): string {
  return format(date, 'h:mm a');
}

/**
 * Format a time in 24-hour format.
 * @example "14:30"
 */
export function formatTime24(date: Date): string {
  return format(date, 'HH:mm');
}

/**
 * Format a time range for display.
 * @example "10:30 AM - 11:30 AM"
 */
export function formatTimeRange(start: Date, end: Date): string {
  return `${formatTime(start)} - ${formatTime(end)}`;
}

/**
 * Get the hour and minute from a Date.
 */
export function getTimeComponents(date: Date): { hour: number; minute: number } {
  return {
    hour: date.getHours(),
    minute: date.getMinutes(),
  };
}

/**
 * Set the time on a date.
 */
export function setTime(date: Date, hour: number, minute: number): Date {
  return setMinutes(setHours(date, hour), minute);
}

/**
 * Calculate the duration between two dates in minutes.
 */
export function getDurationMinutes(start: Date, end: Date): number {
  return differenceInMinutes(end, start);
}

/**
 * Add minutes to a date.
 */
export function addMinutesToDate(date: Date, minutes: number): Date {
  return addMinutes(date, minutes);
}

/**
 * Convert a pixel position to a time (Date) on a given day.
 * Uses TIME_CONFIG for hour height and start hour.
 */
export function pixelToTime(pixel: number, baseDate: Date): Date {
  const totalMinutes = (pixel / TIME_CONFIG.HOUR_HEIGHT) * 60;
  const hour = Math.floor(totalMinutes / 60) + TIME_CONFIG.START_HOUR;
  const minute = Math.round(totalMinutes % 60);
  return setTime(baseDate, hour, minute);
}

/**
 * Convert a time (Date) to a pixel position.
 * Returns the Y offset from the top of the time grid.
 */
export function timeToPixel(date: Date): number {
  const hour = date.getHours();
  const minute = date.getMinutes();
  const hourOffset = hour - TIME_CONFIG.START_HOUR;
  return (hourOffset + minute / 60) * TIME_CONFIG.HOUR_HEIGHT;
}

/**
 * Calculate the height in pixels for a time block.
 */
export function durationToPixels(startTime: Date, endTime: Date): number {
  const durationMinutes = getDurationMinutes(startTime, endTime);
  return (durationMinutes / 60) * TIME_CONFIG.HOUR_HEIGHT;
}

/**
 * Snap a time to the nearest interval (e.g., 5 or 15 minutes).
 */
export function snapToInterval(date: Date, intervalMinutes: number): Date {
  const minutes = date.getMinutes();
  const snapped = Math.round(minutes / intervalMinutes) * intervalMinutes;
  return setMinutes(date, snapped);
}

/**
 * Check if a time is within the visible grid range.
 */
export function isTimeVisible(date: Date): boolean {
  const hour = date.getHours();
  return hour >= TIME_CONFIG.START_HOUR && hour <= TIME_CONFIG.END_HOUR;
}

/**
 * Generate an array of hours for the time grid.
 */
export function getGridHours(): number[] {
  const hours: number[] = [];
  for (let h = TIME_CONFIG.START_HOUR; h <= TIME_CONFIG.END_HOUR; h++) {
    hours.push(h);
  }
  return hours;
}

/**
 * Format an hour for display on the time grid.
 * @example 13 -> "1 PM", 9 -> "9 AM"
 */
export function formatHourLabel(hour: number): string {
  if (hour === 0 || hour === 12) {
    return hour === 0 ? '12 AM' : '12 PM';
  }
  const period = hour < 12 ? 'AM' : 'PM';
  const displayHour = hour > 12 ? hour - 12 : hour;
  return `${displayHour} ${period}`;
}
