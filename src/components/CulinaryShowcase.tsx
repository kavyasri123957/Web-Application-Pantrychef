import React from 'react';
import { Utensils, Sparkles, ShieldCheck, Heart, Leaf, Clock, Award } from 'lucide-react';
import { motion } from 'motion/react';

export const CulinaryShowcase: React.FC = () => {
  const pantryItems = [
    { name: 'Fresh Tomatoes', icon: '🍅', color: 'bg-red-50 text-red-700 border-red-200' },
    { name: 'Garlic Cloves', icon: '🧄', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { name: 'Olive Oil', icon: '🫒', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    { name: 'Penne Pasta', icon: '🍝', color: 'bg-yellow-50 text-yellow-800 border-yellow-200' },
    { name: 'Fresh Basil', icon: '🌿', color: 'bg-teal-50 text-teal-800 border-teal-200' },
  ];

  return (
    <div className="relative h-full w-full bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-between overflow-hidden">
      {/* Decorative background glow elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      {/* Header Tagline */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Smart Culinary Assistant
        </div>
        <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4">
          Turn available ingredients into <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">gourmet meals.</span>
        </h1>
        <p className="text-slate-300 text-base lg:text-lg max-w-lg font-light leading-relaxed">
          No shopping trips required. Tell PantryChef what you have in your kitchen, and unlock thousands of customized recipes instantly.
        </p>
      </div>

      {/* Interactive Visual Cards Stack */}
      <div className="relative z-10 my-8 space-y-4 max-w-md">
        {/* Mock Pantry Selection Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-2xl p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Utensils className="w-4 h-4 text-emerald-400" />
              In Your Pantry Today
            </div>
            <span className="text-xs font-medium text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/50">
              5 Items Selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {pantryItems.map((item, idx) => (
              <span
                key={idx}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${item.color} shadow-sm`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Mock Recipe Recommendation Match Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="bg-gradient-to-r from-emerald-900/90 to-teal-900/90 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-5 shadow-xl relative overflow-hidden group hover:border-emerald-400/50 transition-all"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Award className="w-4 h-4" />
                98% Match Recipe
              </div>
              <h3 className="font-bold text-white text-base group-hover:text-emerald-200 transition-colors">
                Tuscan Tomato Garlic Pasta
              </h3>
              <div className="flex items-center gap-4 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> 15 mins
                </span>
                <span className="flex items-center gap-1 text-emerald-300">
                  <Leaf className="w-3.5 h-3.5" /> 100% Pantry Match
                </span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-lg border border-amber-400/30">
              🍝
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Benefits */}
      <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Save up to $200/mo on groceries</span>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400/20" />
          <span>Zero Food Waste</span>
        </div>
      </div>
    </div>
  );
};
