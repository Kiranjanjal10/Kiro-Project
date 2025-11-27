import { describe, it } from 'vitest';
import * as fc from 'fast-check';
import { isValidNumericInput } from '../../utils/validation';

/**
 * Feature: unit-converter, Property 3: Valid numeric input acceptance
 * 
 * For any valid numeric string (positive, negative, or decimal),
 * the input field should accept and store the value.
 * 
 * Validates: Requirements 2.2
 */

describe('Property 3: Valid numeric input acceptance', () => {
  it('should accept all valid numeric strings (positive, negative, and decimal)', () => {
    // Helper function to check if a string contains scientific notation
    const isScientificNotation = (str: string): boolean => {
      return str.includes('e') || str.includes('E');
    };
    
    // Create an arbitrary that generates valid numeric strings
    // This includes positive numbers, negative numbers, and decimal values
    // Note: We exclude scientific notation as it's not supported by the validation function
    const validNumericStringArbitrary = fc.oneof(
      // Positive integers: "123", "456"
      fc.integer({ min: 0, max: 1000000 }).map(n => n.toString()),
      
      // Negative integers: "-123", "-456"
      fc.integer({ min: -1000000, max: -1 }).map(n => n.toString()),
      
      // Positive decimals: "123.45", "0.5"
      fc.double({ min: 0, max: 1000000, noNaN: true, noDefaultInfinity: true })
        .filter(n => !Number.isInteger(n))
        .map(n => n.toString())
        .filter(s => !isScientificNotation(s)), // Exclude scientific notation
      
      // Negative decimals: "-123.45", "-0.5"
      fc.double({ min: -1000000, max: 0, noNaN: true, noDefaultInfinity: true })
        .filter(n => !Number.isInteger(n))
        .map(n => n.toString())
        .filter(s => !isScientificNotation(s)), // Exclude scientific notation
      
      // Edge case: empty string (should be valid for UI purposes)
      fc.constant(''),
      
      // Edge case: zero
      fc.constant('0'),
      
      // Edge case: decimal starting with dot: ".5"
      fc.double({ min: 0, max: 1, noNaN: true, noDefaultInfinity: true })
        .filter(n => n > 0 && n < 1)
        .map(n => n.toString().substring(1)) // Remove leading "0"
        .filter(s => !isScientificNotation(s)), // Exclude scientific notation
      
      // Edge case: decimal ending with dot: "5."
      fc.integer({ min: 1, max: 1000 }).map(n => n.toString() + '.')
    );
    
    fc.assert(
      fc.property(validNumericStringArbitrary, (numericString) => {
        // The validation function should accept all valid numeric strings
        const result = isValidNumericInput(numericString);
        
        if (!result) {
          throw new Error(
            `Valid numeric input was rejected:\n` +
            `  Input: "${numericString}"\n` +
            `  Expected: true\n` +
            `  Actual: ${result}`
          );
        }
        
        return result === true;
      }),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });
});

/**
 * Feature: unit-converter, Property 4: Invalid input rejection
 * 
 * For any non-numeric string, the input validation should reject
 * the value and maintain the previous valid state.
 * 
 * Validates: Requirements 2.3
 */

describe('Property 4: Invalid input rejection', () => {
  it('should reject all non-numeric strings', () => {
    // Create an arbitrary that generates invalid (non-numeric) strings
    const invalidNumericStringArbitrary = fc.oneof(
      // Strings with letters
      fc.string({ minLength: 1, maxLength: 20 })
        .filter(s => /[a-zA-Z]/.test(s)), // Must contain at least one letter
      
      // Strings with special characters (excluding valid numeric chars: digits, dot, minus)
      fc.string({ minLength: 1, maxLength: 20 })
        .filter(s => /[^0-9.\-]/.test(s) && s !== ''), // Must contain invalid chars
      
      // Multiple decimal points: "1.2.3", "..5"
      fc.tuple(
        fc.integer({ min: 0, max: 100 }),
        fc.integer({ min: 0, max: 100 }),
        fc.integer({ min: 0, max: 100 })
      ).map(([a, b, c]) => `${a}.${b}.${c}`),
      
      // Multiple signs: "--5", "+-3", "-+5"
      fc.oneof(
        fc.integer({ min: 0, max: 1000 }).map(n => `--${n}`),
        fc.integer({ min: 0, max: 1000 }).map(n => `+-${n}`),
        fc.integer({ min: 0, max: 1000 }).map(n => `-+${n}`)
      ),
      
      // Sign in the middle: "12-34", "12+34"
      fc.tuple(
        fc.integer({ min: 1, max: 100 }),
        fc.integer({ min: 0, max: 100 })
      ).map(([a, b]) => `${a}-${b}`),
      
      // Scientific notation: "1e5", "2.5E-3"
      fc.tuple(
        fc.double({ min: 0.1, max: 1000, noNaN: true, noDefaultInfinity: true }),
        fc.integer({ min: -10, max: 10 })
      ).map(([base, exp]) => `${base}e${exp}`),
      
      // Mixed alphanumeric: "12a", "a12", "1.2b"
      fc.tuple(
        fc.integer({ min: 0, max: 100 }),
        fc.constantFrom('a', 'b', 'c', 'x', 'y', 'z')
      ).map(([num, letter]) => `${num}${letter}`),
      
      // Just letters: "abc", "xyz"
      fc.array(fc.constantFrom('a', 'b', 'c', 'd', 'e', 'f'), { minLength: 1, maxLength: 10 })
        .map(arr => arr.join('')),
      
      // Whitespace with numbers: " 123", "123 ", "12 34"
      fc.oneof(
        fc.integer({ min: 0, max: 1000 }).map(n => ` ${n}`),
        fc.integer({ min: 0, max: 1000 }).map(n => `${n} `),
        fc.tuple(
          fc.integer({ min: 0, max: 100 }),
          fc.integer({ min: 0, max: 100 })
        ).map(([a, b]) => `${a} ${b}`)
      )
    );
    
    fc.assert(
      fc.property(invalidNumericStringArbitrary, (invalidString) => {
        // The validation function should reject all invalid strings
        const result = isValidNumericInput(invalidString);
        
        if (result) {
          throw new Error(
            `Invalid input was accepted:\n` +
            `  Input: "${invalidString}"\n` +
            `  Expected: false\n` +
            `  Actual: ${result}`
          );
        }
        
        return result === false;
      }),
      { numRuns: 100 } // Run 100 iterations as specified in the design
    );
  });
});
