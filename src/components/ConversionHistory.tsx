import { Clock, X } from 'lucide-react';
import type { ConversionHistoryItem } from '../types/history';

interface ConversionHistoryProps {
  history: ConversionHistoryItem[];
  onClear: () => void;
  onDelete: (id: string) => void;
  onRestore: (item: ConversionHistoryItem) => void;
}

export const ConversionHistory = ({
  history,
  onClear,
  onDelete,
  onRestore,
}: ConversionHistoryProps) => {
  if (history.length === 0) {
    return (
      <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-800">Conversion History</h2>
        </div>
        <p className="text-gray-500 text-center py-4">No conversion history yet</p>
      </div>
    );
  }

  return (
    <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-800">Conversion History</h2>
        </div>
        <button
          onClick={onClear}
          className="text-sm text-red-600 hover:text-red-700 font-medium"
          aria-label="Clear all history"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <button
              onClick={() => onRestore(item)}
              className="flex-1 text-left"
              aria-label="Restore this conversion"
            >
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-gray-700 capitalize">
                  {item.category}:
                </span>
                <span className="text-gray-600">
                  {item.fromValue} {item.fromUnit}
                </span>
                <span className="text-gray-400">→</span>
                <span className="text-gray-600">
                  {item.toValue.toFixed(6).replace(/\.?0+$/, '')} {item.toUnit}
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {new Date(item.timestamp).toLocaleString()}
              </div>
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="ml-2 p-1 text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Delete this history item"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
