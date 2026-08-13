import React, { useState } from 'react';
import { ChefHat, ArrowLeft, Search, Clock, Heart, Star, LogOut, Sparkles } from 'lucide-react';
import { UserProfile, Recipe } from '../types';
import { ALL_RECIPES } from '../data/recipes';

interface RecipeExplorationProps {
  user: UserProfile;
  onNavigateHome: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onLogout: () => void;
}

export const RecipeExploration: React.FC<RecipeExplorationProps> = ({
  user,
  onNavigateHome,
  onSelectRecipe,
  onLogout,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>(['1', '26', '42']);

  const categories = [
    'All',
    'South Indian',
    'North Indian',
    'Andhra',
    'Vegetarian',
    'Non-Vegetarian',
    'Quick Meals',
    'Rice',
    'Curries'
  ];

  const filtered = ALL_RECIPES.filter((r) => {
    let matchesCat = true;
    if (selectedCategory === 'Vegetarian') {
      matchesCat = r.diet === 'Vegetarian';
    } else if (selectedCategory === 'Non-Vegetarian') {
      matchesCat = r.diet === 'Non-Vegetarian';
    } else if (selectedCategory === 'Curries') {
      matchesCat = r.category === 'Curries' || r.name.toLowerCase().includes('curry') || r.name.toLowerCase().includes('masala');
    } else if (selectedCategory !== 'All') {
      matchesCat = r.category === selectedCategory || r.region === selectedCategory;
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.region.toLowerCase().includes(q) ||
      r.ingredients.some((ing) => ing.toLowerCase().includes(q));

    return matchesCat && matchesSearch;
  });

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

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
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="mb-8">
          <span className="px-3 py-1 bg-amber-100 text-amber-800 font-bold text-xs rounded-full uppercase tracking-wider">
            Recipe Catalog
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Explore All PantryChef Recipes
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Browse our full library of home-cooking dishes, regional specialties, and fast meal ideas.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search recipes by name or ingredient..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:border-emerald-500 shadow-xs"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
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

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <button
                    onClick={(e) => toggleSave(e, recipe.id)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-xs transition-colors ${
                      savedIds.includes(recipe.id) ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-600'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <div className="p-5">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">
                    {recipe.category}
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-base mt-1 group-hover:text-emerald-700 transition-colors">
                    {recipe.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{recipe.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {recipe.cookingTime}
                </span>

                <button
                  onClick={() => onSelectRecipe(recipe)}
                  className="px-3.5 py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
