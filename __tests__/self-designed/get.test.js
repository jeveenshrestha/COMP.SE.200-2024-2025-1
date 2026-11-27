/**
 * Self-designed unit tests for get.js
 * Based on Phase 1 Test Plan: Get TC-01 through Get TC-04
 * 
 * Purpose: Test safe retrieval of values from objects using dot notation
 * and default values as defined in the Phase 1 detailed test case design.
 */

import get from '../../src/get.js'

describe('get.js - Self-Designed Tests (Phase 1 Test Plan)', () => {
  describe('Get TC-01: Verify retrieval of an existing property', () => {
    test('should retrieve name property from object', () => {
      const obj = { name: 'John' };
      expect(get(obj, 'name', null)).toBe('John');
    });

    test('should retrieve string value', () => {
      const obj = { product: 'Laptop' };
      expect(get(obj, 'product', null)).toBe('Laptop');
    });

    test('should retrieve numberic value', () => {
      const obj = { price: 99.99 };
      expect(get(obj, 'price', null)).toBe(99.99);
    });

    test('should retrieve boolean value', () => {
      const obj = { available: true };
      expect(get(obj, 'available', null)).toBe(true);
    });
  });

  describe('Get TC-02: Verify retrieval of a nested property', () => {
    test('should retrieve deeply nested property', () => {
      const obj = { a: { b: { c: 3 } } };
      expect(get(obj, 'a.b.c', null)).toBe(3);
    });

    test('should retrieve product details from nested object', () => {
      const product = {
        info: {
          details: {
            price: 50,
            currency: 'EUR'
          }
        }
      };
      expect(get(product, 'info.details.price', null)).toBe(50);
    });

    test('should retrieve deeply nested string', () => {
      const obj = { level1: { level2: { level3: { level4: 'found' } } } };
      expect(get(obj, 'level1.level2.level3.level4', null)).toBe('found');
    });

    test('should handle array in path', () => {
      const obj = { items: [{ name: 'Item1' }] };
      expect(get(obj, 'items[0].name', null)).toBe('Item1');
    });
  });

  describe('Get TC-03: Verify default value for non-existing property', () => {
    test('should return default value when property does not exist', () => {
      const obj = { a: { b: 1 } };
      expect(get(obj, 'a.c', 'default')).toBe('default');
    });

    test('should return default for missing top-level property', () => {
      const obj = { name: 'John' };
      expect(get(obj, 'age', 0)).toBe(0);
    });

    test('should return default value as number', () => {
      const obj = { price: 10 };
      expect(get(obj, 'discount', 0)).toBe(0);
    });

    test('should return default value as string', () => {
      const obj = { firstName: 'John' };
      expect(get(obj, 'lastname', 'Unknown')).toBe('Unknown');
    });

    test('should return default for partially missing path', () => {
      const obj = { user: { name: 'John' } };
      expect(get(obj, 'user.profile.bio', 'No bio')).toBe('No bio');
    });
  });

  describe('Get TC-04: Verify behaviour when object is null', () => {
    test('should return default value when object is null', () => {
      expect(get(null, 'a.b.c', 'default')).toBe('default');
    });

    test('should return default when object is null with numeric default', () => {
      expect(get(null, 'any.path', 100)).toBe(100);
    });
  });

  describe('Additional edge cases', () => {
    test('should handle undefined object', () => {
      expect(get(undefined, 'a.b.c', 'default')).toBe('default');
    });

    test('should handle empty string path', () => {
      const obj = { name: 'John' };
      const result = get(obj, '', 'default');
      expect(result).toBeDefined();
    });

    test('should handle object with null values', () => {
      const obj = { name: null };
      expect(get(obj, 'name', 'default')).toBe(null);
    });

    test('should handle object with undefined values', () => {
      const obj = { name: undefined };
      const result = get(obj, 'name', 'default');
      expect(result === undefined || result == 'default').toBe(true);
    });

    test('should handle array of objects', () => {
      const obj = {
        products: [
          { id: 1, name: 'Product1' },
          { id: 2, name: 'Product2' }
        ]
      };
      expect(get(obj, 'products[0].name', 'default')).toBe('Product1')
    });
  });
})