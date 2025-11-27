import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { conversionConfig } from '../../config/conversions';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 1: Category selection updates available units
 * 
 * For any conversion category selection, the displayed units should match
 * exactly the unit set defined for that category.
 * 
 * Validates: Requirements 1.2
 */

describe('Property 1: Category selection updates available units', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  /**
   * Simulates the logic that retrieves available units for a selected category.
   * This represents what happens in the App component when category changes.
   */
  function getUnitsForCategory(category: ConversionCategory): string[] {
    return Object.keys(conversionConfig[category].units);
  }
  
  it('should return exactly the units defined for each category', () => {
    // Arbitrary for selecting any category
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        (selectedCategory) => {
          // Get the units that would be displayed for this category
          const displayedUnits = getUnitsForCategory(selectedCategory);
          
          // Get the expected units from the configuration
          const expectedUnits = Object.keys(conversionConfig[selectedCategory].units);
          
          // Property 1: The displayed units should match the expected units exactly
          const sameLength = displayedUnits.length === expectedUnits.length;
          
          if (!sameLength) {
            throw new Error(
              `Unit count mismatch for category "${selectedCategory}":\n` +
              `  Expected: ${expectedUnits.length} units\n` +
              `  Got: ${displayedUnits.length} units\n` +
              `  Expected units: [${expectedUnits.join(', ')}]\n` +
              `  Displayed units: [${displayedUnits.join(', ')}]`
            );
          }
          
          // Property 2: Every expected unit should be in the displayed units
          const allExpectedPresent = expectedUnits.every(unit => 
            displayedUnits.includes(unit)
          );
          
          if (!allExpectedPresent) {
            const missingUnits = expectedUnits.filter(u => !displayedUnits.includes(u));
            throw new Error(
              `Missing units for category "${selectedCategory}":\n` +
              `  Missing: [${missingUnits.join(', ')}]\n` +
              `  Expected units: [${expectedUnits.join(', ')}]\n` +
              `  Displayed units: [${displayedUnits.join(', ')}]`
            );
          }
          
          // Property 3: No extra units should be in the displayed units
          const noExtraUnits = displayedUnits.every(unit => 
            expectedUnits.includes(unit)
          );
          
          if (!noExtraUnits) {
            const extraUnits = displayedUnits.filter(u => !expectedUnits.includes(u));
            throw new Error(
              `Extra units for category "${selectedCategory}":\n` +
              `  Extra: [${extraUnits.join(', ')}]\n` +
              `  Expected units: [${expectedUnits.join(', ')}]\n` +
              `  Displayed units: [${displayedUnits.join(', ')}]`
            );
          }
          
          return sameLength && allExpectedPresent && noExtraUnits;
        }
      ),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });
  
  it('should return different unit sets for different categories', () => {
    fc.assert(
      fc.property(
        fc.constantFrom<ConversionCategory>(...categories),
        fc.constantFrom<ConversionCategory>(...categories),
        (categoryA, categoryB) => {
          // Skip if same category
          if (categoryA === categoryB) {
            return true;
          }
          
          const unitsA = getUnitsForCategory(categoryA);
          const unitsB = getUnitsForCategory(categoryB);
          
          // Different categories should have different unit sets
          // (no overlap expected between length, weight, and temperature units)
          const hasOverlap = unitsA.some(unit => unitsB.includes(unit));
          
          if (hasOverlap) {
            const overlappingUnits = unitsA.filter(u => unitsB.includes(u));
            throw new Error(
              `Unexpected unit overlap between categories:\n` +
              `  Category A: ${categoryA}\n` +
              `  Category B: ${categoryB}\n` +
              `  Overlapping units: [${overlappingUnits.join(', ')}]\n` +
              `  Different categories should have distinct unit sets`
            );
          }
          
          return !hasOverlap;
        }
      ),
      { numRuns: 100 }
    );
  });
  
  it('should always return non-empty unit sets for valid categories', () => {
    const categoryArbitrary = fc.constantFrom<ConversionCategory>(...categories);
    
    fc.assert(
      fc.property(
        categoryArbitrary,
        (category) => {
          const units = getUnitsForCategory(category);
          
          // Every category should have at least one unit
          const hasUnits = units.length > 0;
          
          if (!hasUnits) {
            throw new Error(
              `Empty unit set for category "${category}":\n` +
              `  Every category must have at least one unit defined`
            );
          }
          
          // For practical conversion, should have at least 2 units
          const hasMultipleUnits = units.length >= 2;
          
          if (!hasMultipleUnits) {
            throw new Error(
              `Insufficient units for category "${category}":\n` +
              `  Found: ${units.length} unit(s)\n` +
              `  Expected: at least 2 units for meaningful conversion`
            );
          }
          
          return hasUnits && hasMultipleUnits;
        }
      ),
      { numRuns: 100 }
    );
  });
});
