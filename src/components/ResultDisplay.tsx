interface ResultDisplayProps {
  result: number | null;
  unit: string;
}

export function ResultDisplay({ result, unit }: ResultDisplayProps) {
  const formatResult = (value: number): string => {
    // Format with max 6 decimal places, removing trailing zeros
    const formatted = value.toFixed(6);
    return parseFloat(formatted).toString();
  };

  return (
    <div className="w-full">
      <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
        Result
      </label>
      <div className="w-full px-4 py-3 text-base sm:text-lg bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg min-h-[52px] flex items-center transition-all">
        {result !== null ? (
          <span className="text-gray-900 font-semibold">
            {formatResult(result)} {unit}
          </span>
        ) : (
          <span className="text-gray-400 italic">Enter a value to convert</span>
        )}
      </div>
    </div>
  );
}
