import { useState, useEffect } from 'react';
import { CategorySelector } from './components/CategorySelector';
import { ConverterCard } from './components/ConverterCard';
import { ConversionHistory } from './components/ConversionHistory';
import { conversionConfig } from './config/conversions';
import { getHistory, clearHistory, deleteHistoryItem } from './utils/history';
import type { ConversionCategory } from './types/conversion';
import type { ConversionHistoryItem } from './types/history';
import './App.css';

function App() {
  // Initialize state with default values
  const [category, setCategory] = useState<ConversionCategory>('length');
  const [value, setValue] = useState<string>('');
  
  // Get first units from the default category (length)
  const defaultUnits = Object.keys(conversionConfig.length.units);
  const [fromUnit, setFromUnit] = useState<string>(defaultUnits[0]);
  const [toUnit, setToUnit] = useState<string>(defaultUnits[1] || defaultUnits[0]);
  
  // History state
  const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  // Category change handler - preserves value, resets units to category defaults
  const handleCategoryChange = (newCategory: ConversionCategory) => {
    setCategory(newCategory);
    
    // Get first units from the new category
    const categoryUnits = Object.keys(conversionConfig[newCategory].units);
    setFromUnit(categoryUnits[0]);
    setToUnit(categoryUnits[1] || categoryUnits[0]);
    
    // Value is preserved (no change to setValue)
  };

  // Swap handler - exchanges fromUnit and toUnit
  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  // History handlers
  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  const handleDeleteHistoryItem = (id: string) => {
    deleteHistoryItem(id);
    setHistory(getHistory());
  };

  const handleRestoreConversion = (item: ConversionHistoryItem) => {
    setCategory(item.category as ConversionCategory);
    setValue(item.fromValue.toString());
    setFromUnit(item.fromUnit);
    setToUnit(item.toUnit);
  };

  // Update history when a conversion is saved
  const handleConversionSaved = () => {
    setHistory(getHistory());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 px-4 sm:py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            Unit Converter
          </h1>
          <div className="flex gap-2">
            <a
              href="/login"
              className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Login
            </a>
            <a
              href="/register"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg"
            >
              Sign Up
            </a>
          </div>
        </div>
        
        <CategorySelector
          selectedCategory={category}
          onCategoryChange={handleCategoryChange}
        />
        
        <ConverterCard
          category={category}
          value={value}
          fromUnit={fromUnit}
          toUnit={toUnit}
          onValueChange={setValue}
          onFromUnitChange={setFromUnit}
          onToUnitChange={setToUnit}
          onSwap={handleSwap}
          onConversionSaved={handleConversionSaved}
        />
        
        <ConversionHistory
          history={history}
          onClear={handleClearHistory}
          onDelete={handleDeleteHistoryItem}
          onRestore={handleRestoreConversion}
        />
      </div>
    </div>
  );
}

export default App;
