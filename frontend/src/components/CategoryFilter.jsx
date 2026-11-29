import React from 'react';
import { Sparkles, Coffee, Flower2, Gem, Shirt, Cookie, Home, Tv, Dumbbell, Package } from 'lucide-react';

const iconMap = {
  Sparkles,
  Coffee,
  Flower2,
  Gem,
  Shirt,
  Cookie,
  Home,
  Tv,
  Dumbbell,
  Package
};

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
            Métiers d'Art Tunisiens
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">Explorer par Savoir-Faire</h2>
        </div>
        <p className="text-sm text-slate-500 hidden sm:block">
          Sélection authentique des régions de Nabeul, Djerba, Tunis et Zaghouan
        </p>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar">
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] || Sparkles;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group flex items-center gap-3 px-5 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all duration-300 shadow-sm border shrink-0 ${
                isSelected
                  ? 'bg-gradient-to-r from-purple-700 to-lavender-600 text-white border-transparent shadow-purple-glow scale-[1.02]'
                  : 'bg-white hover:bg-purple-50/80 text-slate-700 border-purple-100/80 hover:border-purple-300 hover:text-purple-700'
              }`}
            >
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                isSelected ? 'bg-white/20 text-white' : 'bg-purple-100/70 text-purple-600 group-hover:bg-purple-200'
              }`}>
                <Icon className="w-4 h-4" />
              </span>
              <span>{cat.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-purple-100 group-hover:text-purple-700'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
