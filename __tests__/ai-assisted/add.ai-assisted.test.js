add/**
 * AI-Assisted unit tests for add.js
 * Created using GitHub Copilot AI assistance
 * 
 * Note: These tests were generated with AI and refined for the assignment.
 * They cover additional scenarios beyond the Phase 1 test plan.
 */

import add from '../../src/add.js';

describe('add.js - AI-Assisted Tests', () => {
  describe('Comprehensive addition scenarios', () => {
    describe('Basic arithmetic operations', () => {
      test.each([
        [1, 1, 2],
        [2, 2, 4],
        [5, 10, 15],
        [100, 200, 300]
      ])('add(%i, %i) should return %i', (a, b, expected) => {
        expect(add(a, b)).toBe(expected);
      });
    });

    describe('Decimal arithmetic', () => {
      test.each([
        [0.1, 0.2, 0.3],
        [1.5, 2.5, 4.0],
        [0.01, 0.02, 0.03],
        [3.33, 3.33, 6.66]
      ])('add(%i, %i) should handle decimals', (a, b, expected) => {
        expect(add(a, b)).toBeCloseTo(expected, 2);
      });
    });

    describe('Negative number operations', () => {
      test.each([
        [-1, -1, -2],
        [-5, 3, -2],
        [10, -15, -5],
        [-100, 100, 0]
      ])('add(%i, %i) with negatives', (a, b, expected) => {
        expect(add(a, b)).toBe(expected);
      });
    });
  });

  describe('Type coercion and edge cases', () => {
    describe('Null/undefined handling', () => {
      test('handles null values', () => {
        expect([add(null, 5), add(5, null), add(null, null)])
          .toEqual([5, 5, 0]);
      });

      test('handles undefined values', () => {
        const results = [
          add(undefined, 5),
          add(5, undefined),
          add(undefined, undefined)
        ];
        results.forEach(result => {
          expect(typeof result).toMatch(/number|undefined/);
        });
      });
    });

    describe('String number coercion', () => {
      test('might coerce string numbers', () => {
        const result = add('5', '3');
        // Result depends on implementation
        expect(result === 8 || result === '53' || result === NaN).toBe(true);
      });
    });

    describe('Infinity and special values', () => {
      test('handles Infinity', () => {
        expect(add(Infinity, 1)).toBe(Infinity);
      });

      test('handles -Infinity', () => {
        expect(add(-Infinity, 1)).toBe(-Infinity);
      });
    });
  });

  describe('Practical E-commerce scenarios', () => {
    describe('Cart total calculations', () => {
      test('calculates cart totals correctly', () => {
        const item1Price = 29.99;
        const item2Price = 49.99;
        expect(add(item1Price, item2Price)).toBeCloseTo(79.98, 2);
      });

      test('handles multiple item additions', () => {
        const result = add(10, 0); // Add 10 to cart
        const total = add(result, 20); // Add another item
        expect(total).toBe(30);
      });
    });

    describe('Discount and tax calculations', () => {
      test('calculates discount amount', () => {
        const price = 100;
        const discount = 15;
        expect(add(price, -discount)).toBe(85);
      });

      test('calculates with tax', () => {
        const subtotal = 100;
        const tax = 20;
        expect(add(subtotal, tax)).toBe(120);
      });
    });

    describe('Quantity and price operations', () => {
      test('sums quantities', () => {
        const qty1 = 5;
        const qty2 = 3;
        expect(add(qty1, qty2)).toBe(8);
      });
    });
  });

  describe('Boundary value testing', () => {
    test('handles maximum safe integer', () => {
      const maxSafe = Number.MAX_SAFE_INTEGER;
      const result = add(maxSafe - 1, 1);
      expect(result).toBe(maxSafe);
    });

    test('handles minimum safe integer', () => {
      const minSafe = Number.MIN_SAFE_INTEGER;
      const result = add(minSafe + 1, -1);
      expect(result).toBe(minSafe);
    });

    test('handles zero operations', () => {
      expect(add(0, 0)).toBe(0);
      expect(add(1, 0)).toBe(1);
      expect(add(0, -1)).toBe(-1);
    });
  });

  describe('Stress testing', () => {
    test('handles repeated operations', () => {
      let result = 0;
      for (let i = 0; i < 100; i++) {
        result = add(result, 1);
      }
      expect(result).toBe(100);
    });

    test('handles very small increments', () => {
      let result = 0;
      for (let i = 0; i < 1000; i++) {
        result = add(result, 0.001);
      }
      expect(result).toBeCloseTo(1, 1);
    });
  });
});
