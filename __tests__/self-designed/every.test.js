/**
 * Self-designed unit tests for every.js
 * Purpose: Test checking if all elements meet a condition
 */

import every from '../../src/every.js'

describe('every.js - Self-Designed Tests', () => {
  describe('Basic predicate checking', () => {
    test('should return true when all elements are greater than 0', () => {
      expect(every([1, 2, 3, 4], num => num > 0)).toBe(true);
    });

    test('should return false when not all elements match', () => {
      expect(every([1, 2, 0, 4], num => num > 0)).toBe(false);
    });

    test('should return true for empty array', () => {
      expect(every([], num => num > 0)).toBe(true);
    });
  });

  describe('Object validation', () => {
    test('should check if all products have required fields', () => {
      const products = [
        { name: 'Product1', price: 10 },
        { name: 'Product2', price: 20 }
      ];
      const hasRequired = every(products, p => p.name && p.price);
      expect(hasRequired).toBe(true);
    });

    test('should detect missing required fields', () => {
      const products = [
        { name: 'Product1', price: 10 },
        { name: 'Product2' } // missing price
      ];
      const hasRequired = every(products, p => p.name && p.price);
      expect(hasRequired).toBe(false);
    });

    test('should check if all items are available', () => {
      const items = [
        { available: true },
        { available: true },
        { available: false }
      ];
      expect(every(items, item => item.available)).toBe(false);
    });
  });

  describe('String validation', () => {
    test('should check if all strings are non-empty', () => {
      expect(every(['a', 'b', 'c'], str => str.length > 0)).toBe(true);
    });

    test('should detect empty string', () => {
      expect(every(['a', '', 'c'], str => str.length > 0)).toBe(false);
    });

    test('should check string patterns', () => {
      const emails = ['a@b.com', 'c@d.com'];
      const hasAtSign = every(emails, email => email.includes('@'));
      expect(hasAtSign).toBe(true);
    });
  });

  describe('E-commerce validation use cases', () => {
    test('should validate all form fields are filled', () => {
      const form = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com'
      };
      const fields = Object.values(form);
      expect(every(fields, field => field && field.length > 0)).toBe(true);
    });

    test('should detect incomplete form', () => {
      const form = {
        firstName: 'John',
        lastName: '',
        email: 'john@example.com'
      };
      const fields = Object.values(form);
      expect(every(fields, field => field && field.length > 0)).toBe(false);
    });

    test('should validate quantities are positive', () => {
      const items = [
        { product: 'Item1', quantity: 1 },
        { product: 'Item2', quantity: 2 },
        { product: 'Item3', quantity: 1 }
      ];
      expect(every(items, item => item.quantity > 0)).toBe(true);
    });
  });
});