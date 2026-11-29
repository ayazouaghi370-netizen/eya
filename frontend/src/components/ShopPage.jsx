import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ArrowUpDown, 
  X, 
  AlertCircle, 
  Filter, 
  DollarSign, 
  Store, 
  Tag, 
  Sparkles,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import ProductCard from './ProductCard';

export function matchesCategory(productCategory, filterCategory) {
  if (!filterCategory || filterCategory === 'all') return true;
  const p = (productCategory || '').toLowerCase();
  const f = filterCategory.toLowerCase();

  if (p === f) return true;
  if ((f === 'fashion' || f === 'mode' || f === 'tissage') && (p === 'fashion' || p === 'tissage')) return true;
  if ((f === 'beauty' || f === 'beaute' || f === 'distillerie') && (p === 'beauty' || p === 'distillerie')) return true;
  if ((f === 'accessories' || f === 'bijoux') && (p === 'bijoux' || p === 'accessories')) return true;
  if ((f === 'decoration' || f === 'home') && (p === 'decoration' || p === 'deco')) return true;
  if ((f === 'sports' || f === 'sport') && (p === 'sports' || p === 'sport')) return true;
  if ((f === 'electronics' || f === 'tech') && (p === 'electronics' || p === 'tech')) return true;
  if (f === 'ceramique' && p === 'ceramique') return true;
  if (f === 'terroir' && p === 'terroir') return true;
  return false;
}

export default function ShopPage({
  products = [],
  categories = [],
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
  onQuickView,
  initialCategory = 'all'
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedVendor, setSelectedVendor] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Extract unique vendor names
  const vendorNames = useMemo(() => {
    const names = new Set();
    products.forEach((p) => {
      const v = p.vendor?.name || p.storeName;
      if (v) names.add(v);
    });
    return Array.from(names);
  }, [products]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategoryCheck = matchesCategory(product.category, selectedCategory);

        const vName = product.vendor?.name || product.storeName || '';
        const matchesVendor = !selectedVendor || vName === selectedVendor;

        const price = Number(product.price || 0);
        const matchesPrice = price >= priceRange.min && price <= priceRange.max;

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          product.title.toLowerCase().includes(q) ||
          product.description?.toLowerCase().includes(q) ||
          vName.toLowerCase().includes(q);

        return matchesCategoryCheck && matchesVendor && matchesPrice && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'newest') return (b.id > a.id ? 1 : -1);
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, selectedCategory, selectedVendor, priceRange, searchQuery, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedVendor('');
    setSearchQuery('');
    setPriceRange({ min: 0, max: 200 });
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 gap-4 border-b border-purple-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>Catalogue Officiel</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            La Boutique Complète LocalHub
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Découvrez l'ensemble de notre catalogue d'artisanat avec filtrage avancé par métier, artisan et budget en DT.
          </p>
        </div>

        {/* Sort select */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white border border-purple-200/80 rounded-2xl px-3.5 py-2 shadow-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-purple-600" />
            <span className="hidden sm:inline text-slate-400">Trier par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold text-purple-950 focus:outline-none cursor-pointer"
            >
              <option value="featured">Sélection Artisanale</option>
              <option value="price-low">Prix : Moins cher (DT)</option>
              <option value="price-high">Prix : Plus cher (DT)</option>
              <option value="rating">Meilleures Notes ★</option>
              <option value="newest">Nouveautés Récentes</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        
        {/* Left: Filter Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-purple-50">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-purple-600" />
                <span>Filtres de Recherche</span>
              </h3>
              <button
                onClick={resetFilters}
                className="text-[11px] text-purple-700 hover:text-purple-900 underline font-bold cursor-pointer"
              >
                Réinitialiser
              </button>
            </div>

            {/* Keyword Search */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Mot-clé</label>
              <div className="relative">
                <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Poterie, bague, zhar..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-300"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Catégorie</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white cursor-pointer font-medium"
              >
                <option value="all">Toutes les catégories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Seller / Store Filter */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Atelier / Vendeur</label>
              <select
                value={selectedVendor}
                onChange={(e) => setSelectedVendor(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white cursor-pointer font-medium"
              >
                <option value="">Tous les ateliers</option>
                {vendorNames.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700">Budget Maximum</label>
                <span className="text-xs font-black text-purple-900 bg-purple-100 px-2 py-0.5 rounded-md">
                  {priceRange.max} DT
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-full accent-purple-700 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0 DT</span>
                <span>250 DT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Products Catalog Grid */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Affichage de {visibleProducts.length} sur {filteredProducts.length} créations trouvées
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center border border-purple-100 space-y-3">
              <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-500 mx-auto flex items-center justify-center">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Aucun produit ne correspond à vos filtres</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Essayez d'élargir votre plage de prix ou sélectionnez une autre catégorie d'artisanat.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs"
              >
                Réinitialiser
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleProducts.map((p) => (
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

              {/* Load More Pagination */}
              {visibleCount < filteredProducts.length && (
                <div className="pt-8 text-center">
                  <button
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-8 py-3.5 rounded-2xl bg-white hover:bg-purple-50 text-purple-900 border border-purple-200 font-bold text-xs shadow-sm hover:shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Charger plus de créations</span>
                    <ChevronDown className="w-4 h-4 text-purple-600" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
}
