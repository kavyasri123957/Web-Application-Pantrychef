import React from 'react';
import { ChefHat, ArrowLeft, Heart, Clock, LogOut, Trash2, ArrowRight } from 'lucide-react';
import { UserProfile, Recipe } from '../types';

interface MyRecipesProps {
  user: UserProfile;
  onNavigateHome: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onLogout: () => void;
}

export const MyRecipes: React.FC<MyRecipesProps> = ({
  user,
  onNavigateHome,
  onSelectRecipe,
  onLogout,
}) => {
  const savedRecipes: Recipe[] = [
    {
      id: '1',
      name: 'Potato Tomato Curry',
      category: 'South Indian Curry',
      cookingTime: '25 min',
      difficulty: 'Medium',
      description: 'A comforting, spicy gravy cooked with tender potatoes, ripe tomatoes, and aromatic Indian spices.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Potato (200g)', 'Tomato (150g)', 'Onion (100g)', 'Spices'],
    },
    {
      id: '3',
      name: 'Potato Masala',
      category: 'South Indian Classic',
      cookingTime: '30 min',
      difficulty: 'Medium',
      description: 'Classic spiced mashed potato filling infused with onions, ginger, and turmeric. Perfect with Dosas.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Potato (200g)', 'Onion (100g)', 'Mustard Seeds', 'Turmeric'],
    },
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
      <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1">
        <div className="mb-8">
          <span className="px-3 py-1 bg-rose-100 text-rose-800 font-bold text-xs rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit">
            <Heart className="w-3.5 h-3.5 fill-current text-rose-600" />
            Saved Bookmarks
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            My Saved Recipes
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Access your saved favorite dishes and review your cooking history.
          </p>
        </div>

        {savedRecipes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto">
            <p className="text-slate-500 text-sm">No saved recipes yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedRecipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 uppercase">{recipe.category}</span>
                    <h3 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-700 transition-colors">
                      {recipe.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">{recipe.description}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    {recipe.cookingTime}
                  </span>

                  <button
                    onClick={() => onSelectRecipe(recipe)}
                    className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-1"
                  >
                    <span>View Recipe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
