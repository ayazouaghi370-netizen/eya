import React from 'react';
import { 
  Sparkles, 
  Shirt, 
  Sparkle, 
  Tv, 
  Home, 
  Gem, 
  Dumbbell, 
  Coffee, 
  ArrowRight,
  Package
} from 'lucide-react';

export default function CategoriesPage({ onSelectCategory, onBackToHome }) {
  const allCategories = [
    {
      id: 'fashion',
      name: 'Fashion & Mode',
      subtitle: 'Tissages, prêt-à-porter & foutas traditionnelles',
      icon: Shirt,
      itemCount: 48,
      banner: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
      tag: 'Tendance'
    },
    {
      id: 'beauty',
      name: 'Beauty & Bien-être',
      subtitle: 'Eaux distillées de fleurs, huiles et soins naturels',
      icon: Sparkle,
      itemCount: 35,
      banner: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80',
      tag: 'Naturel'
    },
    {
      id: 'electronics',
      name: 'Electronics & Smart Living',
      subtitle: 'Accessoires tech, lampes artisanales & connectivité',
      icon: Tv,
      itemCount: 22,
      banner: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
      tag: 'Moderne'
    },
    {
      id: 'decoration',
      name: 'Home & Decoration',
      subtitle: 'Céramique de Nabeul, cuivre martelé & luminaires',
      icon: Home,
      itemCount: 64,
      banner: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
      tag: 'Best-Seller'
    },
    {
      id: 'bijoux',
      name: 'Accessories & Bijoux',
      subtitle: 'Argent 925 ciselé, perles, maroquinerie & améthyste',
      icon: Gem,
      itemCount: 53,
      banner: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      tag: 'Fait Main'
    },
    {
      id: 'sports',
      name: 'Sports & Plein Air',
      subtitle: 'Équipements de plein air, sacs en cuir & bien-être actif',
      icon: Dumbbell,
      itemCount: 19,
      banner: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
      tag: 'Vitalité'
    },
    {
      id: 'ceramique',
      name: 'Céramique & Art de la Table',
      subtitle: 'Poteries émaillées à la main, tasses & plats typiques',
      icon: Coffee,
      itemCount: 42,
      banner: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
      tag: 'Patrimoine'
    },
    {
      id: 'terroir',
      name: 'Saveurs & Terroir',
      subtitle: 'Miels purs, épices tunisiennes & délices du soleil',
      icon: Package,
      itemCount: 29,
      banner: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      tag: 'Bio'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Explorer par Univers</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Catégories & Univers Produits
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Parcourez l'ensemble des départements et trouvez la création idéale parmi nos sélections exclusives.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {allCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group bg-white rounded-3xl border border-purple-100 shadow-lavender-card hover:shadow-lavender-card-hover overflow-hidden transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1.5"
            >
              {/* Category Image Banner */}
              <div className="relative h-44 overflow-hidden bg-purple-100">
                <img
                  src={cat.banner}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-purple-900 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                  {cat.tag}
                </span>
                <div className="absolute bottom-3 left-3 text-white flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-purple-600/90 backdrop-blur-md flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-lg">
                    {cat.itemCount} articles
                  </span>
                </div>
              </div>

              {/* Category Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base group-hover:text-purple-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-purple-50 flex items-center justify-between text-xs font-bold text-purple-700 group-hover:text-purple-900">
                  <span>Voir la collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
