import { ArrowLeftRight } from 'lucide-react';

interface SwapButtonProps {
  onSwap: () => void;
}

export function SwapButton({ onSwap }: SwapButtonProps) {
  return (
    <button
      onClick={onSwap}
      className="flex items-center justify-center w-12 h-12 min-w-[44px] min-h-[44px] sm:w-14 sm:h-14 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 outline-none shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
      aria-label="Swap units"
    >
      <ArrowLeftRight size={20} className="sm:w-6 sm:h-6" />
    </button>
  );
}
