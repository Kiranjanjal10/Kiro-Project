import { describe, it, expect } from 'vitest';
import { isValidNumericInput, parseNumericInput } from '../../utils/validation';

describe('isValidNumericInput', () => {
  describe('Valid inputs', () => {
    it('should accept positive integers', () => {
      expect(isValidNumericInput('123')).toBe(true);
      expect(isValidNumericInput('0')).toBe(true);
      expect(isValidNumericInput('999999')).toBe(true);
    });

    it('should accept negative integers', () => {
      expect(isValidNumericInput('-123')).toBe(true);
      expect(isValidNumericInput('-1')).toBe(true);
    });

    it('should accept decimal numbers', () => {
      expect(isValidNumericInput('123.456')).toBe(true);
      expect(isValidNumericInput('0.5')).toBe(true);
      expect(isValidNumericInput('.5')).toBe(true);
      expect(isValidNumericInput('5.')).toBe(true);
    });

    it('should accept negative decimal numbers', () => {
      expect(isValidNumericInput('-123.456')).toBe(true);
      expect(isValidNumericInput('-0.5')).toBe(true);
      expect(isValidNumericInput('-.5')).toBe(true);
    });

    it('should accept empty string', () => {
      expect(isValidNumericInput('')).toBe(true);
    });
  });

  describe('Invalid inputs', () => {
    it('should reject non-numeric characters', () => {
      expect(isValidNumericInput('abc')).toBe(false);
      expect(isValidNumericInput('12a')).toBe(false);
      expect(isValidNumericInput('a12')).toBe(false);
    });

    it('should reject multiple decimal points', () => {
      expect(isValidNumericInput('1.2.3')).toBe(false);
      expect(isValidNumericInput('..5')).toBe(false);
    });

    it('should reject multiple signs', () => {
      expect(isValidNumericInput('--5')).toBe(false);
      expect(isValidNumericInput('+-3')).toBe(false);
    });

    it('should reject scientific notation', () => {
      expect(isValidNumericInput('1e5')).toBe(false);
      expect(isValidNumericInput('1E5')).toBe(false);
    });

    it('should reject special characters', () => {
      expect(isValidNumericInput('$100')).toBe(false);
      expect(isValidNumericInput('100%')).toBe(false);
      expect(isValidNumericInput('1,000')).toBe(false);
    });

    it('should reject whitespace', () => {
      expect(isValidNumericInput(' ')).toBe(false);
      expect(isValidNumericInput('1 2')).toBe(false);
      expect(isValidNumericInput(' 12')).toBe(false);
      expect(isValidNumericInput('12 ')).toBe(false);
    });
  });
});

describe('parseNumericInput', () => {
  it('should parse positive integers', () => {
    expect(parseNumericInput('123')).toBe(123);
    expect(parseNumericInput('0')).toBe(0);
  });

  it('should parse negative integers', () => {
    expect(parseNumericInput('-123')).toBe(-123);
    expect(parseNumericInput('-1')).toBe(-1);
  });

  it('should parse decimal numbers', () => {
    expect(parseNumericInput('123.456')).toBe(123.456);
    expect(parseNumericInput('0.5')).toBe(0.5);
    expect(parseNumericInput('.5')).toBe(0.5);
  });

  it('should parse negative decimal numbers', () => {
    expect(parseNumericInput('-123.456')).toBe(-123.456);
    expect(parseNumericInput('-0.5')).toBe(-0.5);
  });

  it('should return 0 for empty string', () => {
    expect(parseNumericInput('')).toBe(0);
  });

  it('should return 0 for invalid input', () => {
    expect(parseNumericInput('abc')).toBe(0);
    expect(parseNumericInput('12a')).toBe(0);
  });
});
