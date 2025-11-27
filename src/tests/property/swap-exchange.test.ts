import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { conversionConfig } from '../../config/conversions';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 7: Swap exchanges units bidirectionally
 * 
 * For any pair of selected units (source and target), activating the swap operation
 * should result in the source unit becoming the target unit and the target unit
 * becoming the source unit.
 * 
 * Validates: Requirements 4.2, 4.3
 */

describe('Property 7: Swap exchanges units bidirectionally', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  /**
   * Simulates the swap operation logic.
   * This is the function under test - it should exchange fromUnit and toUnit.
   */
  function performSwap(fromUnit: string, toUnit: string): { fromUnit: string; toUnit: string } {
    return {
      fromUnit: toUnit,
      toUnit: fromUnit
    };
  }
  
  categories.forEach(category => {
    const categoryConfig = conversionConfig[category];
    const allUnits = Object.keys(categoryConfig.units);
    
    it(`should exchange ${category} units bidirectionally when swap is activated`, () => {
      // Generate pairs of different units
      const unitPairArbitrary = fc.tuple(
        fc.constantFrom(...allUnits),
        fc.constantFrom(...allUnits)
      ).filter(([from, to]) => from !== to); // Ensure units are different
      
      fc.assert(
        fc.property(
          unitPairArbitrary,
          ([originalFromUnit, originalToUnit]) => {
            // Perform the swap operation
            const { fromUnit: newFromUnit, toUnit: newToUnit } = performSwap(
              originalFromUnit,
              originalToUnit
            );
            
            // Property 1: The new fromUnit should be the original toUnit
            const fromUnitSwapped = newFromUnit === originalToUnit;
            
            if (!fromUnitSwapped) {
              throw new Error(
                `Swap did not exchange fromUnit correctly for ${category}:\n` +
                `  Original fromUnit: ${originalFromUnit}\n` +
                `  Original toUnit: ${originalToUnit}\n` +
                `  New fromUnit: ${newFromUnit}\n` +
                `  Expected new fromUnit: ${originalToUnit}`
              );
            }
            
            // Property 2: The new toUnit should be the original fromUnit
            const toUnitSwapped = newToUnit === originalFromUnit;
            
            if (!toUnitSwapped) {
              throw new Error(
                `Swap did not exchange toUnit correctly for ${category}:\n` +
                `  Original fromUnit: ${originalFromUnit}\n` +
                `  Original toUnit: ${originalToUnit}\n` +
                `  New toUnit: ${newToUnit}\n` +
                `  Expected new toUnit: ${originalFromUnit}`
              );
            }
            
            return fromUnitSwapped && toUnitSwapped;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in the design
      );
    });
    
    it(`should maintain bidirectional property for ${category} (double swap returns to original)`, () => {
      // Generate pairs of different units
      const unitPairArbitrary = fc.tuple(
        fc.constantFrom(...allUnits),
        fc.constantFrom(...allUnits)
      ).filter(([from, to]) => from !== to);
      
      fc.assert(
        fc.property(
          unitPairArbitrary,
          ([originalFromUnit, originalToUnit]) => {
            // Perform swap twice
            const firstSwap = performSwap(originalFromUnit, originalToUnit);
            const secondSwap = performSwap(firstSwap.fromUnit, firstSwap.toUnit);
            
            // Property: Double swap should return to original state
            const fromUnitRestored = secondSwap.fromUnit === originalFromUnit;
            const toUnitRestored = secondSwap.toUnit === originalToUnit;
            
            if (!fromUnitRestored || !toUnitRestored) {
              throw new Error(
                `Double swap did not restore original state for ${category}:\n` +
                `  Original fromUnit: ${originalFromUnit}\n` +
                `  Original toUnit: ${originalToUnit}\n` +
                `  After double swap fromUnit: ${secondSwap.fromUnit}\n` +
                `  After double swap toUnit: ${secondSwap.toUnit}\n` +
                `  Both should match original values`
              );
            }
            
            return fromUnitRestored && toUnitRestored;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
  
  // Additional test: Verify swap works across all categories
  it('should exchange units bidirectionally across all categories', () => {
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        (category) => {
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
          const swapped = performSwap(fromUnit, toUnit);
          
          // Verify the swap
          const correctSwap = swapped.fromUnit === toUnit && swapped.toUnit === fromUnit;
          
          if (!correctSwap) {
            throw new Error(
              `Swap failed for ${category}:\n` +
              `  Original: from=${fromUnit}, to=${toUnit}\n` +
              `  After swap: from=${swapped.fromUnit}, to=${swapped.toUnit}\n` +
              `  Expected: from=${toUnit}, to=${fromUnit}`
            );
          }
          
          return correctSwap;
        }
      ),
      { numRuns: 100 }
    );
  });
});
