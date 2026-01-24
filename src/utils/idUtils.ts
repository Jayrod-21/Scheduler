/**
 * ID Utilities
 * Helper functions for generating unique identifiers.
 */

import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique ID for blocks, categories, etc.
 */
export function generateId(): string {
  return uuidv4();
}

/**
 * Generate a prefixed ID for better debugging.
 */
export function generatePrefixedId(prefix: string): string {
  return `${prefix}-${uuidv4().slice(0, 8)}`;
}
