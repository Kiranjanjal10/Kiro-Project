import { conversionConfig } from '../config/conversions';
import type { ConversionCategory } from '../types/conversion';

/**
 * Convert a value from one unit to another within a category.
 * 
 * Uses a two-step conversion process:
 * 1. Convert from source unit to base unit using toBase
 * 2. Convert from base unit to target unit using fromBase
 * 
 * @param value - The numeric value to convert
 * @param fromUnit - The source unit identifier
 * @param toUnit - The target unit identifier
 * @param category - The conversion category (length, weight, temperature)
 * @returns The converted value, or null if conversion is invalid
 * 
 * @example
 * convert(1000, 'meters', 'kilometers', 'length') // Returns 1
 * convert(32, 'fahrenheit', 'celsius', 'temperature') // Returns 0
 */
export function convert(
  value: number,
  fromUnit: string,
  toUnit: string,
  category: ConversionCategory
): number | null {
  // Get the category configuration
  const categoryConfig = conversionConfig[category];
  
  if (!categoryConfig) {
    return null;
  }
  
  // Get the unit configurations
  const fromUnitConfig = categoryConfig.units[fromUnit];
  const toUnitConfig = categoryConfig.units[toUnit];
  
  if (!fromUnitConfig || !toUnitConfig) {
    return null;
  }
  
  // Step 1: Convert from source unit to base unit
  const baseValue = fromUnitConfig.toBase(value);
  
  // Step 2: Convert from base unit to target unit
  const result = toUnitConfig.fromBase(baseValue);
  
  return result;
}
