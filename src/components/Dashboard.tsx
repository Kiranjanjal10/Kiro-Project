import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Calculator } from 'lucide-react';
import { CategorySelector } from './CategorySelector';
import { ConverterCard } from './ConverterCard';
import { ConversionHistory } from './ConversionHistory';
import { conversionConfig } from '../config/conversions';
import { getHistory, clearHistory, deleteHistoryItem } from '../utils/history';
import type { ConversionCategory } from '../types/conversion';
import type { ConversionHistoryItem } from '../types/history';

export const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // Converter state
  const [category, setCategory] = useState<ConversionCategory>('length');
  const [value, setValue] = useState<string>('');
  const defaultUnits = Object.keys(conversionConfig.length.units);
  const [fromUnit, setFromUnit] = useState<string>(defaultUnits[0]);
  const [toUnit, setToUnit] = useState<string>(defaultUnits[1] || defaultUnits[0]);
  const [history, setHistory] = useState<ConversionHistoryItem[]>(getHistory());

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const handleCategoryChange = (newCategory: ConversionCategory) => {
    setCategory(newCategory);
    const categoryUnits = Object.keys(conversionConfig[newCategory].units);
    setFromUnit(categoryUnits[0]);
    setToUnit(categoryUnits[1] || categoryUnits[0]);
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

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

  const handleConversionSaved = () => {
    setHistory(getHistory());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Calculator className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">Unit Converter</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <User className="w-5 h-5" />
                <span className="hidden sm:inline">{currentUser?.displayName || currentUser?.email}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Converter Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Convert Units</h2>
              <CategorySelector
                selectedCategory={category}
                onCategoryChange={handleCategoryChange}
              />
              <div className="mt-6">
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
              </div>
            </div>
          </div>

          {/* User Info Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Account Info</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium text-gray-900">{currentUser?.displayName || 'Not set'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{currentUser?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Member since</p>
                  <p className="font-medium text-gray-900">
                    {currentUser?.metadata.creationTime
                      ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
                      : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Conversions</span>
                  <span className="font-bold text-indigo-600">{history.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History Section */}
        <div className="mt-8">
          <ConversionHistory
            history={history}
            onClear={handleClearHistory}
            onDelete={handleDeleteHistoryItem}
            onRestore={handleRestoreConversion}
          />
        </div>
      </main>
    </div>
  );
};
