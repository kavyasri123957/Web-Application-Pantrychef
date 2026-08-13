import React, { useState } from 'react';
import { LoginForm } from './components/LoginForm';
import { CulinaryShowcase } from './components/CulinaryShowcase';
import { DashboardPreview } from './components/DashboardPreview';
import { IngredientSelection } from './components/IngredientSelection';
import { QuantitySelection } from './components/QuantitySelection';
import { RecipeRecommendations } from './components/RecipeRecommendations';
import { RecipeExploration } from './components/RecipeExploration';
import { MyRecipes } from './components/MyRecipes';
import { RecipeDetailsModal } from './components/RecipeDetailsModal';
import { SignUpPreviewModal } from './components/SignUpPreviewModal';
import { LandingPage } from './components/LandingPage';
import { UserProfile, Recipe } from './types';
import { getActiveSession, clearActiveSession } from './lib/authStore';
import { ArrowLeft } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login'>('landing');
  const [authenticatedView, setAuthenticatedView] = useState<'dashboard' | 'ingredients' | 'quantity' | 'recommendations' | 'explore' | 'my-recipes'>('dashboard');
  const [selectedIngredients, setSelectedIngredients] = useState<any[]>([]);
  const [ingredientQuantities, setIngredientQuantities] = useState<Record<string, string>>({});
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => getActiveSession());
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [registeredNotice, setRegisteredNotice] = useState<string | null>(null);
  const [prefilledEmail, setPrefilledEmail] = useState<string>('');

  const handleLogout = () => {
    clearActiveSession();
    setCurrentUser(null);
    setSelectedIngredients([]);
    setIngredientQuantities({});
    setSelectedRecipe(null);
    setAuthenticatedView('dashboard');
    setCurrentView('landing');
  };

  // If user is logged in, show authenticated PantryChef experience
  if (currentUser) {
    return (
      <>
        {authenticatedView === 'dashboard' && (
          <DashboardPreview
            user={currentUser}
            onLogout={handleLogout}
            onNavigateToIngredients={() => setAuthenticatedView('ingredients')}
            onNavigateToExplore={() => setAuthenticatedView('explore')}
            onNavigateToMyRecipes={() => setAuthenticatedView('my-recipes')}
            onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
          />
        )}

        {authenticatedView === 'ingredients' && (
          <IngredientSelection
            user={currentUser}
            initialSelectedIngredients={selectedIngredients}
            onContinueToQuantity={(items) => {
              setSelectedIngredients(items);
              setAuthenticatedView('quantity');
            }}
            onNavigateHome={() => setAuthenticatedView('dashboard')}
            onLogout={handleLogout}
          />
        )}

        {authenticatedView === 'quantity' && (
          <QuantitySelection
            user={currentUser}
            selectedIngredients={selectedIngredients}
            onBackToIngredients={() => setAuthenticatedView('ingredients')}
            onNavigateHome={() => setAuthenticatedView('dashboard')}
            onLogout={handleLogout}
            onMatchRecipes={(items, quantities) => {
              setSelectedIngredients(items);
              setIngredientQuantities(quantities);
              setAuthenticatedView('recommendations');
            }}
          />
        )}

        {authenticatedView === 'recommendations' && (
          <RecipeRecommendations
            user={currentUser}
            selectedIngredients={selectedIngredients}
            quantities={ingredientQuantities}
            onBackToQuantities={() => setAuthenticatedView('quantity')}
            onModifyIngredients={() => setAuthenticatedView('ingredients')}
            onNavigateHome={() => setAuthenticatedView('dashboard')}
            onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            onLogout={handleLogout}
          />
        )}

        {authenticatedView === 'explore' && (
          <RecipeExploration
            user={currentUser}
            onNavigateHome={() => setAuthenticatedView('dashboard')}
            onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            onLogout={handleLogout}
          />
        )}

        {authenticatedView === 'my-recipes' && (
          <MyRecipes
            user={currentUser}
            onNavigateHome={() => setAuthenticatedView('dashboard')}
            onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            onLogout={handleLogout}
          />
        )}

        {/* Recipe Detail Modal */}
        <RecipeDetailsModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      </>
    );
  }

  // Show Public Landing Page by default
  if (currentView === 'landing') {
    return (
      <>
        <LandingPage
          onNavigateToLogin={() => {
            setRegisteredNotice(null);
            setCurrentView('login');
          }}
          onNavigateToSignUp={() => {
            setRegisteredNotice(null);
            setCurrentView('login');
            setIsSignUpOpen(true);
          }}
        />
        {/* Modal for Sign Up workflow */}
        <SignUpPreviewModal
          isOpen={isSignUpOpen}
          onClose={() => setIsSignUpOpen(false)}
          onSelectLogin={() => {
            setIsSignUpOpen(false);
            setCurrentView('login');
          }}
          onSignUpSuccess={(registeredEmail) => {
            setIsSignUpOpen(false);
            setCurrentView('login');
            setPrefilledEmail(registeredEmail);
            setRegisteredNotice('Account created successfully! Please log in to continue.');
          }}
        />
      </>
    );
  }

  // Show existing Login page screen
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 lg:p-8 relative">
      {/* Back to Landing Page top button */}
      <div className="w-full max-w-6xl mb-3 px-4 flex items-center justify-between">
        <button
          onClick={() => setCurrentView('landing')}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-emerald-700 font-bold text-xs rounded-xl shadow-sm border border-slate-200 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to PantryChef Home</span>
        </button>
      </div>

      {/* Existing Login Page Container Card */}
      <div className="w-full max-w-6xl min-h-screen sm:min-h-[720px] bg-white sm:rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Culinary Showcase (Visible on large screens) */}
        <div className="hidden lg:block lg:col-span-6 xl:col-span-7">
          <CulinaryShowcase />
        </div>

        {/* Right Side: Login Form (Responsive on mobile & desktop) */}
        <div className="col-span-1 lg:col-span-6 xl:col-span-5 bg-white flex flex-col justify-center">
          <LoginForm
            registeredNotice={registeredNotice}
            prefilledEmail={prefilledEmail}
            onSuccessLogin={(user) => setCurrentUser(user)}
            onSignUpClick={() => setIsSignUpOpen(true)}
          />
        </div>
      </div>

      {/* Modal for Sign Up workflow */}
      <SignUpPreviewModal
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onSelectLogin={() => setIsSignUpOpen(false)}
        onSignUpSuccess={(registeredEmail) => {
          setIsSignUpOpen(false);
          setCurrentView('login');
          setPrefilledEmail(registeredEmail);
          setRegisteredNotice('Account created successfully! Please log in to continue.');
        }}
      />
    </div>
  );
}


