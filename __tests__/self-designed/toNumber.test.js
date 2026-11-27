/**
 * Self-designed unit tests for toNumber.js
 * Purpose: Test conversion of values to numbers, used for user input validation
 */

import toNumber from '../../src/toNumber.js';

describe('toNumber.js - Self-Designed Tests', () => {
  describe('String to number conversion', () => {
    test('should convert numeric string to number', () => {
      expect(toNumber('42')).toBe(42);
    });

    test('should convert decimal string to number', () => {
      expect(toNumber('3.14')).toBeCloseTo(3.14, 2);
    });

    test('should convert negative string to number', () => {
      expect(toNumber('-5')).toBe(-5);
    });

    test('should handle zero string', () => {
      expect(toNumber('0')).toBe(0);
    });
  });

  describe('Number input', () => {
    test('should return number as-is', () => {
      expect(toNumber(42)).toBe(42);
    });

    test('should handle negative numbers', () => {
      expect(toNumber(-10)).toBe(-10);
    });

    test('should handle decimals', () => {
      expect(toNumber(3.14)).toBeCloseTo(3.14, 2);
    });
  });

  describe('Invalid input handling', () => {
    test('should handle non-numeric string', () => {
      const result = toNumber('abc');
      expect(isNaN(result) || result === 0 || result === NaN).toBe(true);
    });

    test('should handle empty string', () => {
      const result = toNumber('');
      expect(result === 0 || result === NaN).toBe(true);
    });

    test('should handle null', () => {
      const result = toNumber(null);
      expect(result === 0 || result === NaN).toBe(true);
    });

    test('should handle undefined', () => {
      const result = toNumber(undefined);
      expect(isNaN(result)).toBe(true);
    });
  });

  describe('Edge cases for E-commerce use', () => {
    test('should convert quantity strings to number', () => {
      expect(toNumber('5')).toBe(5);
    });

    test('should handle price as string', () => {
      expect(toNumber('19.99')).toBeCloseTo(19.99, 2);
    });

    test('should handle whitespace in string', () => {
      const result = toNumber('  42  ');
      expect(result === 42 || result === NaN).toBe(true);
    });
  });
});
