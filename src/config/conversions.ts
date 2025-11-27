import type { ConversionConfig } from '../types/conversion';

/**
 * Complete conversion configuration for all supported categories.
 * 
 * Each category uses a base unit approach:
 * - Length: meters (m) as base
 * - Weight: kilograms (kg) as base
 * - Temperature: Celsius (°C) as base
 * 
 * All conversions go through the base unit:
 * fromUnit -> toBase -> baseUnit -> fromBase -> toUnit
 */
export const conversionConfig: ConversionConfig = {
  length: {
    name: 'Length',
    baseUnit: 'meters',
    units: {
      millimeters: {
        name: 'Millimeters',
        symbol: 'mm',
        toBase: (value) => value / 1000,
        fromBase: (value) => value * 1000,
      },
      centimeters: {
        name: 'Centimeters',
        symbol: 'cm',
        toBase: (value) => value / 100,
        fromBase: (value) => value * 100,
      },
      meters: {
        name: 'Meters',
        symbol: 'm',
        toBase: (value) => value,
        fromBase: (value) => value,
      },
      kilometers: {
        name: 'Kilometers',
        symbol: 'km',
        toBase: (value) => value * 1000,
        fromBase: (value) => value / 1000,
      },
      inches: {
        name: 'Inches',
        symbol: 'in',
        toBase: (value) => value * 0.0254,
        fromBase: (value) => value / 0.0254,
      },
      feet: {
        name: 'Feet',
        symbol: 'ft',
        toBase: (value) => value * 0.3048,
        fromBase: (value) => value / 0.3048,
      },
      yards: {
        name: 'Yards',
        symbol: 'yd',
        toBase: (value) => value * 0.9144,
        fromBase: (value) => value / 0.9144,
      },
      miles: {
        name: 'Miles',
        symbol: 'mi',
        toBase: (value) => value * 1609.344,
        fromBase: (value) => value / 1609.344,
      },
    },
  },
  weight: {
    name: 'Weight',
    baseUnit: 'kilograms',
    units: {
      milligrams: {
        name: 'Milligrams',
        symbol: 'mg',
        toBase: (value) => value / 1000000,
        fromBase: (value) => value * 1000000,
      },
      grams: {
        name: 'Grams',
        symbol: 'g',
        toBase: (value) => value / 1000,
        fromBase: (value) => value * 1000,
      },
      kilograms: {
        name: 'Kilograms',
        symbol: 'kg',
        toBase: (value) => value,
        fromBase: (value) => value,
      },
      metricTons: {
        name: 'Metric Tons',
        symbol: 't',
        toBase: (value) => value * 1000,
        fromBase: (value) => value / 1000,
      },
      ounces: {
        name: 'Ounces',
        symbol: 'oz',
        toBase: (value) => value * 0.0283495,
        fromBase: (value) => value / 0.0283495,
      },
      pounds: {
        name: 'Pounds',
        symbol: 'lb',
        toBase: (value) => value * 0.453592,
        fromBase: (value) => value / 0.453592,
      },
      stones: {
        name: 'Stones',
        symbol: 'st',
        toBase: (value) => value * 6.35029,
        fromBase: (value) => value / 6.35029,
      },
      tons: {
        name: 'Tons (US)',
        symbol: 'ton',
        toBase: (value) => value * 907.185,
        fromBase: (value) => value / 907.185,
      },
    },
  },
  temperature: {
    name: 'Temperature',
    baseUnit: 'celsius',
    units: {
      celsius: {
        name: 'Celsius',
        symbol: '°C',
        toBase: (value) => value,
        fromBase: (value) => value,
      },
      fahrenheit: {
        name: 'Fahrenheit',
        symbol: '°F',
        toBase: (value) => (value - 32) * (5 / 9),
        fromBase: (value) => (value * 9 / 5) + 32,
      },
      kelvin: {
        name: 'Kelvin',
        symbol: 'K',
        toBase: (value) => value - 273.15,
        fromBase: (value) => value + 273.15,
      },
    },
  },
};
