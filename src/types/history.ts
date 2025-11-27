export interface ConversionHistoryItem {
  id: string;
  timestamp: number;
  category: string;
  fromValue: number;
  fromUnit: string;
  toValue: number;
  toUnit: string;
}
