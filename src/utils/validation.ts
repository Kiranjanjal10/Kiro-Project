/**
 * Validates if a string represents a valid numeric value.
 * 
 * Accepts:
 * - Positive numbers: "123", "45.67"
 * - Negative numbers: "-123", "-45.67"
 * - Decimal values: "0.5", ".5", "5."
 * - Empty string (treated as valid for UI purposes)
 * 
 * Rejects:
 * - Non-numeric characters: "abc", "12a", "1.2.3"
 * - Multiple signs: "--5", "+-3"
 * - Invalid formats: "1e5" (scientific notation not supported)
 * 
 * @param input - The string to validate
 * @returns true if the input is a valid numeric string or empty, false otherwise
 * 
 * @example
 * isValidNumericInput("123") // Returns true
 * isValidNumericInput("-45.67") // Returns true
 * isValidNumericInput("abc") // Returns false
 * isValidNumericInput("") // Returns true
 */
export function isValidNumericInput(input: string): boolean {
  // Empty string is valid (allows clearing the input)
  if (input === '') {
    return true;
  }
  
  // Check if the string is a valid number
  // This regex matches:
  // - Optional negative sign at the start
  // - One or more digits, optionally followed by a decimal point and more digits
  // - Or just a decimal point followed by digits
  const numericPattern = /^-?(\d+\.?\d*|\.\d+)$/;
  
  return numericPattern.test(input);
}

/**
 * Parses a numeric string into a number.
 * 
 * @param input - The string to parse
 * @returns The parsed number, or 0 if the input is empty or invalid
 * 
 * @example
 * parseNumericInput("123") // Returns 123
 * parseNumericInput("-45.67") // Returns -45.67
 * parseNumericInput("") // Returns 0
 * parseNumericInput("abc") // Returns 0
 */
export function parseNumericInput(input: string): number {
  if (input === '' || !isValidNumericInput(input)) {
    return 0;
  }
  
  return parseFloat(input);
}
