import React, { useState } from 'react';
import { 
  ChefHat, Sparkles, ArrowRight, Utensils, Clock, Flame, CheckCircle2, 
  BookOpen, Scale, Percent, AlertCircle, Heart, Layers, Users, ChevronRight,
  Menu, X, ShieldCheck, Leaf, Search, Star
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Recipe } from '../types';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToSignUp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateToLogin,
  onNavigateToSignUp,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedRecipeModal, setSelectedRecipeModal] = useState<Recipe | null>(null);

  // Categories requested in prompt
  const categories = [
    { name: 'All', icon: '🍽️' },
    { name: 'Indian Curries', icon: '🍲' },
    { name: 'Rice & Biryani', icon: '🍚' },
    { name: 'Breakfast', icon: '🍳' },
    { name: 'Snacks', icon: '🧆' },
    { name: 'Vegetarian', icon: '🥗' },
    { name: 'Non-Vegetarian', icon: '🍗' },
    { name: 'Desserts', icon: '🍰' },
  ];

  // Required Featured Recipes
  const featuredRecipes: Recipe[] = [
    {
      id: '1',
      name: 'Potato Tomato Curry',
      category: 'Indian Curries',
      cookingTime: '25 mins',
      difficulty: 'Easy',
      description: 'A comforting and tangy North Indian curry made with tender potatoes and fresh tomatoes simmered in aromatic spices.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Potato 200g', 'Tomato 150g', 'Onion 100g', 'Cumin & Turmeric'],
      matchPercentage: 98,
    },
    {
      id: '2',
      name: 'Aloo Fry',
      category: 'Snacks',
      cookingTime: '15 mins',
      difficulty: 'Easy',
      description: 'Golden, crispy roasted potato cubes seasoned with cumin, turmeric, garlic, and red chili powder. A quick pan-fried favorite.',
      image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Potato 300g', 'Oil 2 tbsp', 'Chili powder 1 tsp', 'Mustard seeds'],
      matchPercentage: 95,
    },
    {
      id: '3',
      name: 'Paneer Masala',
      category: 'Vegetarian',
      cookingTime: '30 mins',
      difficulty: 'Medium',
      description: 'Soft cottage cheese cubes cooked in a rich, velvety tomato and cashew gravy infused with warm garam masala.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Paneer 200g', 'Tomato 200g', 'Butter & Cream', 'Garam Masala'],
      matchPercentage: 92,
    },
    {
      id: '4',
      name: 'Vegetable Fried Rice',
      category: 'Rice & Biryani',
      cookingTime: '20 mins',
      difficulty: 'Easy',
      description: 'Fragrant wok-tossed long-grain rice with crisp carrots, green peas, and scallions seasoned with soy sauce and garlic.',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600',
      ingredients: ['Cooked Rice 300g', 'Mixed Veggies 150g', 'Soy Sauce', 'Spring Onion'],
      matchPercentage: 96,
    },
  ];

  const filteredRecipes = activeCategory === 'All'
    ? featuredRecipes
    : featuredRecipes.filter(r => r.category === activeCategory || (activeCategory === 'Vegetarian' && r.category !== 'Non-Vegetarian'));

  const featuresList = [
    { title: 'Ingredient-based recipe recommendations', desc: 'Find dishes using what is already sitting in your fridge and pantry.', icon: Utensils },
    { title: 'Quantity-aware recipe matching', desc: 'Specify exact weights like 200g potatoes or 150g tomatoes for accurate recipes.', icon: Scale },
    { title: 'Recipe match percentage', desc: 'Instantly see how well your pantry matches each recipe with high accuracy scores.', icon: Percent },
    { title: 'Missing ingredient identification', desc: 'Get clear lists of missing items so you know if substitutions are needed.', icon: AlertCircle },
    { title: 'Multiple recipe options', desc: 'Discover versatile breakfast, lunch, snack, and dinner ideas for the same ingredients.', icon: Layers },
    { title: 'Adjustable servings', desc: 'Scale recipe proportions automatically whether cooking for one or feeding a family.', icon: Users },
    { title: 'Step-by-step cooking instructions', desc: 'Clear, beginner-friendly instructions with timers and technique guides.', icon: BookOpen },
    { title: 'Save favorite recipes', desc: 'Bookmark your go-to meals and build your personal digital cookbook.', icon: Heart },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <BrandLogo size="md" showSubtitle={false} />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('recipes')}
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
            >
              Explore Recipes
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors"
            >
              About
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onNavigateToLogin}
              className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-emerald-600 hover:bg-emerald-50/60 rounded-xl transition-all"
            >
              Login
            </button>
            <button
              onClick={onNavigateToSignUp}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-bold rounded-xl shadow-md shadow-emerald-600/20 transition-all"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
            <button
              onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="block w-full text-left py-2 px-3 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-100"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('recipes')}
              className="block w-full text-left py-2 px-3 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-100"
            >
              Explore Recipes
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="block w-full text-left py-2 px-3 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-100"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 px-3 text-sm font-semibold text-slate-800 rounded-lg hover:bg-slate-100"
            >
              About
            </button>
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigateToLogin(); }}
                className="w-full py-2.5 text-center text-sm font-bold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50"
              >
                Login
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigateToSignUp(); }}
                className="w-full py-2.5 text-center text-sm font-bold bg-emerald-600 text-white rounded-xl shadow-sm"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-slate-50 to-slate-50 py-16 lg:py-24">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>Zero Waste • Smart Culinary Matching</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Cook Something Delicious With <span className="text-emerald-600 underline decoration-amber-400 decoration-wavy decoration-2">What You Already Have</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Tell PantryChef what&apos;s in your kitchen and discover recipes you can make with your available ingredients.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={onNavigateToLogin}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 active:scale-[0.99] text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Try PantryChef</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => scrollToSection('recipes')}
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-slate-800 font-bold text-base rounded-2xl border border-slate-200/90 shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore Recipes</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-200/60 flex items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>No Grocery Trips Needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Exact Weight Matching</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Card Graphic */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-3">
                  <img
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
                    alt="Pantry ingredients and dish preparation"
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent rounded-2xl flex flex-col justify-end p-6 text-white">
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      Pantry Recipe Generator
                    </span>
                    <h3 className="text-xl font-bold">Tuscan Tomato Garlic Pasta</h3>
                    <p className="text-xs text-slate-200 mt-1">Matched 4 items: Pasta, Tomato, Garlic, Olive Oil</p>
                  </div>
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3 backdrop-blur-md">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center font-bold text-lg">
                    98%
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Pantry Match</p>
                    <p className="text-[11px] text-slate-500">Only 1 minor staple missing</p>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -top-6 -right-4 bg-amber-500 text-white rounded-2xl p-3.5 shadow-lg flex items-center gap-2 text-xs font-bold">
                  <Clock className="w-4 h-4" />
                  <span>Ready in 20 Mins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Simple 4-Step Process</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">How PantryChef Works</h3>
            <p className="text-slate-600 text-base mt-3">From pantry inventory to a hot home-cooked meal in minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/70 hover:shadow-lg transition-all relative group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                1
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Select Your Ingredients</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Choose ingredients available in your kitchen from our intuitive catalog or search.
              </p>
              <div className="pt-3 border-t border-slate-200/60 flex flex-wrap gap-1.5 text-xs">
                <span className="px-2 py-1 bg-white rounded-md border border-slate-200 font-medium">🥔 Potato</span>
                <span className="px-2 py-1 bg-white rounded-md border border-slate-200 font-medium">🍅 Tomato</span>
                <span className="px-2 py-1 bg-white rounded-md border border-slate-200 font-medium">🧅 Onion</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/70 hover:shadow-lg transition-all relative group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                2
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Enter Quantities</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Enter amounts such as Potato 200 g, Tomato 150 g, Onion 100 g for accurate scaling.
              </p>
              <div className="pt-3 border-t border-slate-200/60 text-xs font-mono text-emerald-700 space-y-1">
                <p>• Potato: <span className="font-bold">200 g</span></p>
                <p>• Tomato: <span className="font-bold">150 g</span></p>
                <p>• Onion: <span className="font-bold">100 g</span></p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/70 hover:shadow-lg transition-all relative group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                3
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Get Recipe Matches</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                PantryChef compares your available ingredients with recipes and recommends the best matches.
              </p>
              <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700">Potato Curry</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">98% Match</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/70 hover:shadow-lg transition-all relative group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center mb-5 shadow-md shadow-emerald-600/20">
                4
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Start Cooking</h4>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                View ingredients, missing ingredients, cooking time, servings, and step-by-step cooking instructions.
              </p>
              <div className="pt-3 border-t border-slate-200/60 flex items-center gap-2 text-xs text-slate-500 font-semibold">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>Step-by-Step Cooking Guide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Smart Capabilities</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Designed for Effortless Cooking
            </h3>
            <p className="text-slate-600 text-base mt-3">
              Everything you need to turn random kitchen ingredients into appetizing meals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuresList.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base mb-2">{feat.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT CAN I COOK TODAY? SECTION */}
      <section id="recipes" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Explore Culinary Variety</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                What Can I Cook Today?
              </h2>
            </div>
            <p className="text-slate-500 text-sm max-w-md">
              Filter recipes by category or ingredient preference to find your next favorite meal.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === cat.name
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* FEATURED RECIPES GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {recipe.matchPercentage && (
                      <span className="absolute top-3 right-3 bg-emerald-600 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-md">
                        {recipe.matchPercentage}% Match
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 bg-slate-900/70 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {recipe.cookingTime}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                      <span className="text-emerald-700 font-semibold">{recipe.category}</span>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">
                        {recipe.difficulty}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-lg mb-2">{recipe.name}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {recipe.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedRecipeModal(recipe)}
                    className="w-full py-2.5 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-800 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1"
                  >
                    <span>View Recipe</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PANTRYCHEF SECTION */}
      <section id="about" className="py-20 bg-emerald-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-800/60 text-emerald-300 rounded-3xl flex items-center justify-center mx-auto border border-emerald-700/50">
            <ChefHat className="w-8 h-8" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About PantryChef
          </h2>

          <p className="text-lg sm:text-xl text-emerald-100/90 font-light leading-relaxed max-w-3xl mx-auto">
            &quot;PantryChef helps reduce the difficulty of deciding what to cook by turning the ingredients already available in your kitchen into practical recipe suggestions.&quot;
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 max-w-3xl mx-auto text-left">
            <div className="bg-emerald-900/50 p-5 rounded-2xl border border-emerald-800/60">
              <Leaf className="w-6 h-6 text-emerald-400 mb-2" />
              <h4 className="font-bold text-white text-sm">Reduce Food Waste</h4>
              <p className="text-xs text-emerald-200/80 mt-1">Use vegetables and ingredients before they spoil.</p>
            </div>
            <div className="bg-emerald-900/50 p-5 rounded-2xl border border-emerald-800/60">
              <Clock className="w-6 h-6 text-amber-400 mb-2" />
              <h4 className="font-bold text-white text-sm">Save Cooking Time</h4>
              <p className="text-xs text-emerald-200/80 mt-1">No more scrolling through endless recipe blogs.</p>
            </div>
            <div className="bg-emerald-900/50 p-5 rounded-2xl border border-emerald-800/60">
              <Sparkles className="w-6 h-6 text-teal-300 mb-2" />
              <h4 className="font-bold text-white text-sm">Smart Quantities</h4>
              <p className="text-xs text-emerald-200/80 mt-1">Calculates exact weights and missing items.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 bg-slate-900 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Find Your Next Meal?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto">
            Log in or sign up to enter your kitchen inventory and start cooking instantly.
          </p>

          <div className="pt-2">
            <button
              onClick={onNavigateToLogin}
              className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 active:scale-95 text-white font-extrabold text-lg rounded-2xl shadow-2xl shadow-emerald-500/25 transition-all inline-flex items-center gap-2"
            >
              <span>Try PantryChef</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2 text-white font-bold text-xl">
                <ChefHat className="w-6 h-6 text-emerald-500" />
                <span>Pantry<span className="text-emerald-500">Chef</span></span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Transforming everyday kitchen ingredients into customized, step-by-step gourmet recipes with zero hassle.
              </p>
            </div>

            {/* Quick Navigation */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-emerald-400 transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-emerald-400 transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('recipes')} className="hover:text-emerald-400 transition-colors">Explore Recipes</button></li>
                <li><button onClick={onNavigateToLogin} className="hover:text-emerald-400 transition-colors">Login</button></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">Legal & Contact</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
                <li><a href="#privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-emerald-400 transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© {new Date().getFullYear()} PantryChef. All rights reserved. Cook smart, waste less.</p>
            <p>Designed for food lovers & home chefs.</p>
          </div>
        </div>
      </footer>

      {/* Recipe Preview Modal */}
      {selectedRecipeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 border border-slate-100 overflow-hidden space-y-4">
            <button
              onClick={() => setSelectedRecipeModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedRecipeModal.image}
              alt={selectedRecipeModal.name}
              className="w-full h-48 object-cover rounded-2xl"
            />

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  {selectedRecipeModal.category}
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                  ⏱️ {selectedRecipeModal.cookingTime}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">{selectedRecipeModal.name}</h3>
              <p className="text-xs text-slate-600 mt-2">{selectedRecipeModal.description}</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-xs font-bold text-slate-700 mb-2">Key Ingredients Required:</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedRecipeModal.ingredients.map((ing, i) => (
                  <span key={i} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedRecipeModal(null)}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedRecipeModal(null);
                  onNavigateToLogin();
                }}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5"
              >
                <span>Log In to Cook This</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
