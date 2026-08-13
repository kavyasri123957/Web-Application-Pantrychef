import React, { useState } from 'react';
import {
  ChefHat,
  LogOut,
  Search,
  Sparkles,
  Utensils,
  BookOpen,
  Heart,
  Clock,
  Star,
  ArrowRight,
  Plus,
  CheckCircle2,
  Menu,
  X,
  User,
  ChevronRight,
  Flame,
  Award,
  Layers,
  Filter,
} from 'lucide-react';
import { UserProfile, Recipe } from '../types';
import { ALL_RECIPES, calculateRecipeMatch } from '../data/recipes';

interface DashboardPreviewProps {
  user: UserProfile;
  onLogout: () => void;
  onNavigateToIngredients: () => void;
  onNavigateToExplore: () => void;
  onNavigateToMyRecipes: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({
  user,
  onLogout,
  onNavigateToIngredients,
  onNavigateToExplore,
  onNavigateToMyRecipes,
  onSelectRecipe,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedRecipeIds, setSavedRecipeIds] = useState<string[]>(['1', '3']);

  const toggleSaveRecipe = (e: React.MouseEvent, recipeId: string) => {
    e.stopPropagation();
    setSavedRecipeIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  // Current sample pantry ingredients for matching on Dashboard
  const pantryIngredients = ['Potato', 'Tomato', 'Onion', 'Green Chilli'];

  // Dynamically calculate top 3 matches from the 50 recipe dataset
  const recipeMatches: Recipe[] = ALL_RECIPES.map((recipe) => {
    const match = calculateRecipeMatch(recipe, pantryIngredients);
    return {
      ...recipe,
      matchPercentage: match.matchPercentage,
    };
  })
    .sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0))
    .slice(0, 3);

  // Popular recipes picked from dataset
  const popularRecipes: Recipe[] = [
    ALL_RECIPES[0],  // Masala Dosa
    ALL_RECIPES[25], // Paneer Butter Masala
    ALL_RECIPES[41], // Chicken Biryani
    ALL_RECIPES[30], // Rajma Masala
  ];

