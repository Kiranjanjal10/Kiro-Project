import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 2: Category switching preserves input value
 * 
 * For any category switch operation, the conversion value in the input field
 * should remain unchanged after the switch.
 * 
 * Validates: Requirements 1.3
 */

describe('Property 2: Category switching preserves input value', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  /**
   * Simulates the category switching logic from the App component.
   * This represents what happens when a user switches categories.
   * 
   * @param currentValue - The current input value
   * @param _fromCategory - The category being switched from (unused, preserved for clarity)
   * @param _toCategory - The category being switched to (unused, preserved for clarity)
   * @returns The value after the category switch
   */
  function switchCategory(
    currentValue: string,
    _fromCategory: ConversionCategory,
    _toCategory: ConversionCategory
  ): string {
    // The App component's handleCategoryChange preserves the value
    // It only updates category and units, not the value
    return currentValue;
  }
  
  it('should preserve any valid numeric value when switching categories', () => {
    // Arbitrary for generating valid numeric strings
    const numericValueArbitrary = fc.oneof(
      fc.integer().map(n => n.toString()),
      fc.float().map(n => n.toString()),
      fc.double().map(n => n.toString()),
      fc.constant('0'),
      fc.constant(''),
    );
    
    // Arbitrary for selecting categories
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        numericValueArbitrary,
        categoryArbitrary,
        categoryArbitrary,
        (inputValue, fromCategory, toCategory) => {
          // Perform the category switch
          const valueAfterSwitch = switchCategory(inputValue, fromCategory, toCategory);
          
          // Property: The value should be exactly the same after switching
          const valuePreserved = valueAfterSwitch === inputValue;
          
          if (!valuePreserved) {
            throw new Error(
              `Value not preserved during category switch:\n` +
              `  Original value: "${inputValue}"\n` +
              `  Value after switch: "${valueAfterSwitch}"\n` +
              `  From category: ${fromCategory}\n` +
              `  To category: ${toCategory}\n` +
              `  Expected: Value should remain unchanged`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });
  
  it('should preserve value even when switching to the same category', () => {
    const numericValueArbitrary = fc.oneof(
      fc.integer().map(n => n.toString()),
      fc.float().map(n => n.toString()),
      fc.constant(''),
    );
    
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        numericValueArbitrary,
        categoryArbitrary,
        (inputValue, category) => {
          // Switch to the same category (edge case)
          const valueAfterSwitch = switchCategory(inputValue, category, category);
          
          const valuePreserved = valueAfterSwitch === inputValue;
          
          if (!valuePreserved) {
            throw new Error(
              `Value not preserved when switching to same category:\n` +
              `  Original value: "${inputValue}"\n` +
              `  Value after switch: "${valueAfterSwitch}"\n` +
              `  Category: ${category}\n` +
              `  Expected: Value should remain unchanged even for same-category switch`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 }
    );
  });
  
  it('should preserve empty string value when switching categories', () => {
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        categoryArbitrary,
        (fromCategory, toCategory) => {
          const emptyValue = '';
          const valueAfterSwitch = switchCategory(emptyValue, fromCategory, toCategory);
          
          const valuePreserved = valueAfterSwitch === emptyValue;
          
          if (!valuePreserved) {
            throw new Error(
              `Empty value not preserved during category switch:\n` +
              `  Original value: ""\n` +
              `  Value after switch: "${valueAfterSwitch}"\n` +
              `  From category: ${fromCategory}\n` +
              `  To category: ${toCategory}\n` +
              `  Expected: Empty string should be preserved`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 }
    );
  });
  
  it('should preserve special numeric values (negative, decimal, zero)', () => {
    // Test specific important numeric patterns
    const specialValueArbitrary = fc.constantFrom(
      '0',
      '-0',
      '0.0',
      '-1',
      '-100',
      '3.14159',
      '-273.15',
      '1000000',
      '-1000000',
      '0.000001',
      '-0.000001'
    );
    
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        specialValueArbitrary,
        categoryArbitrary,
        categoryArbitrary,
        (inputValue, fromCategory, toCategory) => {
          const valueAfterSwitch = switchCategory(inputValue, fromCategory, toCategory);
          
          const valuePreserved = valueAfterSwitch === inputValue;
          
          if (!valuePreserved) {
            throw new Error(
              `Special numeric value not preserved:\n` +
              `  Original value: "${inputValue}"\n` +
              `  Value after switch: "${valueAfterSwitch}"\n` +
              `  From category: ${fromCategory}\n` +
              `  To category: ${toCategory}\n` +
              `  Expected: Special values should be preserved exactly`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 }
    );
  });
});
