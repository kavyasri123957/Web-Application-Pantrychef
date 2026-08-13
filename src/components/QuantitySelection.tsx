import React, { useState } from 'react';
import { ChefHat, ArrowLeft, ArrowRight, CheckCircle2, LogOut } from 'lucide-react';
import { UserProfile } from '../types';

interface QuantitySelectionProps {
  user: UserProfile;
  selectedIngredients: any[];
  onBackToIngredients: () => void;
  onNavigateHome: () => void;
  onLogout: () => void;
  onMatchRecipes?: (selectedIngredients: any[], quantities: Record<string, string>) => void;
}

export const QuantitySelection: React.FC<QuantitySelectionProps> = ({
  user,
  selectedIngredients,
  onBackToIngredients,
  onNavigateHome,
  onLogout,
  onMatchRecipes,
}) => {
  const [quantities, setQuantities] = useState<Record<string, string>>({
    '1': '200 g',
    '2': '150 g',
    '3': '100 g',
    '4': '3 pieces',
  });

  const handleQuantityChange = (id: string, val: string) => {
    setQuantities((prev) => ({ ...prev, [id]: val }));
  };

  const defaultIngredients = selectedIngredients.length > 0 ? selectedIngredients : [
    { id: '1', name: 'Potato', icon: '🥔' },
    { id: '2', name: 'Tomato', icon: '🍅' },
    { id: '3', name: 'Onion', icon: '🧅' },
    { id: '4', name: 'Green Chilli', icon: '🌶️' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onNavigateHome}>
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-2 rounded-xl">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg text-slate-900">
              Pantry<span className="text-emerald-600">Chef</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </button>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 font-bold text-xs rounded-xl flex items-center gap-1 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="mb-8">
          <span className="px-3 py-1 bg-amber-100 text-amber-800 font-bold text-xs rounded-full uppercase tracking-wider">
            Step 2 of 2
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Specify Ingredient Quantities
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Specify roughly how much you have of each item so we can scale recipe measurements.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4 mb-8">
          {defaultIngredients.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="font-extrabold text-slate-900 text-sm">{item.name}</p>
                  <p className="text-[11px] text-slate-400 font-medium">In your pantry</p>
                </div>
              </div>

              <input
                type="text"
                value={quantities[item.id] || '100 g'}
                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                placeholder="e.g. 200g or 3 pcs"
                className="w-32 px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500 text-right"
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            onClick={onBackToIngredients}
            className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-xl transition-colors"
          >
            ← Modify Selection
          </button>

          <button
            onClick={() => {
              if (onMatchRecipes) {
                onMatchRecipes(defaultIngredients, quantities);
              } else {
                onNavigateHome();
              }
            }}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Match Recipes Now</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>
      </main>
    </div>
  );
};