  const pantryItems = [
    { name: 'Potato', amount: '200 g', icon: '🥔', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Tomato', amount: '150 g', icon: '🍅', color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { name: 'Onion', amount: '100 g', icon: '🧅', color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { name: 'Green Chilli', amount: '3 pieces', icon: '🌶️', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* CSS Animation styles for floating food icons */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(5deg); }
        }
        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(8px) rotate(-6deg); }
        }
        .animate-float-1 { animation: floatSlow 4s ease-in-out infinite; }
        .animate-float-2 { animation: floatReverse 5s ease-in-out infinite; }
        .animate-float-3 { animation: floatSlow 6s ease-in-out infinite 1s; }
      `}</style>

      {/* ================================================== */}
      {/* STICKY HEADER */}
      {/* ================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-2.5 rounded-2xl shadow-md shadow-emerald-600/20">
              <ChefHat className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900">
                Pantry<span className="text-emerald-600">Chef</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase -mt-1 hidden sm:block">
                Smart Kitchen Assistant
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-3.5 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl transition-colors"
            >
              Home
            </button>
            <button
              onClick={onNavigateToIngredients}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 rounded-xl transition-colors"
            >
              Find Recipes
            </button>
            <button
              onClick={onNavigateToExplore}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 rounded-xl transition-colors"
            >
              Explore Recipes
            </button>
            <a
              href="#how-it-works"
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 rounded-xl transition-colors"
            >
              How It Works
            </a>
            <button
              onClick={onNavigateToMyRecipes}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-emerald-600 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <span>My Recipes</span>
              {savedRecipeIds.length > 0 && (
                <span className="px-1.5 py-0.5 bg-rose-500 text-white font-bold text-[10px] rounded-full">
                  {savedRecipeIds.length}
                </span>
              )}
            </button>
          </nav>

          {/* User Profile & Logout (Right side) */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2.5 pl-3 pr-4 py-1.5 bg-slate-100/80 border border-slate-200/80 rounded-2xl">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {user.name ? user.name.charAt(0).toUpperCase() : 'C'}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-extrabold text-slate-900 leading-none">
                  {user.name || 'Chef'}
                </span>
                <span className="text-[10px] font-medium text-slate-500 leading-tight mt-0.5 max-w-[120px] truncate">
                  {user.email}
                </span>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 rounded-xl transition-all flex items-center gap-1.5"
              title="Logout session"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-fade-in">
            <div className="p-3 bg-slate-50 rounded-2xl mb-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                {user.name ? user.name.charAt(0).toUpperCase() : 'C'}
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">{user.name || 'Chef'}</p>
                <p className="text-[11px] text-slate-500">{user.email}</p>
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-4 py-2.5 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl"
            >
              Home
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToIngredients();
              }}
              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
            >
              Find Recipes
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToExplore();
              }}
              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
            >
              Explore Recipes
            </button>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
            >
              How It Works
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateToMyRecipes();
              }}
              className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl flex items-center justify-between"
            >
              <span>My Recipes</span>
              {savedRecipeIds.length > 0 && (
                <span className="px-2 py-0.5 bg-rose-500 text-white text-[10px] font-bold rounded-full">
                  {savedRecipeIds.length}
                </span>
              )}
            </button>
            <div className="pt-2">
              <button
                onClick={onLogout}
                className="w-full py-2.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ================================================== */}
      {/* MAIN HERO SECTION */}
      {/* ================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/20 to-slate-50 pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/80 rounded-full text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>AI Pantry Cooking Engine Active</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
                What can you <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 bg-clip-text text-transparent">
                  cook today?
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                Use the ingredients you already have and discover delicious, home-cooked recipes with PantryChef without going to the grocery store.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={onNavigateToIngredients}
                  className="px-7 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 active:scale-[0.99] text-white font-extrabold rounded-2xl text-sm sm:text-base shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2.5 group"
                >
                  <span>Find Recipes</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={onNavigateToExplore}
                  className="px-6 py-4 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-800 font-extrabold rounded-2xl text-sm sm:text-base border border-slate-200/90 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Explore Recipes</span>
                </button>
              </div>

              {/* Stat Chips */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-slate-200/70 max-w-lg">
                <div>
                  <p className="text-lg sm:text-2xl font-black text-slate-900">500+</p>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Recipes</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl font-black text-emerald-600">0%</p>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Food Waste</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl font-black text-amber-600">15 min</p>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Avg Prep Time</p>
                </div>
              </div>
            </div>

            {/* Right Culinary Visual Column with floating food icons */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Background ambient glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-200/50 via-amber-200/40 to-teal-200/50 rounded-3xl blur-2xl opacity-60" />

                {/* Floating Food Icons */}
                <div className="absolute -top-4 left-4 z-20 text-3xl sm:text-4xl select-none animate-float-1 drop-shadow-md">
                  🥔
                </div>
                <div className="absolute top-1/4 -right-4 z-20 text-3xl sm:text-4xl select-none animate-float-2 drop-shadow-md">
                  🍅
                </div>
                <div className="absolute bottom-1/3 -left-6 z-20 text-3xl sm:text-4xl select-none animate-float-3 drop-shadow-md">
                  🧅
                </div>
                <div className="absolute -bottom-4 right-8 z-20 text-3xl sm:text-4xl select-none animate-float-1 drop-shadow-md">
                  🌶️
                </div>
                <div className="absolute top-10 right-12 z-20 text-2xl sm:text-3xl select-none animate-float-2 drop-shadow-md">
                  🥕
                </div>
                <div className="absolute bottom-10 left-12 z-20 text-2xl sm:text-3xl select-none animate-float-3 drop-shadow-md">
                  🍃
                </div>

                {/* Main Hero Featured Food Card */}
                <div className="relative z-10 bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-slate-200/80 group">
                  <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
                      alt="Fresh home cooking ingredients and pan"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="px-2.5 py-1 bg-emerald-500 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg shadow-xs">
                        Featured Today
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold mt-1.5 text-white drop-shadow-xs">
                        Potato Tomato Curry & Pan Fry
                      </h3>
                      <p className="text-xs text-slate-200 font-medium">Ready with your pantry items in 25 mins</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* QUICK ACTIONS ("Start Cooking") */}
      {/* ================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Start Cooking
            </h2>
            <p className="text-slate-500 text-sm mt-1.5">
              Choose your cooking workflow or manage your saved culinary bookmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Find Recipes */}
            <div
              onClick={onNavigateToIngredients}
              className="bg-gradient-to-b from-slate-50 to-emerald-50/30 p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-xs group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  🥕
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Find Recipes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Select the ingredients available in your kitchen to get instant recipe matches.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>Find Recipes Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 2: Explore Recipes */}
            <div
              onClick={onNavigateToExplore}
              className="bg-gradient-to-b from-slate-50 to-amber-50/30 p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-xs group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  🍛
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">
                  Explore Recipes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Discover recipes, meal ideas, and traditional regional cooking styles.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-amber-700">
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 3: My Recipes */}
            <div
              onClick={onNavigateToMyRecipes}
              className="bg-gradient-to-b from-slate-50 to-rose-50/30 p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-xs group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all">
                  ❤️
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-rose-700 transition-colors">
                  My Recipes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  View your bookmarked recipes, custom meal notes, and past cooking logs.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-rose-700">
                <span>View My Saved ({savedRecipeIds.length})</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* HOW PANTRYCHEF WORKS */}
      {/* ================================================== */}
      <section id="how-it-works" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-extrabold uppercase tracking-wider">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              How PantryChef Works
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Transform everyday pantry items into gourmet meals in minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-emerald-600/30">01</span>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg my-3">
                🥕
              </div>
              <h3 className="font-extrabold text-slate-900 text-base mb-1">Select Ingredients</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Choose what vegetables, spices, and staples are available in your kitchen.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-emerald-600/30">02</span>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg my-3">
                ⚖️
              </div>
              <h3 className="font-extrabold text-slate-900 text-base mb-1">Add Quantities</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tell us approximately how much of each ingredient you have on hand.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-emerald-600/30">03</span>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg my-3">
                🎯
              </div>
              <h3 className="font-extrabold text-slate-900 text-base mb-1">Get Recipe Matches</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our smart engine ranks recipes based on percentage ingredient match.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative">
              <span className="text-3xl font-black text-emerald-600/30">04</span>
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold text-lg my-3">
                👨‍🍳
              </div>
              <h3 className="font-extrabold text-slate-900 text-base mb-1">Start Cooking</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Follow clear step-by-step instructions with preparation tips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* YOUR PANTRY PREVIEW & RECIPES YOU CAN MAKE */}
      {/* ================================================== */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Your Pantry Section */}
            <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">What&apos;s In Your Pantry?</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Your currently selected kitchen items</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 px-2.5 py-1 bg-emerald-100 rounded-full">
                    4 Items
                  </span>
                </div>

                <div className="space-y-3">
                  {pantryItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-between shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{item.name}</p>
                          <p className="text-[11px] text-slate-500 font-medium">Available in stock</p>
                        </div>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-xl border ${item.color}`}>
                        {item.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200">
                <button
                  onClick={onNavigateToIngredients}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Manage Pantry Ingredients</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Recipes You Can Make */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Recipes You Can Make</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Matched from your pantry items</p>
                </div>
                <button
                  onClick={onNavigateToExplore}
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <span>See All Matches</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                {recipeMatches.map((recipe, index) => (
                  <div
                    key={recipe.id}
                    onClick={() => onSelectRecipe(recipe)}
                    className="p-4 bg-white border border-slate-200/80 hover:border-emerald-300 rounded-3xl shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                        <img
                          src={recipe.image}
                          alt={recipe.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold rounded-md">
                          {index === 0 ? '🥇 92%' : index === 1 ? '🥈 86%' : '🥉 81%'}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors">
                            {recipe.name}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{recipe.description}</p>
                        <div className="flex items-center gap-3 mt-2 text-[11px] font-semibold text-slate-500">
                          <span className="flex items-center gap-1 text-slate-700">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" />
                            {recipe.cookingTime}
                          </span>
                          <span>•</span>
                          <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md font-bold">
                            {recipe.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-0 border-slate-100">
                      <button
                        onClick={(e) => toggleSaveRecipe(e, recipe.id)}
                        className={`p-2.5 rounded-xl border transition-colors ${
                          savedRecipeIds.includes(recipe.id)
                            ? 'bg-rose-50 border-rose-200 text-rose-600'
                            : 'border-slate-200 text-slate-400 hover:text-rose-500'
                        }`}
                        title="Save Recipe"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        onClick={() => onSelectRecipe(recipe)}
                        className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1"
                      >
                        <span>View Recipe</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================== */}
      {/* POPULAR RECIPES GRID */}
      {/* ================================================== */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-extrabold uppercase tracking-wider">
                Chef Recommended
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Popular Recipes
              </h2>
            </div>
            <button
              onClick={onNavigateToExplore}
              className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>Explore All Catalog →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRecipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => toggleSaveRecipe(e, recipe.id)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-sm transition-transform active:scale-90 ${
                        savedRecipeIds.includes(recipe.id)
                          ? 'bg-rose-500 text-white'
                          : 'bg-white/80 text-slate-600 hover:text-rose-500'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-slate-900/75 backdrop-blur-xs text-white rounded-lg text-[11px] font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>4.9</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider mb-1">
                      <span>{recipe.category}</span>
                      <span className="text-slate-400 font-normal">{recipe.difficulty}</span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base group-hover:text-emerald-700 transition-colors mb-1.5">
                      {recipe.name}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-normal">
                      {recipe.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{recipe.cookingTime}</span>
                  </div>

                  <button
                    onClick={() => onSelectRecipe(recipe)}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1"
                  >
                    <span>View Recipe</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-emerald-500" />
            <span className="text-white font-bold text-sm">PantryChef</span>
            <span>— Smart Kitchen Cooking Platform</span>
          </div>
          <p>© 2026 PantryChef. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
