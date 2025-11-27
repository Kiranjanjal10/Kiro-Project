import type { ConversionHistoryItem } from '../types/history';

const HISTORY_KEY = 'unit-converter-history';
const MAX_HISTORY_ITEMS = 50;

export const saveConversion = (
  category: string,
  fromValue: number,
  fromUnit: string,
  toValue: number,
  toUnit: string
): void => {
  const history = getHistory();
  
  const newItem: ConversionHistoryItem = {
    id: `${Date.now()}-${Math.random()}`,
    timestamp: Date.now(),
    category,
    fromValue,
    fromUnit,
    toValue,
    toUnit,
  };

  // Add to beginning and limit size
  const updatedHistory = [newItem, ...history].slice(0, MAX_HISTORY_ITEMS);
  
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save conversion history:', error);
  }
};

export const getHistory = (): ConversionHistoryItem[] => {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load conversion history:', error);
    return [];
  }
};

export const clearHistory = (): void => {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear conversion history:', error);
  }
};

export const deleteHistoryItem = (id: string): void => {
  const history = getHistory();
  const updatedHistory = history.filter(item => item.id !== id);
  
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to delete history item:', error);
  }
};
