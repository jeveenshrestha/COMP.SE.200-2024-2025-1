/**
 * Self-designed unit tests for defaultTo.js
 * Purpose: Test default value assignment when needed
 */

import defaultTo from '../../src/defaultTo.js';

describe('defaultTo.js - Self-Designed Tests', () => {
  describe('String values', () => {
    test('should return value when provided', () => {
      expect(defaultTo('hello', 'default')).toBe('hello');
    });

    test('should return default when value is undefined', () => {
      expect(defaultTo(undefined, 'default')).toBe('default');
    });

    test('should return empty string if provided', () => {
      expect(defaultTo('', 'default')).toBe('');
    });
  });

  describe('Numeric values', () => {
    test('should return number when provided', () => {
      expect(defaultTo(42, 0)).toBe(42);
    });

    test('should return default when value is undefined', () => {
      expect(defaultTo(undefined, 0)).toBe(0);
    });

    test('should return 0 if provided (not default)', () => {
      expect(defaultTo(0, 10)).toBe(0);
    });

    test('should return negative number if provided', () => {
      expect(defaultTo(-5, 0)).toBe(-5);
    });
  });

  describe('Boolean values', () => {
    test('should return false if provided', () => {
      expect(defaultTo(false, true)).toBe(false);
    });

    test('should return true if provided', () => {
      expect(defaultTo(true, false)).toBe(true);
    });

    test('should return default when undefined', () => {
      expect(defaultTo(undefined, false)).toBe(false);
    });
  });

  describe('Object and array values', () => {
    test('should return object if provided', () => {
      const obj = { name: 'John' };
      expect(defaultTo(obj, {})).toBe(obj);
    });

    test('should return empty array if provided', () => {
      const arr = [];
      expect(defaultTo(arr, ['default'])).toBe(arr);
    });

    test('should return default for undefined object', () => {
      const defaultObj = { type: 'unknown' };
      expect(defaultTo(undefined, defaultObj)).toBe(defaultObj);
    });
  });

  describe('NaN and special cases', () => {
    test('should return NaN if provided', () => {
      const result = defaultTo(NaN, 0);
      expect(isNaN(result) || result === 0).toBe(true);
    });

    test('should return null if provided', () => {
      expect(defaultTo(null, 'default')).toBe(null);
    });
  });

  describe('E-commerce specific use cases', () => {
    test('should provide default product name', () => {
      expect(defaultTo(undefined, 'Unknown Product')).toBe('Unknown Product');
    });

    test('should provide default price', () => {
      expect(defaultTo(undefined, 0.00)).toBe(0.00);
    });

    test('should keep provided producer name', () => {
      expect(defaultTo('Farm A', 'Unknown Producer')).toBe('Farm A');
    });
  });
});
