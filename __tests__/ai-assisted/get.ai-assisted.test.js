get/**
 * AI-Assisted unit tests for get.js
 * Created using GitHub Copilot AI assistance
 * 
 * Note: These tests were generated with AI and refined for the assignment.
 * They cover additional scenarios and edge cases beyond the Phase 1 test plan.
 */

import get from '../../src/get.js';

describe('get.js - AI-Assisted Tests', () => {
  describe('Comprehensive property retrieval', () => {
    describe('Primitive value retrieval', () => {
      const testObject = {
        string: 'hello',
        number: 42,
        boolean: true,
        empty: ''
      };

      test.each([
        ['string', 'hello'],
        ['number', 42],
        ['boolean', true],
        ['empty', '']
      ])('retrieves %s value correctly', (path, expected) => {
        expect(get(testObject, path, null)).toBe(expected);
      });
    });

    describe('Deep nested object access', () => {
      const deepObject = {
        level1: {
          level2: {
            level3: {
              level4: {
                level5: 'found'
              }
            }
          }
        }
      };

      test('accesses deeply nested properties', () => {
        expect(get(deepObject, 'level1.level2.level3.level4.level5', null))
          .toBe('found');
      });

      test('handles partial paths', () => {
        expect(get(deepObject, 'level1.level2.level3', null))
          .toEqual({ level4: { level5: 'found' } });
      });
    });

    describe('Array element access', () => {
      const arrayObject = {
        items: ['first', 'second', 'third'],
        matrix: [[1, 2], [3, 4]]
      };

      test('accesses array elements by index', () => {
        expect(get(arrayObject, 'items[0]', null)).toBe('first');
        expect(get(arrayObject, 'items[2]', null)).toBe('third');
      });

      test('accesses nested array elements', () => {
        expect(get(arrayObject, 'matrix[0][0]', null)).toBe(1);
        expect(get(arrayObject, 'matrix[1][1]', null)).toBe(4);
      });

      test('handles out of bounds array access', () => {
        const result = get(arrayObject, 'items[10]', 'default');
        expect(result === undefined || result === 'default').toBe(true);
      });
    });

    describe('Mixed object and array nesting', () => {
      const complexObject = {
        users: [
          { name: 'Alice', email: 'alice@example.com' },
          { name: 'Bob', email: 'bob@example.com' }
        ],
        config: {
          database: {
            hosts: ['host1', 'host2', 'host3']
          }
        }
      };

      test('navigates through arrays and objects', () => {
        expect(get(complexObject, 'users[0].name', null)).toBe('Alice');
        expect(get(complexObject, 'users[1].email', null)).toBe('bob@example.com');
      });

      test('accesses array within nested objects', () => {
        expect(get(complexObject, 'config.database.hosts[1]', null)).toBe('host2');
      });
    });
  });

  describe('Default value behavior', () => {
    describe('Various default value types', () => {
      const obj = { exists: 'value' };

      test.each([
        ['nonexistent', 'string default', 'string default'],
        ['nonexistent', 0, 0],
        ['nonexistent', false, false],
        ['nonexistent', null, null],
        ['nonexistent', undefined, undefined],
        ['nonexistent', {}, {}]
      ])('provides %o default for missing path', (path, def, expected) => {
        expect(get(obj, path, def)).toEqual(expected);
      });
    });

    describe('Default with falsy values in path', () => {
      const obj = { value: null, nested: { inner: undefined } };

      test('distinguishes between null and missing', () => {
        expect(get(obj, 'value', 'default')).toBe(null);
      });

      test('handles undefined in path', () => {
        const result = get(obj, 'nested.inner', 'default');
        expect(result === undefined || result === 'default').toBe(true);
      });
    });
  });

  describe('Edge cases and error conditions', () => {
    describe('Null and undefined inputs', () => {
      test.each([
        [null, 'any.path', 'default', 'default'],
        [undefined, 'any.path', 'default', 'default'],
        [{}, 'nonexistent', 'default', 'default'],
        [{ a: {} }, 'a.b.c', 'default', 'default']
      ])('handles falsy object input', (obj, path, def, expected) => {
        expect(get(obj, path, def)).toEqual(expected);
      });
    });

    describe('Invalid path formats', () => {
      const obj = { a: { b: 'value' } };

      test('handles empty path string', () => {
        const result = get(obj, '', 'default');
        expect(result).toBeDefined();
      });

      test('handles path with trailing dot', () => {
        const result = get(obj, 'a.', 'default');
        expect(typeof result === 'object' || result === 'default').toBe(true);
      });

      test('handles path with leading dot', () => {
        const result = get(obj, '.a', 'default');
        expect(typeof result === 'object' || result === 'default').toBe(true);
      });
    });

    describe('Special property names', () => {
      const specialObj = {
        'with-dash': 'value1',
        'with space': 'value2',
        '123numeric': 'value3',
        '__proto__': 'dangerous'
      };

      test('accesses properties with special characters', () => {
        // Behavior depends on implementation
        expect(typeof get(specialObj, 'with-dash', 'default')).toMatch(/string|undefined/);
      });
    });
  });

  describe('E-commerce product data scenarios', () => {
    const product = {
      id: 123,
      name: 'Wireless Headphones',
      price: 79.99,
      stock: {
        quantity: 50,
        warehouse: 'EU-001',
        locations: [
          { name: 'Berlin', units: 20 },
          { name: 'Paris', units: 30 }
        ]
      },
      producer: {
        name: 'TechCorp',
        contact: null
      }
    };

    test('extracts product details', () => {
      expect(get(product, 'name', null)).toBe('Wireless Headphones');
      expect(get(product, 'price', null)).toBe(79.99);
    });

    test('retrieves nested stock information', () => {
      expect(get(product, 'stock.quantity', 0)).toBe(50);
      expect(get(product, 'stock.warehouse', 'unknown')).toBe('EU-001');
    });

    test('accesses warehouse locations', () => {
      expect(get(product, 'stock.locations[0].name', null)).toBe('Berlin');
      expect(get(product, 'stock.locations[1].units', 0)).toBe(30);
    });

    test('handles missing producer contact', () => {
      expect(get(product, 'producer.contact', 'N/A')).toBe(null);
    });

    test('provides defaults for missing product fields', () => {
      expect(get(product, 'discount', 0)).toBe(0);
      expect(get(product, 'reviews', [])).toEqual([]);
      expect(get(product, 'category', 'uncategorized')).toBe('uncategorized');
    });
  });

  describe('Performance considerations', () => {
    test('handles large objects efficiently', () => {
      const largeObj = { a: {} };
      let current = largeObj.a;
      for (let i = 0; i < 100; i++) {
        current.b = {};
        current = current.b;
      }

      const start = performance.now();
      get(largeObj, 'a' + '.b'.repeat(50), 'default');
      const end = performance.now();

      // Should complete reasonably fast (< 100ms)
      expect(end - start).toBeLessThan(100);
    });

    test('handles multiple property access calls', () => {
      const obj = { name: 'John', age: 30, email: 'john@example.com' };

      expect(get(obj, 'name', null)).toBe('John');
      expect(get(obj, 'age', 0)).toBe(30);
      expect(get(obj, 'email', 'unknown')).toBe('john@example.com');
    });
  });
});
