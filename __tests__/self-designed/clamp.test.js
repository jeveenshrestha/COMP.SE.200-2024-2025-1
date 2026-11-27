/**
 * Self-designed unit tests for clamp.js
 * Purpose: Test value clamping to keep quantities within allowed limits
 */

import clamp from '../../src/clamp.js';

describe('clamp.js - Self-Designed Tests', () => {
  describe('Basic clamping', () => {
    test('should return value when within range', () => {
      expect(clamp(5, 1, 10)).toBe(5);
    });

    test('should return min when value is below range', () => {
      expect(clamp(-5, 1, 10)).toBe(1);
    });

    test('should return max when value is above range', () => {
      expect(clamp(15, 1, 10)).toBe(10);
    });
  });

  describe('Boundary values', () => {
    test('should return value at minimum boundary', () => {
      expect(clamp(1, 1, 10)).toBe(1);
    });

    test('should return value at maximum boundary', () => {
      expect(clamp(10, 1, 10)).toBe(10);
    });

    test('should handle min equals max', () => {
      expect(clamp(5, 5, 5)).toBe(5);
    });
  });

  describe('Negative values', () => {
    test('should handle negative range', () => {
      expect(clamp(-5, -10, -1)).toBe(-5);
    });

    test('should clamp to negative minimum', () => {
      expect(clamp(-15, -10, -1)).toBe(-10);
    });

    test('should handle range crossing zero', () => {
      expect(clamp(0, -5, 5)).toBe(0);
    });
  });

  describe('Decimal values', () => {
    test('should handle decimal values', () => {
      expect(clamp(2.5, 1.0, 5.0)).toBe(2.5);
    });

    test('should clamp decimal below range', () => {
      expect(clamp(0.5, 1.0, 5, 0)).toBe(1.0);
    });

    test('should clamp decimal above range', () => {
      expect(clamp(5.5, 1.0, 5.0)).toBe(5.0);
    });
  });

  describe('E-commerce use cases', () => {
    test('should limit quantity to max allowed', () => {
      // User tries to buy 1000 items, max is 10
      expect(clamp(1000, 1, 10)).toBe(10);
    });

    test('should ensure minimum quantity of 1', () => {
      // User tries to buy 0 item
      expect(clamp(0, 1, 10)).toBe(1);
    });

    test('should validate discount percentage', () => {
      // Discount should be between 0 and 100
      expect(clamp(150, 0, 100)).toBe(100);
      expect(clamp(-10, 0, 100)).toBe(0);
    });

    test('should limit item quantity in cart', () => {
      const quantity = 25;
      const maxPerOrder = 20;
      expect(clamp(quantity, 1, maxPerOrder)).toBe(maxPerOrder);
    });

    test('should validate stock quantity', () => {
      const requestedQty = 500;
      const stockQty = 100;
      expect(clamp(requestedQty, 0, stockQty)).toBe(stockQty);
    });

    test('should ensure price is within valid range', () => {
      const price = 999.99;
      const maxPrice = 500.00;
      expect(clamp(price, 0, maxPrice)).toBe(maxPrice);
    });
  });

  describe('Edge cases', () => {
    test('should handle very large numbers', () => {
      expect(clamp(999999999, 1, 100)).toBe(100);
    });

    test('should handle very small numbers', () => {
      expect(clamp(0.0001, 1, 100)).toBe(1);
    });

    test('should handle zero in range', () => {
      expect(clamp(0, 0, 10)).toBe(0);
    });
  });
});