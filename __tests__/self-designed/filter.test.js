/**
 * Self-designed unit tests for filter.js
 * Purpose: Test array filtering for narrowing down product lists
 */

import filter from '../../src/filter.js';

describe('filter.js - Self-Designed Tests', () => {
  describe('Basic filtering', () => {
    test('should filter numbers greater than 5', () => {
      const result = filter([1, 5, 10, 3, 7], num => num > 5);
      expect(result).toEqual([10, 7]);
    });

    test('should filter even numbers', () => {
      const result = filter([1, 2, 3, 4, 5, 6], num => num % 2 === 0);
      expect(result).toEqual([2, 4, 6]);
    });

    test('should return an empty array when no match found', () => {
      const result = filter([1, 2, 3], num => num > 10);
      expect(result).toEqual([]);
    });
  });

  describe('Object filtering', () => {
    test('should filter products by price', () => {
      const products = [
        { name: 'Product1', price: 10 },
        { name: 'Product2', price: 50 },
        { name: 'Product3', price: 20 },
      ];
      const result = filter(products, product => product.price > 15);
      expect(result.length).toBe(2);
      expect(result[0].name).toBe('Product2');
    });

    test('should filter products by category', () => {
      const products = [
        { name: 'Laptop', category: 'electronics' },
        { name: 'Book', category: 'books' },
        { name: 'Phone', category: 'electronics' }
      ];
      const result = filter(products, product => product.category === 'electronics');
      expect(result.length).toBe(2);
      expect(result[0].name).toBe('Laptop');
    });

    test('should filter products by availability', () => {
      const products = [
        { name: 'Product1', available: true },
        { name: 'Product2', available: false },
        { name: 'Product3', available: true }
      ];
      const result = filter(products, product => product.available);
      expect(result.length).toBe(2);
    });
  });

  describe('Edge cases', () => {
    test('should handle empty array', () => {
      const result = filter([], x => x > 0);
      expect(result).toEqual([]);
    });

    test('should return all when predicate always true', () => {
      const result = filter([1, 2, 3], () => true);
      expect(result).toEqual([1, 2, 3]);
    });

    test('should return none when predicate always false', () => {
      const result = filter([1, 2, 3], () => false);
      expect(result).toEqual([]);
    });
  });
});