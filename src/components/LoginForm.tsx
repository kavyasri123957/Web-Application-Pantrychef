import React, { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, CheckCircle, Shield, AlertCircle, UserPlus } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ForgotPasswordModal } from './ForgotPasswordModal';
import { authenticateUser } from '../lib/authStore';
import { LoginFormData, FormErrors, UserProfile } from '../types';

interface LoginFormProps {
  onSuccessLogin: (user: UserProfile) => void;
  onSignUpClick: () => void;
  registeredNotice?: string | null;
  prefilledEmail?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccessLogin,
  onSignUpClick,
  registeredNotice,
  prefilledEmail,
}) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: prefilledEmail || '',
    password: '',
    rememberMe: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loginErrorType, setLoginErrorType] = useState<'USER_NOT_FOUND' | 'WRONG_PASSWORD' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  useEffect(() => {
    if (prefilledEmail) {
      setFormData((prev) => ({ ...prev, email: prefilledEmail }));
    }
  }, [prefilledEmail]);

  // Real-time input handling
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear specific field error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
    }
    setLoginErrorType(null);
  };

  // Form Validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErrorType(null);

    if (!validateForm()) return;

    setIsLoading(true);

    // Authenticate user against registered account store
    setTimeout(() => {
      setIsLoading(false);
      const result = authenticateUser({
        email: formData.email,
        password: formData.password,
      });

      if (result.success === false) {
        if (result.code === 'USER_NOT_FOUND') {
          setLoginErrorType('USER_NOT_FOUND');
          setErrors({ general: 'Account not found. Please sign up first.' });
        } else if (result.code === 'WRONG_PASSWORD') {
          setLoginErrorType('WRONG_PASSWORD');
          setErrors({ general: 'Incorrect password. Please try again.' });
        } else {
          setErrors({ general: result.message });
        }
        return;
      }

      // Login successful
      onSuccessLogin(result.user);
    }, 800);
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 md:p-10 flex flex-col justify-between h-full min-h-[580px] relative overflow-hidden">
      {/* Subtle floating background food icons */}
      <div className="absolute top-4 right-4 text-slate-200/50 text-2xl select-none pointer-events-none animate-pulse">🥕</div>
      <div className="absolute top-1/3 left-2 text-slate-200/40 text-2xl select-none pointer-events-none">🍅</div>
      <div className="absolute bottom-24 right-6 text-slate-200/40 text-2xl select-none pointer-events-none">🥔</div>
      <div className="absolute bottom-8 left-8 text-slate-200/50 text-xl select-none pointer-events-none">🧅</div>

      <div className="relative z-10">
        {/* Top Brand Header */}
        <div className="mb-8 flex items-center justify-between">
          <BrandLogo size="md" showSubtitle={false} />
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            v1.0
          </span>
        </div>

        {/* Success Registration Redirect Notification Banner */}
        {registeredNotice && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200/80 rounded-2xl text-emerald-800 text-xs font-bold flex items-start gap-3 shadow-xs">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-slate-900 text-sm">Account created successfully!</p>
              <p className="text-emerald-700 font-medium text-xs mt-0.5">Please log in to continue.</p>
            </div>
          </div>
        )}

        {/* Welcome Back Heading */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome Back! <span className="inline-block animate-bounce">👋</span>
          </h2>
          <p className="text-slate-500 text-sm mt-1.5 font-normal">
            Log in to access your saved recipes, kitchen inventory, and personalized meal planner.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {errors.general && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs flex flex-col gap-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{errors.general}</span>
              </div>
              {loginErrorType === 'USER_NOT_FOUND' && (
                <button
                  type="button"
                  onClick={onSignUpClick}
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors self-start"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Create an Account</span>
                </button>
              )}
            </div>
          )}

          {/* Email Input */}
          <div>
            <label htmlFor="email-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-5 h-5" />
              </div>
              <input
                id="email-input"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${
                  errors.email ? 'border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-200'
                } rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all text-sm font-medium`}
                required
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="password-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Password
              </label>
              <button
                type="button"
                onClick={() => setIsForgotPasswordOpen(true)}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="password-input"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full pl-11 pr-11 py-3 bg-slate-50 border ${
                  errors.password ? 'border-rose-400 focus:ring-rose-100' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-200'
                } rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all text-sm font-medium`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 focus:ring-2 cursor-pointer accent-emerald-600"
              />
              <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">
                Keep me signed in
              </span>
            </label>
          </div>

          {/* Login Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 active:scale-[0.99] text-white font-bold rounded-2xl text-sm shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Authenticating...</span>
              </div>
            ) : (
              <>
                <span>Log In to PantryChef</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Bottom Sign Up Footer Callout */}
      <div className="pt-6 mt-6 border-t border-slate-100 text-center relative z-10">
        <p className="text-xs sm:text-sm text-slate-600 font-medium">
          Don&apos;t have an account?{' '}
          <button
            type="button"
            onClick={onSignUpClick}
            className="font-bold text-emerald-600 hover:text-emerald-700 hover:underline transition-colors ml-1 focus:outline-none"
          >
            Sign Up
          </button>
        </p>
      </div>

      {/* Password Reset Modal */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
        defaultEmail={formData.email}
      />
    </div>
  );
};

// Internal mini chef icon component
function ChefHatIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 13.8a4.5 4.5 0 1 1 2.6-8.2 4.5 4.5 0 0 1 6.8 0 4.5 4.5 0 1 1 2.6 8.2" />
      <path d="M6 14h12a2 2 0 0 1 2 2v2H4v-2a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
