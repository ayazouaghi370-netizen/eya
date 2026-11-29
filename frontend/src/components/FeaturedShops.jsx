import React from 'react';
import { featuredVendors } from '../data/mockData';
import { Star, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

export default function FeaturedShops({ onSelectVendorFilter, onVisitShop }) {
  return (
    <section id="featured-shops" className="py-16 bg-gradient-to-b from-purple-50/50 via-white to-purple-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
              <span>Ateliers & Maîtres Artisans de Tunisie</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Nos Boutiques Artisanales Recommandées
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              Découvrez les créateurs de nos régions tunisiennes. Chaque atelier perpétue un héritage authentique et des techniques artisanales transmises de génération en génération.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-purple-600 bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-xl">
              4 Ateliers Tunisiens à l'Honneur
            </span>
          </div>
        </div>

        {/* Vendors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredVendors.map((vendor) => (
            <div 
              key={vendor.id}
              className="bg-white rounded-3xl border border-purple-100 shadow-lavender-card hover:shadow-lavender-card-hover transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1.5"
            >
              {/* Banner */}
              <div className="relative h-28 overflow-hidden bg-purple-200">
                <img 
                  src={vendor.banner} 
                  alt={vendor.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-md text-purple-900 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                  {vendor.badge}
                </span>
              </div>

              {/* Vendor Body */}
              <div className="p-5 pt-0 flex-1 flex flex-col justify-between relative">
                
                {/* Floating Avatar */}
                <div className="flex items-end justify-between -mt-8 mb-3">
                  <div className="relative">
                    <img 
                      src={vendor.avatar} 
                      alt={vendor.name} 
                      className="w-16 h-16 rounded-2xl object-cover border-3 border-white shadow-md ring-2 ring-purple-100"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white flex items-center justify-center" title="En ligne" />
                  </div>
                  <div className="flex items-center gap-1 bg-purple-50 text-purple-800 px-2 py-1 rounded-xl text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{vendor.rating}</span>
                    <span className="text-[10px] text-slate-400 font-normal">({vendor.reviewsCount})</span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-purple-700 transition-colors">
                      {vendor.name}
                    </h3>
                    <p className="text-xs text-purple-600 font-medium">
                      {vendor.category}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {vendor.bio}
                  </p>

                  <div className="pt-2 text-[11px] text-slate-500 space-y-1">
                    <div className="flex items-center gap-1 text-slate-500">
                      <MapPin className="w-3 h-3 text-purple-500 shrink-0" />
                      <span className="truncate">{vendor.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Clock className="w-3 h-3 text-purple-500 shrink-0" />
                      <span>Réponse {vendor.responseTime}</span>
                    </div>
                  </div>
                </div>

                {/* Mini Item Previews */}
                <div className="pt-4 mt-3 border-t border-purple-50">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Créations de l'Atelier
                  </p>
                  <div 
                    onClick={() => onVisitShop ? onVisitShop(vendor) : onSelectVendorFilter(vendor.name)}
                    className="grid grid-cols-3 gap-1.5 mb-3 cursor-pointer"
                    title="Cliquer pour voir les créations de cet atelier"
                  >
                    {vendor.featuredItems.map((itemImg, idx) => (
                      <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-purple-50">
                        <img 
                          src={itemImg} 
                          alt="Création artisanale" 
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onVisitShop ? onVisitShop(vendor) : onSelectVendorFilter(vendor.name)}
                    className="w-full py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-700 text-purple-700 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
                  >
                    <span>Visiter l'Atelier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
