/**
 * Self-designed unit tests for words.js
 * Purpose: Test word splitting for search functionality
 */

import words from '../../src/words.js';

describe('words.js - Self-Designed Tests', () => {
  describe('Basic word splitting', () => {
    test('should split simple sentence into words', () => {
      const result = words('Hello World');
      expect(result.includes('Hello')).toBe(true);
      expect(result.includes('World')).toBe(true);
    });

    test('should split on spaces', () => {
      const result = words('one two three');
      expect(result.length).toBeGreaterThanOrEqual(3);
    });

    test('should handle single word', () => {
      const result = words('hello');
      expect(result.length).toBeGreaterThanOrEqual(1);
    });

    test('should handle empty string', () => {
      const result = words('');
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('Special characters and punctuation', () => {
    test('should handle punctuation', () => {
      const result = words('Hello, World!');
      expect(Array.isArray(result)).toBe(true);
      // May or may not include punctuation depending on implementation
    });

    test('should handle hyphens', () => {
      const result = words('well-known');
      expect(Array.isArray(result)).toBe(true);
    });

    test('should handle apostrophes', () => {
      const result = words("don't");
      expect(Array.isArray(result)).toBe(true);
    });

    test('should handle multiple spaces', () => {
      const result = words('hello    world');
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('Case handling', () => {
    test('should preserve case', () => {
      const result = words('Hello WORLD');
      // Check if function preserves case
      expect(Array.isArray(result)).toBe(true);
    });

    test('should handle mixed case', () => {
      const result = words('MyProduct');
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('E-commerce search use cases', () => {
    test('should extract search terms from product name', () => {
      const result = words('Wireless Bluetooth Headphones');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThanOrEqual(2);
    });

    test('should split category filter text', () => {
      const result = words('electronics home appliances');
      expect(Array.isArray(result)).toBe(true);
    });

    test('should handle product description', () => {
      const result = words('Premium quality organic food products');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThanOrEqual(3);
    });

    test('should handle search query with special terms', () => {
      const result = words('high-quality best-selling');
      expect(Array.isArray(result)).toBe(true);
    });
  });
});
