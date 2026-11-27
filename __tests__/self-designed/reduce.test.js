/**
 * Self-designed unit tests for reduce.js
 * Purpose: Test array reduction functionality for summing cart items
 * 
 */

import reduce from '../../src/reduce.js'

describe('reduce.js - Self-Designed Tests', () => {
  describe('Basic reduction with numeric accumulator', () => {
    test('should sum array of numbers', () => {
      const result = reduce([1, 2, 3, 4], (sum, num) => sum + num, 0);
      expect(result).toBe(10);
    });

    test('should sum prices in cart', () => {
      const prices = [10.5, 20.0, 15.5];
      const total = reduce(prices, (sum, price) => sum + price, 0);
      expect(total).toBeCloseTo(46.0, 1);
    });

    test('should handle empty array with initial value', () => {
      const result = reduce([], (sum, num) => sum + num, 0);
      expect(result).toBe(0);
    });

    test('should work without initial value', () => {
      const result = reduce([1, 2, 3], (sum, num) => sum + num);
      expect(result).toBe(6);
    });
  });

  describe('Reduction with object accumulator', () => {
    test('should count items by category', () => {
      const items = [
        { category: 'food', count: 5 },
        { category: 'food', count: 3 },
        { category: 'book', count: 2 },
      ];
      const result = reduce(items, (acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.count;
        return acc;
      }, {});
      expect(result.food).toBe(8);
      expect(result.book).toBe(2);
    });
  });

  describe('Edge cases', () => {
    test('should handle negative numbers', () => {
      const result = reduce([10, -5, 3], (sum, num) => sum + num, 0);
      expect(result).toBe(8);
    });

    test('should handle decimals', () => {
      const result = reduce([0.1, 0.2, 0.3], (sum, num) => sum + num, 0);
      expect(result).toBeCloseTo(0.6, 1);
    });
  });
});