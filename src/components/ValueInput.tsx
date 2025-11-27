interface ValueInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function ValueInput({ value, onChange }: ValueInputProps) {
  return (
    <div className="w-full">
      <label htmlFor="value-input" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
        Value
      </label>
      <input
        id="value-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter value"
        className="w-full px-4 py-3 min-h-[44px] text-base sm:text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all hover:border-gray-400"
      />
    </div>
  );
}
