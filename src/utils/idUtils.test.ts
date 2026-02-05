import { describe, it, expect } from 'vitest';
import { generateId, generatePrefixedId } from './idUtils';

describe('idUtils', () => {
  describe('generateId', () => {
    it('returns a string', () => {
      expect(typeof generateId()).toBe('string');
    });

    it('returns a valid UUID v4 format', () => {
      const id = generateId();
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
      expect(id).toMatch(uuidRegex);
    });

    it('generates unique IDs', () => {
      const ids = new Set(Array.from({ length: 100 }, () => generateId()));
      expect(ids.size).toBe(100);
    });
  });

  describe('generatePrefixedId', () => {
    it('starts with the given prefix', () => {
      const id = generatePrefixedId('cat');
      expect(id.startsWith('cat-')).toBe(true);
    });

    it('has 8 hex characters after the prefix', () => {
      const id = generatePrefixedId('block');
      const suffix = id.replace('block-', '');
      expect(suffix).toMatch(/^[0-9a-f]{8}$/);
    });

    it('generates unique prefixed IDs', () => {
      const ids = new Set(
        Array.from({ length: 50 }, () => generatePrefixedId('test'))
      );
      expect(ids.size).toBe(50);
    });

    it('works with different prefixes', () => {
      const catId = generatePrefixedId('cat');
      const blockId = generatePrefixedId('block');
      expect(catId.startsWith('cat-')).toBe(true);
      expect(blockId.startsWith('block-')).toBe(true);
    });
  });
});
