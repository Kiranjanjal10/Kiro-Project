import type { ConversionCategory } from '../types/conversion';

interface CategorySelectorProps {
  selectedCategory: ConversionCategory;
  onCategoryChange: (category: ConversionCategory) => void;
}

const categories: { value: ConversionCategory; label: string }[] = [
  { value: 'length', label: 'Length' },
  { value: 'weight', label: 'Weight' },
  { value: 'temperature', label: 'Temperature' },
];

export function CategorySelector({ selectedCategory, onCategoryChange }: CategorySelectorProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-6 sm:mb-8">
      {categories.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onCategoryChange(value)}
          className={`
            flex-1 px-4 py-3 min-h-[44px] rounded-lg font-medium transition-all text-base sm:text-lg
            ${
              selectedCategory === value
                ? 'bg-blue-500 text-white shadow-lg hover:bg-blue-600 transform hover:scale-105'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md'
            }
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
