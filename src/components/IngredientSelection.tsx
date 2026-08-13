import React, { useState } from 'react';
import { ChefHat, ArrowLeft, Search, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';
import { ALL_INGREDIENTS, IngredientItem } from '../data/ingredients';

interface IngredientSelectionProps {
  user: UserProfile;
  initialSelectedIngredients?: any[];
  onContinueToQuantity: (selectedIngredients: any[]) => void;
  onNavigateHome: () => void;
  onLogout: () => void;
}

const getIconAnimation = (name: string, category: string) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('chicken')) {
    return {
      animate: { y: [0, -3, 0] },
      transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
    };
  }
  if (
    lowerName.includes('fish') ||
    lowerName.includes('prawn') ||
    lowerName.includes('crab') ||
    lowerName.includes('pomfret') ||
    lowerName.includes('salmon')
  ) {
    return {
      animate: { x: [0, 2, -2, 0], y: [0, -2, 1, 0] },
      transition: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' as const },
    };
  }
  if (lowerName.includes('egg')) {
    return {
      animate: { rotate: [0, 3, -3, 0] },
      transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const },
    };
  }
  if (category === 'Vegetables') {
    return {
      animate: { y: [0, -2.5, 0] },
      transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
    };
  }
  return {
    animate: { y: [0, -2, 0] },
    transition: { duration: 3.0, repeat: Infinity, ease: 'easeInOut' as const },
  };
};

export const IngredientSelection: React.FC<IngredientSelectionProps> = ({
  user,
  initialSelectedIngredients = [],
  onContinueToQuantity,
  onNavigateHome,
  onLogout,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    initialSelectedIngredients.map((item) => item.id)
  );

  const categories = ['All', 'Vegetables', 'South Indian', 'North Indian', 'Non-Vegetarian', 'Common / Spices'];

  const toggleIngredient = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filtered = ALL_INGREDIENTS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
      <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="mb-8">
          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full uppercase tracking-wider">
            Step 1 of 2
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Select Your Available Ingredients
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Check off all the items currently sitting in your kitchen or pantry.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4 mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ingredients (e.g. Potato, Tomato, Paneer, Chicken, Coconut)..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all shadow-xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Ingredient Grid with Animations */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const iconAnim = getIconAnimation(item.name, item.category);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleIngredient(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20 shadow-md'
                      : 'bg-white border-slate-200/80 text-slate-700 hover:border-emerald-300 hover:shadow-md shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="text-2xl inline-block"
                      animate={isSelected ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.span
                        className="inline-block"
                        animate={iconAnim.animate}
                        transition={iconAnim.transition}
                      >
                        {item.icon}
                      </motion.span>
                    </motion.div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.category}</p>
                    </div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{
                      scale: isSelected ? 1 : 0.95,
                      backgroundColor: isSelected ? '#059669' : '#ffffff',
                      borderColor: isSelected ? '#059669' : '#cbd5e1',
                    }}
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center text-xs font-bold transition-colors ${
                      isSelected ? 'text-white' : 'text-transparent'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      >
                        ✓
                      </motion.span>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Floating Bottom Action Bar */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-lg flex items-center justify-between sticky bottom-6 z-20">
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              {selectedIds.length} Ingredients Selected
            </p>
            <p className="text-xs text-slate-500">Ready for quantity specification</p>
          </div>

          <button
            onClick={() => {
              const selectedItems = ALL_INGREDIENTS.filter((i) => selectedIds.includes(i.id));
              onContinueToQuantity(selectedItems);
            }}
            disabled={selectedIds.length === 0}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Proceed to Quantities →</span>
          </button>
        </div>
      </main>
    </div>
  );
};
