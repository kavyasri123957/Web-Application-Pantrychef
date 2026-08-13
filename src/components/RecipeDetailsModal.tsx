import React, { useState } from 'react';
import { X, Clock, Flame, ChefHat, Utensils, Globe, Check } from 'lucide-react';
import { Recipe } from '../types';
import {
  SupportedLanguage,
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  getTranslatedRecipeName,
  getTranslatedRecipeDescription,
  getTranslatedIngredientName,
  getRecipeStepsForLanguage,
} from '../utils/recipeTranslations';

interface RecipeDetailsModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

// Module-level variable to persist selected language across modal opens during session
let persistedLanguage: SupportedLanguage = 'en';

export const RecipeDetailsModal: React.FC<RecipeDetailsModalProps> = ({ recipe, onClose }) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>(persistedLanguage);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  if (!recipe) return null;

  const handleLanguageChange = (lang: SupportedLanguage) => {
    setSelectedLang(lang);
    persistedLanguage = lang;
    setIsLangDropdownOpen(false);
  };

  const ui = UI_TRANSLATIONS[selectedLang] || UI_TRANSLATIONS.en;

  const translatedName = getTranslatedRecipeName(recipe.name, selectedLang);
  const translatedDesc = getTranslatedRecipeDescription(recipe.name, recipe.description, selectedLang);
  const displayedSteps = getRecipeStepsForLanguage(recipe, selectedLang);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full backdrop-blur-md transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-72 w-full shrink-0">
          <img src={recipe.image} alt={recipe.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

          {/* Top Language Selector on Hero Image */}
          <div className="absolute top-4 left-4 z-10">
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="px-3 py-1.5 bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-bold rounded-xl backdrop-blur-md border border-white/20 flex items-center gap-1.5 transition-all shadow-md"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>{ui.language}:</span>
                <span className="text-emerald-400 font-extrabold">
                  {SUPPORTED_LANGUAGES.find((l) => l.code === selectedLang)?.nativeName}
                </span>
                <span className="text-[10px] text-slate-300 ml-0.5">▼</span>
              </button>

              {/* Language Dropdown Menu */}
              {isLangDropdownOpen && (
                <div className="absolute top-full left-0 mt-1.5 w-40 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-30 animate-fade-in text-slate-800">
                  {SUPPORTED_LANGUAGES.map((lang) => {
                    const isSelected = selectedLang === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full px-3.5 py-2 text-left text-xs font-bold flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-emerald-50 text-emerald-700 font-extrabold'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{lang.nativeName}</span>
                          <span className="text-[10px] text-slate-400 font-medium">({lang.label})</span>
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-2.5 py-0.5 bg-emerald-500 font-extrabold text-[10px] uppercase tracking-wider rounded-lg">
                {recipe.category || 'Curry'}
              </span>
              {recipe.region && (
                <span className="px-2.5 py-0.5 bg-amber-500/90 font-extrabold text-[10px] uppercase tracking-wider rounded-lg text-white">
                  {recipe.region}
                </span>
              )}
              {recipe.diet && (
                <span
                  className={`px-2.5 py-0.5 font-extrabold text-[10px] uppercase tracking-wider rounded-lg text-white ${
                    recipe.diet === 'Vegetarian' ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}
                >
                  {recipe.diet === 'Vegetarian' ? ui.vegetarian : ui.nonVegetarian}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 drop-shadow-xs transition-all">
              {translatedName}
            </h2>
            <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-slate-200 flex-wrap">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-emerald-400" />
                {recipe.cookingTime}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-amber-400" />
                {recipe.difficulty === 'Easy' ? ui.easy : recipe.difficulty === 'Medium' ? ui.medium : ui.hard}
              </span>
              {recipe.servings && (
                <>
                  <span>•</span>
                  <span>
                    {ui.serves} {recipe.servings}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Recipe Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed transition-all">{translatedDesc}</p>

          {/* Detailed Ingredients */}
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <Utensils className="w-4 h-4 text-emerald-600" />
              <span>{ui.ingredientsNeeded}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.detailedIngredients && recipe.detailedIngredients.length > 0
                ? recipe.detailedIngredients.map((ing, i) => {
                    const translatedIngName = getTranslatedIngredientName(ing.name, selectedLang);
                    return (
                      <div
                        key={i}
                        className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-between transition-all"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          <span>{translatedIngName}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200 shrink-0">
                          {ing.quantity} {ing.unit}
                        </span>
                      </div>
                    );
                  })
                : (recipe.ingredients || []).map((ingStr, i) => {
                    const translatedIngName = getTranslatedIngredientName(ingStr, selectedLang);
                    return (
                      <div
                        key={i}
                        className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-bold text-slate-800 flex items-center gap-2 transition-all"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span>{translatedIngName}</span>
                      </div>
                    );
                  })}
            </div>
          </div>

          {/* Step by Step Instructions */}
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-amber-600" />
              <span>{ui.stepByStepGuide}</span>
            </h3>
            <div className="space-y-3">
              {displayedSteps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-2xl flex items-start gap-3 transition-all"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{stepText}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Close Bar */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-slate-600">
                Language: <span className="text-emerald-700 font-extrabold">{SUPPORTED_LANGUAGES.find(l => l.code === selectedLang)?.nativeName}</span>
              </span>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
            >
              {ui.closeRecipe}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
