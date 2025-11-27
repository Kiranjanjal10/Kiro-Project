import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { ValueInput } from './ValueInput';
import { UnitSelector } from './UnitSelector';
import { SwapButton } from './SwapButton';
import { ResultDisplay } from './ResultDisplay';
import { convert } from '../utils/conversions';
import { parseNumericInput, isValidNumericInput } from '../utils/validation';
import { conversionConfig } from '../config/conversions';
import { saveConversion } from '../utils/history';
import type { ConversionCategory } from '../types/conversion';

interface ConverterCardProps {
  category: ConversionCategory;
  value: string;
  fromUnit: string;
  toUnit: string;
  onValueChange: (value: string) => void;
  onFromUnitChange: (unit: string) => void;
  onToUnitChange: (unit: string) => void;
  onSwap: () => void;
  onConversionSaved?: () => void;
}

export function ConverterCard({
  category,
  value,
  fromUnit,
  toUnit,
  onValueChange,
  onFromUnitChange,
  onToUnitChange,
  onSwap,
  onConversionSaved,
}: ConverterCardProps) {
  const [result, setResult] = useState<number | null>(null);
  const [showSaved, setShowSaved] = useState(false);

  // Get available units for the current category
  const categoryConfig = conversionConfig[category];
  const availableUnits = Object.keys(categoryConfig.units);

  // Recalculate result whenever value, fromUnit, toUnit, or category changes
  useEffect(() => {
    // Only calculate if we have a valid numeric input
    if (value === '' || !isValidNumericInput(value)) {
      setResult(null);
      return;
    }

    const numericValue = parseNumericInput(value);
    const convertedValue = convert(numericValue, fromUnit, toUnit, category);
    setResult(convertedValue);
  }, [value, fromUnit, toUnit, category]);

  // Handle value input with validation
  const handleValueChange = (newValue: string) => {
    // Allow empty string or valid numeric input
    if (newValue === '' || isValidNumericInput(newValue)) {
      onValueChange(newValue);
    }
    // If invalid, maintain previous valid state (don't update)
  };

  // Handle save to history
  const handleSaveConversion = () => {
    if (result !== null && value !== '' && isValidNumericInput(value)) {
      const numericValue = parseNumericInput(value);
      saveConversion(category, numericValue, fromUnit, result, toUnit);
      
      // Show saved feedback
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
      
      // Notify parent to refresh history
      onConversionSaved?.();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-xl p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
      {/* Value Input */}
      <ValueInput value={value} onChange={handleValueChange} />

      {/* From Unit Selector */}
      <UnitSelector
        units={availableUnits}
        selectedUnit={fromUnit}
        onChange={onFromUnitChange}
        label="From"
        excludeUnit={toUnit}
      />

      {/* Swap Button */}
      <div className="flex justify-center py-2">
        <SwapButton onSwap={onSwap} />
      </div>

      {/* To Unit Selector */}
      <UnitSelector
        units={availableUnits}
        selectedUnit={toUnit}
        onChange={onToUnitChange}
        label="To"
        excludeUnit={fromUnit}
      />

      {/* Result Display */}
      <ResultDisplay 
        result={result} 
        unit={categoryConfig.units[toUnit]?.symbol || toUnit} 
      />

      {/* Save to History Button */}
      {result !== null && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleSaveConversion}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={showSaved}
            aria-label="Save conversion to history"
          >
            <Save className="w-4 h-4" />
            {showSaved ? 'Saved!' : 'Save to History'}
          </button>
        </div>
      )}
    </div>
  );
}
