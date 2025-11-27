import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { convert } from '../../utils/conversions';
import { conversionConfig } from '../../config/conversions';
import type { ConversionCategory } from '../../types/conversion';

/**
 * Feature: unit-converter, Property 9: Conversion accuracy
 * 
 * For any valid conversion between two units within the same category,
 * the result should match the mathematically correct conversion within
 * a reasonable precision tolerance (0.0001%).
 * 
 * Validates: Requirements 5.1, 6.1, 7.1
 */

describe('Property 9: Conversion accuracy', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  // Precision tolerance: 0.0001% = 0.000001 as a decimal
  const TOLERANCE = 0.000001;
  
  /**
   * Calculate the expected conversion result manually using the conversion config.
   * This serves as our oracle for testing the convert function.
   */
  function calculateExpectedConversion(
    value: number,
    fromUnit: string,
    toUnit: string,
    category: ConversionCategory
  ): number {
    const categoryConfig = conversionConfig[category];
    const fromUnitConfig = categoryConfig.units[fromUnit];
    const toUnitConfig = categoryConfig.units[toUnit];
    
    // Convert to base unit, then to target unit
    const baseValue = fromUnitConfig.toBase(value);
    const result = toUnitConfig.fromBase(baseValue);
    
    return result;
  }
  
  /**
   * Check if two numbers are equal within the specified tolerance.
   * Uses relative error for non-zero values, absolute error for values near zero.
   */
  function isWithinTolerance(actual: number, expected: number, tolerance: number): boolean {
    // Handle exact equality (including both being zero)
    if (actual === expected) return true;
    
    // Handle cases where expected is zero or very close to zero
    if (Math.abs(expected) < 1e-10) {
      return Math.abs(actual - expected) < 1e-10;
    }
    
    // Use relative error for normal cases
    const relativeError = Math.abs((actual - expected) / expected);
    return relativeError <= tolerance;
  }
  
  categories.forEach(category => {
    const categoryConfig = conversionConfig[category];
    const unitKeys = Object.keys(categoryConfig.units);
    
    it(`should convert ${category} units accurately within 0.0001% tolerance`, () => {
      // Arbitrary for generating test values
      const valueArbitrary = fc.double({
        min: -1000000,
        max: 1000000,
        noNaN: true,
        noDefaultInfinity: true,
      });
      
      // Arbitrary for selecting from and to units
      const fromUnitArbitrary = fc.constantFrom(...unitKeys);
      const toUnitArbitrary = fc.constantFrom(...unitKeys);
      
      fc.assert(
        fc.property(
          valueArbitrary,
          fromUnitArbitrary,
          toUnitArbitrary,
          (value, fromUnit, toUnit) => {
            // Perform the conversion using the function under test
            const actual = convert(value, fromUnit, toUnit, category);
            
            // Calculate the expected result
            const expected = calculateExpectedConversion(value, fromUnit, toUnit, category);
            
            // Verify the result is not null
            expect(actual).not.toBeNull();
            
            // Verify the result is within tolerance
            const withinTolerance = isWithinTolerance(actual!, expected, TOLERANCE);
            
            if (!withinTolerance) {
              // Provide detailed error message for debugging
              const relativeError = Math.abs((actual! - expected) / expected);
              throw new Error(
                `Conversion accuracy failed for ${category}:\n` +
                `  Value: ${value}\n` +
                `  From: ${fromUnit}\n` +
                `  To: ${toUnit}\n` +
                `  Expected: ${expected}\n` +
                `  Actual: ${actual}\n` +
                `  Relative Error: ${(relativeError * 100).toFixed(6)}%\n` +
                `  Tolerance: ${(TOLERANCE * 100).toFixed(6)}%`
              );
            }
            
            return withinTolerance;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in the design
      );
    });
  });
});

/**
 * Feature: unit-converter, Property 10: Conversion round-trip consistency
 * 
 * For any value and unit pair, converting from unit A to unit B and then
 * back from unit B to unit A should return a value equal to the original
 * within floating-point precision tolerance.
 * 
 * Validates: Requirements 5.1, 6.1, 7.1
 */

describe('Property 10: Conversion round-trip consistency', () => {
  const categories: ConversionCategory[] = ['length', 'weight', 'temperature'];
  
  // Floating-point precision tolerance for round-trip conversions
  // Using a slightly larger tolerance than Property 9 to account for accumulated rounding errors
  const ROUND_TRIP_TOLERANCE = 0.00001; // 0.001%
  
  /**
   * Check if two numbers are equal within the specified tolerance.
   * Uses relative error for non-zero values, absolute error for values near zero.
   */
  function isWithinTolerance(actual: number, expected: number, tolerance: number): boolean {
    // Handle exact equality (including both being zero)
    if (actual === expected) return true;
    
    // Handle cases where expected is zero or very close to zero
    if (Math.abs(expected) < 1e-10) {
      return Math.abs(actual - expected) < 1e-10;
    }
    
    // Use relative error for normal cases
    const relativeError = Math.abs((actual - expected) / expected);
    return relativeError <= tolerance;
  }
  
  categories.forEach(category => {
    const categoryConfig = conversionConfig[category];
    const unitKeys = Object.keys(categoryConfig.units);
    
    it(`should maintain consistency for ${category} round-trip conversions`, () => {
      // Arbitrary for generating test values
      // For temperature, we need to avoid very small values near zero because
      // temperature conversions use additive offsets (e.g., +273.15 for Kelvin)
      // which cause large relative errors when the original value is tiny
      const valueArbitrary = category === 'temperature'
        ? fc.double({
            min: -1000000,
            max: 1000000,
            noNaN: true,
            noDefaultInfinity: true,
          }).filter(v => Math.abs(v) > 0.01) // Exclude values very close to zero
        : fc.double({
            min: -1000000,
            max: 1000000,
            noNaN: true,
            noDefaultInfinity: true,
          });
      
      // Arbitrary for selecting unit A and unit B
      const unitAArbitrary = fc.constantFrom(...unitKeys);
      const unitBArbitrary = fc.constantFrom(...unitKeys);
      
      fc.assert(
        fc.property(
          valueArbitrary,
          unitAArbitrary,
          unitBArbitrary,
          (originalValue, unitA, unitB) => {
            // Convert from unit A to unit B
            const convertedValue = convert(originalValue, unitA, unitB, category);
            
            // Verify the first conversion succeeded
            expect(convertedValue).not.toBeNull();
            
            // Convert back from unit B to unit A
            const roundTripValue = convert(convertedValue!, unitB, unitA, category);
            
            // Verify the second conversion succeeded
            expect(roundTripValue).not.toBeNull();
            
            // Verify the round-trip value matches the original within tolerance
            const withinTolerance = isWithinTolerance(roundTripValue!, originalValue, ROUND_TRIP_TOLERANCE);
            
            if (!withinTolerance) {
              // Provide detailed error message for debugging
              const relativeError = Math.abs((roundTripValue! - originalValue) / originalValue);
              throw new Error(
                `Round-trip consistency failed for ${category}:\n` +
                `  Original Value: ${originalValue}\n` +
                `  Unit A: ${unitA}\n` +
                `  Unit B: ${unitB}\n` +
                `  After A→B: ${convertedValue}\n` +
                `  After B→A (round-trip): ${roundTripValue}\n` +
                `  Difference: ${Math.abs(roundTripValue! - originalValue)}\n` +
                `  Relative Error: ${(relativeError * 100).toFixed(6)}%\n` +
                `  Tolerance: ${(ROUND_TRIP_TOLERANCE * 100).toFixed(6)}%`
              );
            }
            
            return withinTolerance;
          }
        ),
        { numRuns: 100 } // Run 100 iterations as specified in the design
      );
    });
  });
});
