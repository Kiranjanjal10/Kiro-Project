import { describe, it, expect } from 'vitest';
import { convert } from '../../utils/conversions';

describe('convert function', () => {
  describe('Length conversions', () => {
    it('should convert 1000 meters to 1 kilometer', () => {
      const result = convert(1000, 'meters', 'kilometers', 'length');
      expect(result).toBe(1);
    });

    it('should convert 1 kilometer to 1000 meters', () => {
      const result = convert(1, 'kilometers', 'meters', 'length');
      expect(result).toBe(1000);
    });

    it('should convert 1 mile to approximately 1.609344 kilometers', () => {
      const result = convert(1, 'miles', 'kilometers', 'length');
      expect(result).toBeCloseTo(1.609344, 5);
    });

    it('should convert 12 inches to 1 foot', () => {
      const result = convert(12, 'inches', 'feet', 'length');
      expect(result).toBeCloseTo(1, 5);
    });
  });

  describe('Weight conversions', () => {
    it('should convert 1 kilogram to 1000 grams', () => {
      const result = convert(1, 'kilograms', 'grams', 'weight');
      expect(result).toBe(1000);
    });

    it('should convert 1000 grams to 1 kilogram', () => {
      const result = convert(1000, 'grams', 'kilograms', 'weight');
      expect(result).toBe(1);
    });

    it('should convert 1 pound to approximately 0.453592 kilograms', () => {
      const result = convert(1, 'pounds', 'kilograms', 'weight');
      expect(result).toBeCloseTo(0.453592, 5);
    });

    it('should convert 16 ounces to 1 pound', () => {
      const result = convert(16, 'ounces', 'pounds', 'weight');
      expect(result).toBeCloseTo(1, 5);
    });
  });

  describe('Temperature conversions', () => {
    it('should convert 32 Fahrenheit to 0 Celsius', () => {
      const result = convert(32, 'fahrenheit', 'celsius', 'temperature');
      expect(result).toBeCloseTo(0, 5);
    });

    it('should convert 0 Celsius to 32 Fahrenheit', () => {
      const result = convert(0, 'celsius', 'fahrenheit', 'temperature');
      expect(result).toBe(32);
    });

    it('should convert 0 Celsius to 273.15 Kelvin', () => {
      const result = convert(0, 'celsius', 'kelvin', 'temperature');
      expect(result).toBe(273.15);
    });

    it('should convert 100 Celsius to 212 Fahrenheit', () => {
      const result = convert(100, 'celsius', 'fahrenheit', 'temperature');
      expect(result).toBe(212);
    });

    it('should convert 212 Fahrenheit to 100 Celsius', () => {
      const result = convert(212, 'fahrenheit', 'celsius', 'temperature');
      expect(result).toBeCloseTo(100, 5);
    });
  });

  describe('Edge cases', () => {
    it('should handle zero values', () => {
      const result = convert(0, 'meters', 'kilometers', 'length');
      expect(result).toBe(0);
    });

    it('should handle negative numbers for length', () => {
      const result = convert(-100, 'meters', 'kilometers', 'length');
      expect(result).toBe(-0.1);
    });

    it('should handle negative numbers for weight', () => {
      const result = convert(-1000, 'grams', 'kilograms', 'weight');
      expect(result).toBe(-1);
    });

    it('should handle negative temperatures', () => {
      const result = convert(-40, 'celsius', 'fahrenheit', 'temperature');
      expect(result).toBe(-40);
    });

    it('should return null for invalid category', () => {
      const result = convert(100, 'meters', 'kilometers', 'invalid' as any);
      expect(result).toBeNull();
    });

    it('should return null for invalid source unit', () => {
      const result = convert(100, 'invalid', 'kilometers', 'length');
      expect(result).toBeNull();
    });

    it('should return null for invalid target unit', () => {
      const result = convert(100, 'meters', 'invalid', 'length');
      expect(result).toBeNull();
    });
  });
});
