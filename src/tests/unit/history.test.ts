import { describe, it, expect, beforeEach } from 'vitest';
import { saveConversion, getHistory, clearHistory, deleteHistoryItem } from '../../utils/history';

describe('Conversion History', () => {
  beforeEach(() => {
    // Clear history before each test
    clearHistory();
  });

  it('should save a conversion to history', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    
    const history = getHistory();
    expect(history).toHaveLength(1);
    expect(history[0]).toMatchObject({
      category: 'length',
      fromValue: 100,
      fromUnit: 'meters',
      toValue: 0.1,
      toUnit: 'kilometers',
    });
  });

  it('should retrieve empty history when none exists', () => {
    const history = getHistory();
    expect(history).toEqual([]);
  });

  it('should add multiple conversions to history', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    saveConversion('weight', 5, 'kilograms', 11.0231, 'pounds');
    saveConversion('temperature', 0, 'celsius', 32, 'fahrenheit');
    
    const history = getHistory();
    expect(history).toHaveLength(3);
  });

  it('should add new conversions to the beginning of history', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    saveConversion('weight', 5, 'kilograms', 11.0231, 'pounds');
    
    const history = getHistory();
    expect(history[0].category).toBe('weight');
    expect(history[1].category).toBe('length');
  });

  it('should clear all history', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    saveConversion('weight', 5, 'kilograms', 11.0231, 'pounds');
    
    clearHistory();
    
    const history = getHistory();
    expect(history).toEqual([]);
  });

  it('should delete a specific history item', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    saveConversion('weight', 5, 'kilograms', 11.0231, 'pounds');
    
    const history = getHistory();
    const idToDelete = history[0].id;
    
    deleteHistoryItem(idToDelete);
    
    const updatedHistory = getHistory();
    expect(updatedHistory).toHaveLength(1);
    expect(updatedHistory[0].category).toBe('length');
  });

  it('should limit history to 50 items', () => {
    // Add 60 conversions
    for (let i = 0; i < 60; i++) {
      saveConversion('length', i, 'meters', i / 1000, 'kilometers');
    }
    
    const history = getHistory();
    expect(history).toHaveLength(50);
    // Most recent should be first
    expect(history[0].fromValue).toBe(59);
  });

  it('should include timestamp and unique id for each conversion', () => {
    saveConversion('length', 100, 'meters', 0.1, 'kilometers');
    
    const history = getHistory();
    expect(history[0]).toHaveProperty('id');
    expect(history[0]).toHaveProperty('timestamp');
    expect(typeof history[0].id).toBe('string');
    expect(typeof history[0].timestamp).toBe('number');
  });
});
