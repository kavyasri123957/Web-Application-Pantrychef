import React from 'react';
import { ChefHat, Sparkles } from 'lucide-react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  size = 'md', 
  showSubtitle = false 
}) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-2.5 rounded-2xl shadow-md shadow-emerald-900/10 ring-1 ring-emerald-400/30">
        <ChefHat className={iconSizes[size]} />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
        </span>
      </div>
      
      <div>
        <div className={`font-bold tracking-tight text-slate-900 flex items-center gap-1.5 ${textSizes[size]}`}>
          <span>Pantry<span className="text-emerald-600 font-extrabold">Chef</span></span>
          <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400 inline" />
        </div>
        {showSubtitle && (
          <p className="text-xs text-slate-500 font-medium tracking-wide">
            Turn leftover ingredients into delicious meals
          </p>
        )}
      </div>
    </div>
  );
};
