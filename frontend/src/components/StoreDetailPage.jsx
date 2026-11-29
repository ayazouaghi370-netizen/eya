import React, { useState, useMemo } from 'react';
import { 
  Store, 
  Star, 
  MapPin, 
  Clock, 
  Search, 
  ArrowLeft, 
  ShieldCheck, 
  Phone, 
  Mail, 
  Calendar,
  Package
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function StoreDetailPage({
  store,
  products = [],
  onBack,
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
  onQuickView
}) {
  const [storeSearch, setStoreSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  // Filter products belonging to this seller/store
  const storeProducts = useMemo(() => {
    return products.filter((p) => {
      const matchStore =
        p.vendor?.name === store?.name ||
        p.storeName === store?.name ||
        p.storeId === store?.id;

      if (!matchStore) return false;

      const q = storeSearch.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q);

      const matchCategory = selectedCat === 'all' || p.category === selectedCat;

      return matchSearch && matchCategory;
    });
  }, [products, store, storeSearch, selectedCat]);

  if (!store) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <p className="text-slate-600 mb-4">Boutique introuvable.</p>
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs"
        >
          Retour aux boutiques
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfaff] pb-16">
      {/* Top Back bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-xl border border-purple-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Toutes les Boutiques</span>
        </button>
      </div>

      {/* Hero Banner with Logo & Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-purple-100 bg-purple-950">
          <div className="h-48 sm:h-64 relative">
            <img
              src={store.banner || 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80'}
              alt={store.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-purple-900 text-xs font-black px-3 py-1 rounded-full shadow-md">
              {store.badge || 'Atelier Certifié'}
            </span>
          </div>

          <div className="p-6 sm:p-8 bg-white flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-12 relative z-10 mx-4 sm:mx-6 mb-6 rounded-2xl shadow-lg border border-purple-100">
            <div className="flex items-start sm:items-end gap-4">
              <img
                src={store.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                alt={store.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white shadow-xl ring-2 ring-purple-200 shrink-0"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {store.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                    <span>Vérifié LocalHub</span>
                  </span>
                </div>
                <p className="text-xs font-semibold text-purple-600 mt-0.5">
                  {store.category}
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500 mt-2 flex-wrap">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-purple-500" />
                    <span>{store.location}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <strong className="text-slate-800">{store.rating}</strong>
                    <span>({store.reviewsCount} avis)</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Package className="w-3.5 h-3.5 text-purple-500" />
                    <span>{storeProducts.length} créations</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t md:border-t-0 pt-4 md:pt-0">
              <div className="text-left md:text-right text-xs">
                <span className="text-slate-400 block">Délai d'expédition moyen</span>
                <span className="font-bold text-slate-800 flex items-center gap-1 md:justify-end">
                  <Clock className="w-3.5 h-3.5 text-purple-600" />
                  <span>24h - 48h en Tunisie</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base">
                À propos de l'atelier
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {store.bio || store.description || "Atelier artisanal dédié à la préservation du savoir-faire traditionnel tunisien et à la production de pièces uniques faites main."}
              </p>

              <div className="pt-3 border-t border-purple-50 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-purple-600" />
                  <span>contact@{store.handle?.replace('@', '') || 'atelier'}.tn</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-purple-600" />
                  <span>+216 71 800 900</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-3.5 h-3.5 text-purple-600" />
                  <span>Membre LocalHub depuis 2024</span>
                </div>
              </div>
            </div>

            {/* In-store Search */}
            <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm">
              <h3 className="font-extrabold text-slate-900 text-sm mb-3">
                Rechercher dans cette boutique
              </h3>
              <div className="relative">
                <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={storeSearch}
                  onChange={(e) => setStoreSearch(e.target.value)}
                  placeholder="Ex: tasse, bague, plaid..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-300"
                />
              </div>
            </div>
          </div>

          {/* Products List */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-purple-100">
              <h2 className="text-xl font-black text-slate-900">
                Créations de l'Atelier ({storeProducts.length})
              </h2>
              {storeSearch && (
                <button
                  onClick={() => setStoreSearch('')}
                  className="text-xs text-purple-700 underline font-bold"
                >
                  Effacer la recherche
                </button>
              )}
            </div>

            {storeProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-purple-100">
                <p className="text-slate-500 text-xs">
                  Aucun article ne correspond à votre recherche dans cette boutique.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {storeProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlist.includes(p.id)}
                    onQuickView={onQuickView}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
