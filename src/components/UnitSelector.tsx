interface UnitSelectorProps {
  units: string[];
  selectedUnit: string;
  onChange: (unit: string) => void;
  label: string;
  excludeUnit?: string;
}

export function UnitSelector({ units, selectedUnit, onChange, label, excludeUnit }: UnitSelectorProps) {
  // Filter out the opposite unit to ensure mutual exclusivity
  const availableUnits = excludeUnit 
    ? units.filter(unit => unit !== excludeUnit)
    : units;

  return (
    <div className="w-full">
      <label htmlFor={`unit-selector-${label}`} className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
        {label}
      </label>
      <select
        id={`unit-selector-${label}`}
        value={selectedUnit}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 min-h-[44px] text-base sm:text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white cursor-pointer hover:border-gray-400"
      >
        {availableUnits.map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </select>
    </div>
  );
}
