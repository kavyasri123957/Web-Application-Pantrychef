export type SupportedLanguage = 'en' | 'te' | 'hi' | 'ta';

export interface UserPreferences {
  foodPreference: 'Vegetarian' | 'Non-Vegetarian' | 'Both';
  cuisines: string[];
  servings: number;
  cookingExperience: 'Beginner' | 'Intermediate' | 'Advanced';
  meals: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  preferences?: UserPreferences;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export interface RecipeIngredientDetail {
  name: string;
  quantity: string | number;
  unit: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  region?: string;
  diet?: 'Vegetarian' | 'Non-Vegetarian';
  cookingTime: string;
  preparationTime?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings?: number;
  rating?: number;
  description: string;
  image: string;
  ingredients: string[];
  detailedIngredients?: RecipeIngredientDetail[];
  requiredQuantities?: Record<string, string>;
  steps?: string[] | { en?: string[]; te?: string[]; hi?: string[]; ta?: string[] };
  multilingualSteps?: Partial<Record<SupportedLanguage, string[]>>;
  matchPercentage?: number;
}
