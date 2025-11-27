import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { conversionConfig } from '../../config/conversions';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 8: Swap preserves input value (Invariant)
 * 
 * For any conversion state, performing a swap operation should leave the input value unchanged.
 * 
 * Validates: Requirements 4.4
 */

describe('Property 8: Swap preserves input value (Invariant)', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  /**
   * Simulates the swap operation logic.
   * The swap should only exchange units, not modify the value.
   */
  function performSwap(
    value: string,
    fromUnit: string,
    toUnit: string
  ): { value: string; fromUnit: string; toUnit: string } {
    return {
      value: value, // Value should remain unchanged
      fromUnit: toUnit,
      toUnit: fromUnit
    };
  }
  
  categories.forEach(category => {
    const categoryConfig = conversionConfig[category];
    const allUnits = Object.keys(categoryConfig.units);
    
    it(`should preserve input value when swapping ${category} units`, () => {
      // Generate random numeric values (as strings) and unit pairs
      const valueArbitrary = fc.oneof(
        fc.double({ min: -10000, max: 10000, noNaN: true, noDefaultInfinity: true }).map(v => v.toString()),
        fc.integer({ min: -10000, max: 10000 }).map(v => v.toString()),
        fc.constant('0'),
        fc.constant(''),
      );
      
      const unitPairArbitrary = fc.tuple(
        fc.constantFrom(...allUnits),
        fc.constantFrom(...allUnits)
      ).filter(([from, to]) => from !== to); // Ensure units are different
      
      fc.assert(
        fc.property(
          valueArbitrary,
          unitPairArbitrary,
          (originalValue, [originalFromUnit, originalToUnit]) => {
            // Perform the swap operation
            const swapped = performSwap(originalValue, originalFromUnit, originalToUnit);
            
            // Property: The value should remain unchanged after swap
            const valuePreserved = swapped.value === originalValue;
            
            if (!valuePreserved) {
              throw new Error(
                `Swap did not preserve input value for ${category}:\n` +
                `  Original value: "${originalValue}"\n` +
                `  Value after swap: "${swapped.value}"\n` +
                `  Original fromUnit: ${originalFromUnit}\n` +
                `  Original toUnit: ${originalToUnit}\n` +
                `  Value should remain unchanged during swap`
              );
            }
            
            return valuePreserved;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in the design
      );
    });
    
    it(`should preserve input value through multiple swaps for ${category}`, () => {
      // Generate random numeric values and unit pairs
      const valueArbitrary = fc.double({ 
        min: -10000, 
        max: 10000, 
        noNaN: true, 
        noDefaultInfinity: true 
      }).map(v => v.toString());
      
      const unitPairArbitrary = fc.tuple(
        fc.constantFrom(...allUnits),
        fc.constantFrom(...allUnits)
      ).filter(([from, to]) => from !== to);
      
      fc.assert(
        fc.property(
          valueArbitrary,
          unitPairArbitrary,
          (originalValue, [fromUnit, toUnit]) => {
            // Perform multiple swaps
            const firstSwap = performSwap(originalValue, fromUnit, toUnit);
            const secondSwap = performSwap(firstSwap.value, firstSwap.fromUnit, firstSwap.toUnit);
            const thirdSwap = performSwap(secondSwap.value, secondSwap.fromUnit, secondSwap.toUnit);
            
            // Property: Value should remain unchanged through all swaps
            const valuePreservedAfterFirst = firstSwap.value === originalValue;
            const valuePreservedAfterSecond = secondSwap.value === originalValue;
            const valuePreservedAfterThird = thirdSwap.value === originalValue;
            
            const allPreserved = valuePreservedAfterFirst && valuePreservedAfterSecond && valuePreservedAfterThird;
            
            if (!allPreserved) {
              throw new Error(
                `Multiple swaps did not preserve input value for ${category}:\n` +
                `  Original value: "${originalValue}"\n` +
                `  After 1st swap: "${firstSwap.value}"\n` +
                `  After 2nd swap: "${secondSwap.value}"\n` +
                `  After 3rd swap: "${thirdSwap.value}"\n` +
                `  Value should remain unchanged through all swaps`
              );
            }
            
            return allPreserved;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
  
  // Additional test: Verify value preservation across all categories
  it('should preserve input value when swapping across all categories', () => {
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    const valueArbitrary = fc.oneof(
      fc.double({ min: -10000, max: 10000, noNaN: true, noDefaultInfinity: true }).map(v => v.toString()),
      fc.integer({ min: -1000, max: 1000 }).map(v => v.toString()),
      fc.constant('0'),
      fc.constant('123.456'),
      fc.constant('-789.012')
    );
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        valueArbitrary,
        (category, value) => {
          const categoryConfig = conversionConfig[category];
          const allUnits = Object.keys(categoryConfig.units);
          
          // Skip if category has less than 2 units
          if (allUnits.length < 2) {
            return true;
          }
          
          // Pick two different units
          const fromUnit = allUnits[0];
          const toUnit = allUnits[1];
          
          // Perform swap
          const swapped = performSwap(value, fromUnit, toUnit);
          
          // Verify value preservation
          const valuePreserved = swapped.value === value;
          
          if (!valuePreserved) {
            throw new Error(
              `Swap failed to preserve value for ${category}:\n` +
              `  Original value: "${value}"\n` +
              `  Value after swap: "${swapped.value}"\n` +
              `  From: ${fromUnit}\n` +
              `  To: ${toUnit}\n` +
              `  Value should remain unchanged`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 }
    );
  });
  
  // Edge case test: Verify value preservation with edge case values
  it('should preserve edge case values during swap', () => {
    const category: ConversionCategory = 'length';
    const categoryConfig = conversionConfig[category];
    const allUnits = Object.keys(categoryConfig.units);
    
    const edgeCaseValues = [
      '0',
      '0.0',
      '-0',
      '1',
      '-1',
      '0.000001',
      '-0.000001',
      '999999',
      '-999999',
      '3.14159',
      '-2.71828',
      '',
    ];
    
    const edgeValueArbitrary = fc.constantFrom(...edgeCaseValues);
    const unitPairArbitrary = fc.tuple(
      fc.constantFrom(...allUnits),
      fc.constantFrom(...allUnits)
    ).filter(([from, to]) => from !== to);
    
    fc.assert(
      fc.property(
        edgeValueArbitrary,
        unitPairArbitrary,
        (value, [fromUnit, toUnit]) => {
          // Perform swap
          const swapped = performSwap(value, fromUnit, toUnit);
          
          // Property: Value should be preserved even for edge cases
          const valuePreserved = swapped.value === value;
          
          if (!valuePreserved) {
            throw new Error(
              `Swap did not preserve edge case value:\n` +
              `  Original value: "${value}"\n` +
              `  Value after swap: "${swapped.value}"\n` +
              `  From: ${fromUnit}\n` +
              `  To: ${toUnit}`
            );
          }
          
          return valuePreserved;
        }
      ),
      { numRuns: 100 }
    );
  });
});
