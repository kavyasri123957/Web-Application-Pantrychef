import React, { useState } from 'react';
import { ChefHat, Check, Plus, Minus, ArrowRight, Sparkles, Utensils, Users, Award, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { UserProfile, UserPreferences } from '../types';

interface PantryChefSetupProps {
  user: UserProfile;
  onFinishSetup: (preferences: UserPreferences) => void;
  onSkipSetup: () => void;
}

export const PantryChefSetup: React.FC<PantryChefSetupProps> = ({
  user,
  onFinishSetup,
  onSkipSetup,
}) => {
  // SECTION 1 — FOOD PREFERENCE (Single select)
  const [foodPreference, setFoodPreference] = useState<'Vegetarian' | 'Non-Vegetarian' | 'Both'>('Both');

  // SECTION 2 — CUISINES (Multi select)
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(['Indian', 'South Indian']);

  // SECTION 3 — SERVINGS (Number stepper: 1 to 10)
  const [servings, setServings] = useState<number>(2);

  // SECTION 4 — COOKING EXPERIENCE (Single select)
  const [cookingExperience, setCookingExperience] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');

  // SECTION 5 — MEAL PREFERENCE (Multi select)
  const [selectedMeals, setSelectedMeals] = useState<string[]>(['Breakfast', 'Dinner']);

  // Toggle Cuisine helper
  const handleToggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  // Toggle Meal helper
  const handleToggleMeal = (meal: string) => {
    setSelectedMeals((prev) =>
      prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]
    );
  };

  // Stepper handlers
  const handleIncrementServings = () => {
    setServings((prev) => Math.min(10, prev + 1));
  };

  const handleDecrementServings = () => {
    setServings((prev) => Math.max(1, prev - 1));
  };

  // Finish setup handler
  const handleFinish = () => {
    const preferences: UserPreferences = {
      foodPreference,
      cuisines: selectedCuisines,
      servings,
      cookingExperience,
      meals: selectedMeals,
    };

    // Store temporarily in localStorage for demonstration & persistence
    try {
      localStorage.setItem('pantrychef_user_preferences', JSON.stringify(preferences));
    } catch (e) {
      console.warn('LocalStorage save skipped', e);
    }

    onFinishSetup(preferences);
  };

  // Skip setup handler
  const handleSkip = () => {
    onSkipSetup();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="text-lg font-black text-slate-900 tracking-tight">PantryChef</span>
          </div>

          <button
            onClick={handleSkip}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
          >
            Skip for now
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
        {/* PAGE HEADER */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>Welcome, {user.name}!</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let&apos;s Personalize Your PantryChef
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-xl mx-auto leading-relaxed">
            Tell us a little about your cooking preferences so we can give you better recipe recommendations.
          </p>
        </div>

        {/* ONBOARDING FORM SECTIONS */}
        <div className="space-y-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xl">
          {/* SECTION 1 — FOOD PREFERENCE */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">1</span>
              <h2 className="text-base font-bold text-slate-900">What type of food do you prefer?</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: 'Vegetarian', icon: '🥬', desc: '100% Plant-based & Veg' },
                { label: 'Non-Vegetarian', icon: '🍗', desc: 'Includes Meat & Poultry' },
                { label: 'Both', icon: '🥗', desc: 'Flexible Diet Options' },
              ].map((opt) => {
                const isSelected = foodPreference === opt.label;
                return (
                  <motion.button
                    key={opt.label}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFoodPreference(opt.label as any)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-900 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{opt.icon}</span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'}`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <div>
                      <p className="font-extrabold text-sm">{opt.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* SECTION 2 — CUISINES */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">2</span>
                <h2 className="text-base font-bold text-slate-900">Which cuisines do you enjoy?</h2>
              </div>
              <span className="text-xs text-slate-400 font-semibold">Multiple allowed</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              {[
                { name: 'Indian', icon: '🍛' },
                { name: 'South Indian', icon: '🫓' },
                { name: 'North Indian', icon: '🥘' },
                { name: 'Chinese', icon: '🥢' },
                { name: 'Italian', icon: '🍕' },
                { name: 'Mexican', icon: '🌮' },
              ].map((c) => {
                const isSelected = selectedCuisines.includes(c.name);
                return (
                  <motion.button
                    key={c.name}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleToggleCuisine(c.name)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-900 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{c.icon}</span>
                      <span className="font-bold text-xs sm:text-sm">{c.name}</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'}`}>
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* SECTION 3 — SERVINGS */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">3</span>
              <h2 className="text-base font-bold text-slate-900">How many people do you usually cook for?</h2>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between max-w-sm">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-bold text-slate-800">
                  {servings} {servings === 1 ? 'Person' : 'People'}
                </span>
              </div>

              {/* Stepper */}
              <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-1 shadow-xs">
                <button
                  type="button"
                  onClick={handleDecrementServings}
                  disabled={servings <= 1}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition-colors disabled:opacity-40"
                  aria-label="Decrease servings"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-sm font-extrabold text-slate-900">{servings}</span>
                <button
                  type="button"
                  onClick={handleIncrementServings}
                  disabled={servings >= 10}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition-colors disabled:opacity-40"
                  aria-label="Increase servings"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* SECTION 4 — COOKING EXPERIENCE */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">4</span>
              <h2 className="text-base font-bold text-slate-900">What&apos;s your cooking experience?</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { name: 'Beginner', icon: '🌱', desc: 'Simple & Quick recipes' },
                { name: 'Intermediate', icon: '🍳', desc: 'Everyday home cooking' },
                { name: 'Advanced', icon: '🧑‍🍳', desc: 'Complex culinary dishes' },
              ].map((exp) => {
                const isSelected = cookingExperience === exp.name;
                return (
                  <motion.button
                    key={exp.name}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCookingExperience(exp.name as any)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-900 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{exp.icon}</span>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'}`}>
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                    <div>
                      <p className="font-extrabold text-sm">{exp.name}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{exp.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* SECTION 5 — MEAL PREFERENCE */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">5</span>
                <h2 className="text-base font-bold text-slate-900">What meals do you usually cook?</h2>
              </div>
              <span className="text-xs text-slate-400 font-semibold">Multiple allowed</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              {[
                { name: 'Breakfast', icon: '🍳' },
                { name: 'Lunch', icon: '🥗' },
                { name: 'Dinner', icon: '🍲' },
                { name: 'Snacks', icon: '🥨' },
                { name: 'Desserts', icon: '🍰' },
              ].map((m) => {
                const isSelected = selectedMeals.includes(m.name);
                return (
                  <motion.button
                    key={m.name}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleToggleMeal(m.name)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-slate-900 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{m.icon}</span>
                      <span className="font-bold text-xs sm:text-sm">{m.name}</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'border border-slate-300'}`}>
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* FINISH BUTTONS */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleSkip}
              className="w-full sm:w-auto px-6 py-3 text-slate-600 hover:text-slate-900 font-bold text-sm rounded-xl hover:bg-slate-100 transition-colors"
            >
              Skip for now
            </button>

            <button
              onClick={handleFinish}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Finish Setup →</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
