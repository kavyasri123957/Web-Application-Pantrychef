import React, { useState } from 'react';
import { ChefHat, ArrowLeft, Heart, Star, Clock, Flame, Utensils, Check, Plus, LogOut } from 'lucide-react';
import { UserProfile, Recipe } from '../types';
import { ALL_RECIPES, calculateRecipeMatch } from '../data/recipes';

export interface RecipeRecommendationsProps {
  user: UserProfile;
  selectedIngredients: any[];
  quantities: Record<string, string>;
  onBackToQuantities: () => void;
  onModifyIngredients: () => void;
  onNavigateHome: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onLogout: () => void;
}

export const RecipeRecommendations: React.FC<RecipeRecommendationsProps> = ({
  user,
  selectedIngredients,
  quantities,
  onBackToQuantities,
  onModifyIngredients,
  onNavigateHome,
  onSelectRecipe,
  onLogout,
}) => {
  const [savedRecipeIds, setSavedRecipeIds] = useState<string[]>([]);

  const toggleSaveRecipe = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedRecipeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Default fallback if no ingredients passed directly
  const ingredientsList =
    selectedIngredients.length > 0
      ? selectedIngredients
      : [
          { id: '1', name: 'Potato', icon: '🥔' },
          { id: '2', name: 'Tomato', icon: '🍅' },
          { id: '3', name: 'Onion', icon: '🧅' },
          { id: '4', name: 'Green Chilli', icon: '🌶️' },
        ];

  const selectedNames = ingredientsList.map((item) => item.name);

  // Calculate matching recipes using calculateRecipeMatch helper
  const recipeMatches = ALL_RECIPES.map((recipe) => {
    const match = calculateRecipeMatch(recipe, selectedNames);
    return {
      ...recipe,
      matchPercentage: match.matchPercentage,
      availableIngredients: match.available,
      missingIngredients: match.missing,
    };
  })
    // Sort highest match first, then by rating
    .sort((a, b) => {
      if (b.matchPercentage !== a.matchPercentage) {
        return b.matchPercentage - a.matchPercentage;
      }
      return (b.rating || 0) - (a.rating || 0);
    });

  // Filter recipes that have at least 1 matching ingredient or percentage > 0
  const validMatches = recipeMatches.filter((r) => r.matchPercentage > 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onNavigateHome}>
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-2 rounded-xl">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg text-slate-900">
              Pantry<span className="text-emerald-600">Chef</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onBackToQuantities}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Quantities</span>
            </button>

            <button
              onClick={onNavigateHome}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
            >
              Back to Dashboard
            </button>

            <button
              onClick={onLogout}
              className="px-3 py-1.5 border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 font-bold text-xs rounded-xl flex items-center gap-1 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1">
        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-extrabold text-xs rounded-full uppercase tracking-wider">
                Matching Results
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Recipes You Can Make
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Based on the ingredients available in your pantry.
              </p>
            </div>

            <button
              onClick={onModifyIngredients}
              className="px-4 py-2.5 bg-white border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-700 font-bold text-xs sm:text-sm rounded-xl shadow-2xs transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>Modify Ingredients</span>
            </button>
          </div>

          {/* Selected Ingredients Bar */}
          <div className="mt-6 p-4 bg-white border border-slate-200/80 rounded-2xl shadow-2xs">
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
              Your Ingredients ({ingredientsList.length}):
            </p>
            <div className="flex flex-wrap gap-2">
              {ingredientsList.map((item) => {
                const qty = quantities[item.id] || '100 g';
                return (
                  <div
                    key={item.id}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-2"
                  >
                    <span>{item.icon || '🥬'}</span>
                    <span>{item.name}</span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200/60">
                      {qty}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recipes Grid or No Match State */}
        {validMatches.length === 0 ? (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto my-12 shadow-sm">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              🔍
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
              No close recipe matches found.
            </h2>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Try adding another ingredient to your pantry to discover delicious recipes you can cook.
            </p>
            <button
              onClick={onModifyIngredients}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Modify Ingredients</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {validMatches.map((recipe) => {
              const isSaved = savedRecipeIds.includes(recipe.id);

              // Badge styling by match percentage
              const matchPct = recipe.matchPercentage || 0;
              let badgeBg = 'bg-emerald-500 text-white';
              if (matchPct < 50) {
                badgeBg = 'bg-slate-700 text-white';
              } else if (matchPct < 85) {
                badgeBg = 'bg-teal-600 text-white';
              }

              return (
                <div
                  key={recipe.id}
                  onClick={() => onSelectRecipe(recipe)}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Image Header */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                      {/* Match Badge */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`px-3 py-1 font-extrabold text-xs rounded-xl shadow-sm ${badgeBg}`}
                        >
                          {matchPct}% Match
                        </span>
                      </div>

                      {/* Heart Save Button */}
                      <button
                        onClick={(e) => toggleSaveRecipe(recipe.id, e)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                          isSaved
                            ? 'bg-rose-500 text-white'
                            : 'bg-slate-900/40 text-white hover:bg-slate-900/70'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      {/* Bottom Info Bar over Image */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
                        <div className="flex items-center gap-1.5 bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-lg">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span>{recipe.rating || 4.7}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-lg">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-emerald-400" />
                            {recipe.cookingTime}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-amber-400" />
                            {recipe.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-4">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {recipe.category || 'Indian Curry'}
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900 mt-1 group-hover:text-emerald-700 transition-colors">
                          {recipe.name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                          {recipe.description}
                        </p>
                      </div>

                      {/* Available vs Missing Ingredients */}
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        {recipe.availableIngredients && recipe.availableIngredients.length > 0 && (
                          <div>
                            <p className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider mb-1">
                              Available ({recipe.availableIngredients.length}):
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {recipe.availableIngredients.slice(0, 5).map((ing, idx) => (
                                <span
                                  key={idx}
                                  className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1"
                                >
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  {ing}
                                </span>
                              ))}
                              {recipe.availableIngredients.length > 5 && (
                                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                                  +{recipe.availableIngredients.length - 5} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {recipe.missingIngredients && recipe.missingIngredients.length > 0 && (
                          <div>
                            <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                              Missing ({recipe.missingIngredients.length}):
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {recipe.missingIngredients.slice(0, 4).map((ing, idx) => (
                                <span
                                  key={idx}
                                  className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md"
                                >
                                  • {ing}
                                </span>
                              ))}
                              {recipe.missingIngredients.length > 4 && (
                                <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                                  +{recipe.missingIngredients.length - 4} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Button */}
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => onSelectRecipe(recipe)}
                      className="w-full py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>View Recipe</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
