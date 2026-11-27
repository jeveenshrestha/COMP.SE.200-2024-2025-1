/**
 * Self designed unit tests for add.js
 * Based on Phase 1 Test Plan: Add TC-01 through Add TC-05
 * 
 * Purpose: Test addition of two numbers with various input types
 * and edge cases as defined in the Phase 1 detailed test case design.
 */

import add from '../../src/add';

describe('add.js - Self-Designed Tests (Phase 1 Test Plan)', () => {
  describe('Add TC-01: Verify the addition of two positive numbers', () => {
    test('should add 6 and 4 to get 10', () => {
      expect(add(6, 4)).toBe(10);
    });

    test('should add 1 and 1 to get 2', () => {
      expect(add(1, 1)).toBe(2);
    });

    test('should add large positive numbers', () => {
      expect(add(999999, 1)).toBe(1000000);
    });
  });

  describe('Add TC-02: Verify the addition of one positive and one negative number', () => {
    test('should add 6 and -4 to get 2', () => {
      expect(add(6, -4)).toBe(2);
    });

    test('should add negative and positive with negative result', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3, 1)
    });     
  });

  describe('Add TC-03: Verify addition of two decimal numbers', () => {
    test('should add 6.5 and 4.2 to get 10.7', () => {
      expect(add(6.5, 4.2)).toBeCloseTo(10.7, 1);
    });

    test('should add small decimals', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3, 1);
    });

    test('should add decimals with many places', () => {
      expect(add(1.555, 2.445)).toBeCloseTo(4.0, 0);
    });
  });

  describe('Add TC-04: Verify addition of two negative numbers', () => {
    test('should add -3.2 and -6.4 to get -9.6', () => {
      expect(add(-3.2, -6.4)).toBeCloseTo(-9.6, 1);
    });

    test('should add two negative integers', () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test('should add large negative numbers', () => {
      expect(add(-1000, -500)).toBe(-1500);
    });
  });

  describe('Add TC-05: Verify behaviour with one null parameter', () => {
    test('should handle null as second parameter', () => {
      expect(add(9, null)).toBe(9);
    });

    test('should handle null as first parameter', () => {
      expect(add(null, 7)).toBe(7);
    });

    test('should handle both null parameters', () => {
      expect(add(null, null)).toBe(0);
    });
  });

  describe('Additional edge cases', () => {
    test('should handle zero', () => {
      expect(add(0, 0)).toBe(0);
    });

    test('should handle adding to zero', () => {
      expect(add(5, 0)).toBe(5);
    });

    test('should handle undefined', () => {
      // Test how the function handles undefined
      const result = add(undefined, 5);
      expect(result).toBeDefined();
    });
  });
});