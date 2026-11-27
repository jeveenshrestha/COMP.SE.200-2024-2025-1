/**
 * Self-designed unit tests for isEmpty.js
 * Purpose: Test checking if collections are empty
 */

import isEmpty from '../../src/isEmpty.js'

describe('isEmpty.js - Self-Designed Tests', () => {
  describe('Array checking', () => {
    test('should return true for empty array', () => {
      expect(isEmpty([])).toBe(true);
    });

    test('should return false for array with elements', () => {
      expect(isEmpty([1, 2, 3])).toBe(false);
    });

    test('should return false for array with one element', () => {
      expect(isEmpty([1])).toBe(false);
    });
  });

  describe('Object checking', () => {
    test('should return true for empty object', () => {
      expect(isEmpty({})).toBe(true);
    });

    test('should return false for object with properties', () => {
      expect(isEmpty({ name: 'John' })).toBe(false);
    });

    test('should return false for object with property value as 0', () => {
      expect(isEmpty({ count: 0 })).toBe(false);
    });
  });

  describe('String checking', () => {
    test('should return true for empty string', () => {
      expect(isEmpty('')).toBe(true);
    });

    test('should return false for non-empty string', () => {
      expect(isEmpty('hello')).toBe(false);
    });

    test('should return false for string with space', () => {
      expect(isEmpty(' ')).toBe(false);
    });
  });

  describe('Special values', () => {
    test('should return true for null', () => {
      const result = isEmpty(null);
      expect(result).toBe(true);
    });

    test('should handle undefined', () => {
      const result = isEmpty(undefined);
      expect(typeof result === 'boolean').toBe(true);
    });

    test('should return true for 0', () => {
      const result = isEmpty(0);
      expect(result).toBe(true);
    });

    test('should return true for false', () => {
      const result = isEmpty(false);
      expect(result).toBe(true);
    });
  });

  describe('E-commerce use cases', () => {
    test('should check if shopping cart is empty', () => {
      expect(isEmpty([])).toBe(true);
    });

    test('should detect items in cart', () => {
      const cart = [{ id: 1, item: 'Product' }];
      expect(isEmpty(cart)).toBe(false);
    });

    test('should check if search results are empty', () => {
      expect(isEmpty([])).toBe(true);
    });
  });
});