import React, { useState } from 'react';
import { Store, Star, MapPin, Search, ArrowRight, ShieldCheck, Clock, Package } from 'lucide-react';
import { featuredVendors } from '../data/mockData';

export default function StoresPage({ onVisitStore, products = [] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const storesWithStats = featuredVendors.map((vendor) => {
    const vendorProds = products.filter(
      (p) => p.vendor?.name === vendor.name || p.storeId === vendor.id
    );
    return {
      ...vendor,
      productCount: vendorProds.length > 0 ? vendorProds.length : vendor.itemsCount || 12
    };
  });

  const filteredStores = storesWithStats.filter((store) => {
    const q = searchTerm.toLowerCase();
    return (
      store.name.toLowerCase().includes(q) ||
      store.category.toLowerCase().includes(q) ||
      store.location.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
          <Store className="w-3.5 h-3.5 text-purple-600" />
          <span>Ateliers & Boutiques Partenaires</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Nos Vendeurs et Ateliers Artisans
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Découvrez les créateurs tunisiens, leurs spécialités régionales et achetez directement auprès de leurs boutiques officielles.
        </p>

        {/* Search Input */}
        <div className="max-w-md mx-auto mt-6 relative">
          <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher un atelier par nom, ville ou métier..."
            className="w-full pl-10 pr-4 py-2.5 text-xs bg-white rounded-2xl border border-purple-200/80 shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none"
          />
        </div>
      </div>

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStores.map((store) => (
          <div
            key={store.id}
            className="bg-white rounded-3xl border border-purple-100 shadow-lavender-card hover:shadow-lavender-card-hover overflow-hidden transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
          >
            {/* Banner */}
            <div className="relative h-36 overflow-hidden bg-purple-900">
              <img
                src={store.banner}
                alt={store.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-purple-900 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                {store.badge}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 pt-0 flex-1 flex flex-col justify-between relative">
              {/* Floating Logo / Avatar */}
              <div className="flex items-end justify-between -mt-10 mb-4">
                <img
                  src={store.avatar}
                  alt={store.name}
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl object-cover border-4 border-white shadow-md ring-2 ring-purple-100"
                />
                <div className="flex items-center gap-1.5 bg-purple-50 text-purple-800 px-3 py-1 rounded-xl text-xs font-bold border border-purple-100">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{store.rating}</span>
                  <span className="text-slate-400 font-normal">({store.reviewsCount})</span>
                </div>
              </div>

              {/* Information */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-purple-700 transition-colors">
                    {store.name}
                  </h3>
                  <p className="text-xs font-semibold text-purple-600">
                    {store.category}
                  </p>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {store.bio || store.description}
                </p>

                <div className="pt-2 border-t border-purple-50 space-y-1 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-purple-500" />
                    <span>{store.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-3.5 h-3.5 text-purple-500" />
                    <span>{store.productCount} créations disponibles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-purple-500" />
                    <span>Délai de réponse moyen : {store.responseTime || '< 2h'}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-4 border-t border-purple-50">
                <button
                  onClick={() => onVisitStore(store)}
                  className="w-full py-2.5 rounded-xl bg-purple-100 hover:bg-purple-700 text-purple-800 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Store className="w-4 h-4" />
                  <span>Visiter la Boutique</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
