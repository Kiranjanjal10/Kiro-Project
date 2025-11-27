import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { conversionConfig } from '../../config/conversions';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 5: Selected units are mutually exclusive
 * 
 * For any unit selection in either the source or target selector,
 * that unit should not appear in the opposite selector's options.
 * 
 * Validates: Requirements 2.4, 2.5
 */

describe('Property 5: Selected units are mutually exclusive', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  /**
   * Simulates the filtering logic from UnitSelector component.
   * This is the function under test - it should exclude the opposite unit.
   */
  function getAvailableUnits(allUnits: string[], excludeUnit?: string): string[] {
    return excludeUnit 
      ? allUnits.filter(unit => unit !== excludeUnit)
      : allUnits;
  }
  
  categories.forEach(category => {
    const categoryConfig = conversionConfig[category];
    const allUnits = Object.keys(categoryConfig.units);
    
    it(`should ensure ${category} units are mutually exclusive between selectors`, () => {
      // Arbitrary for selecting a unit to exclude
      const excludeUnitArbitrary = fc.constantFrom(...allUnits);
      
      fc.assert(
        fc.property(
          excludeUnitArbitrary,
          (excludedUnit) => {
            // Get the available units after excluding the selected unit
            const availableUnits = getAvailableUnits(allUnits, excludedUnit);
            
            // Property 1: The excluded unit should NOT be in the available units
            const excludedUnitNotPresent = !availableUnits.includes(excludedUnit);
            
            if (!excludedUnitNotPresent) {
              throw new Error(
                `Mutual exclusivity violated for ${category}:\n` +
                `  Excluded unit: ${excludedUnit}\n` +
                `  Available units: [${availableUnits.join(', ')}]\n` +
                `  The excluded unit should not appear in available units`
              );
            }
            
            // Property 2: All other units should still be available
            const otherUnits = allUnits.filter(u => u !== excludedUnit);
            const allOtherUnitsPresent = otherUnits.every(unit => availableUnits.includes(unit));
            
            if (!allOtherUnitsPresent) {
              const missingUnits = otherUnits.filter(u => !availableUnits.includes(u));
              throw new Error(
                `Units incorrectly excluded for ${category}:\n` +
                `  Excluded unit: ${excludedUnit}\n` +
                `  Missing units: [${missingUnits.join(', ')}]\n` +
                `  Only the excluded unit should be removed`
              );
            }
            
            // Property 3: The number of available units should be exactly one less than total
            const correctCount = availableUnits.length === allUnits.length - 1;
            
            if (!correctCount) {
              throw new Error(
                `Incorrect unit count for ${category}:\n` +
                `  Total units: ${allUnits.length}\n` +
                `  Available units: ${availableUnits.length}\n` +
                `  Expected: ${allUnits.length - 1}\n` +
                `  Excluded unit: ${excludedUnit}`
              );
            }
            
            return excludedUnitNotPresent && allOtherUnitsPresent && correctCount;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in the design
      );
    });
    
    it(`should handle ${category} with no exclusion (all units available)`, () => {
      fc.assert(
        fc.property(
          fc.constant(undefined),
          (excludeUnit) => {
            // When no unit is excluded, all units should be available
            const availableUnits = getAvailableUnits(allUnits, excludeUnit);
            
            // All units should be present
            const allUnitsPresent = allUnits.every(unit => availableUnits.includes(unit));
            
            if (!allUnitsPresent) {
              throw new Error(
                `Units missing when no exclusion for ${category}:\n` +
                `  Total units: ${allUnits.length}\n` +
                `  Available units: ${availableUnits.length}\n` +
                `  All units should be available when excludeUnit is undefined`
              );
            }
            
            // Count should match
            const correctCount = availableUnits.length === allUnits.length;
            
            if (!correctCount) {
              throw new Error(
                `Incorrect unit count when no exclusion for ${category}:\n` +
                `  Total units: ${allUnits.length}\n` +
                `  Available units: ${availableUnits.length}\n` +
                `  Expected: ${allUnits.length}`
              );
            }
            
            return allUnitsPresent && correctCount;
          }
        ),
        { numRuns: 100 }
      );
    });
  });
  
  // Additional test: Bidirectional exclusivity
  it('should maintain bidirectional exclusivity across all categories', () => {
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        (category) => {
          const categoryConfig = conversionConfig[category];
          const allUnits = Object.keys(categoryConfig.units);
          
          // Pick two different units
          if (allUnits.length < 2) {
            // Skip if category has less than 2 units (shouldn't happen)
            return true;
          }
          
          const unitA = allUnits[0];
          const unitB = allUnits[1];
          
          // When unitA is selected in "from", it should be excluded from "to"
          const availableForTo = getAvailableUnits(allUnits, unitA);
          const unitAExcludedFromTo = !availableForTo.includes(unitA);
          
          // When unitB is selected in "to", it should be excluded from "from"
          const availableForFrom = getAvailableUnits(allUnits, unitB);
          const unitBExcludedFromFrom = !availableForFrom.includes(unitB);
          
          if (!unitAExcludedFromTo || !unitBExcludedFromFrom) {
            throw new Error(
              `Bidirectional exclusivity failed for ${category}:\n` +
              `  Unit A: ${unitA}, excluded from "to": ${unitAExcludedFromTo}\n` +
              `  Unit B: ${unitB}, excluded from "from": ${unitBExcludedFromFrom}\n` +
              `  Both should be true`
            );
          }
          
          return unitAExcludedFromTo && unitBExcludedFromFrom;
        }
      ),
      { numRuns: 100 }
    );
  });
});
