/**
 * Supported conversion categories
 */
export type ConversionCategory = 'length' | 'weight' | 'temperature';

/**
 * Configuration for a single unit within a category
 */
export interface UnitConfig {
  /** Display name of the unit */
  name: string;
  /** Abbreviation/symbol for the unit */
  symbol: string;
  /** Function to convert from this unit to the base unit */
  toBase: (value: number) => number;
  /** Function to convert from the base unit to this unit */
  fromBase: (value: number) => number;
}

/**
 * Configuration for a conversion category containing multiple units
 */
export interface CategoryConfig {
  /** Display name of the category */
  name: string;
  /** Base unit used for intermediate conversions */
  baseUnit: string;
  /** Map of unit identifiers to their configurations */
  units: Record<string, UnitConfig>;
}

/**
 * Complete conversion configuration for all categories
 */
export type ConversionConfig = Record<ConversionCategory, CategoryConfig>;
