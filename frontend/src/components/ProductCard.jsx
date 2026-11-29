import React, { useState } from 'react';
import { Star, ShoppingBag, Heart, Eye, Check, MapPin } from 'lucide-react';

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onToggleWishlist, 
  isWishlisted, 
  onQuickView 
}) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    setIsAdded(true);
    onAddToCart(product);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-3xl border border-purple-100/90 shadow-lavender-card hover:shadow-lavender-card-hover transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Product Image & Badges */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-square overflow-hidden bg-purple-50 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discount && (
            <span className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md">
              {product.discount}
            </span>
          )}
          {product.isArtisanChoice && (
            <span className="bg-white/95 backdrop-blur-md text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-200 shadow-sm">
              Sélection Artisan
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 z-10 shadow-md ${
            isWishlisted
              ? 'bg-pink-500 text-white scale-110'
              : 'bg-white/90 backdrop-blur-md text-slate-500 hover:text-pink-600 hover:bg-white hover:scale-105'
          }`}
          title={isWishlisted ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Hover overlay button */}
        <div className="absolute inset-0 bg-purple-950/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-purple-900 text-xs font-bold shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105"
          >
            <Eye className="w-3.5 h-3.5 text-purple-600" />
            <span>Aperçu Rapide</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Vendor info badge */}
          <div className="flex items-center gap-2 text-xs text-purple-700 font-semibold mb-1">
            <img 
              src={product.vendor?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
              alt={product.vendor?.name || product.storeName || 'Atelier'} 
              className="w-4 h-4 rounded-full object-cover ring-1 ring-purple-200"
            />
            <span className="hover:underline cursor-pointer truncate max-w-[170px]">
              {product.vendor?.name || product.storeName || 'Atelier Artisanal'}
            </span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="font-bold text-slate-900 text-sm hover:text-purple-700 cursor-pointer line-clamp-2 transition-colors leading-snug"
          >
            {product.title}
          </h3>

          {/* Location & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span className="flex items-center gap-1 text-[11px] truncate max-w-[140px]">
              <MapPin className="w-3 h-3 text-purple-400 shrink-0" />
              <span>{product.vendor?.location || 'Tunisie'}</span>
            </span>

            <span className="flex items-center gap-1 font-bold text-slate-700">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{product.rating || '5.0'}</span>
              <span className="text-slate-400 font-normal">({product.reviewsCount || 0})</span>
            </span>
          </div>
        </div>

        {/* Price in Tunisian Dinar (DT) & Add to Cart */}
        <div className="pt-2 border-t border-purple-50 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-purple-950">
                {Number(product.price || 0).toFixed(2)} <span className="text-xs font-black text-purple-700">DT</span>
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {Number(product.originalPrice).toFixed(2)} DT
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-bold block">
              En stock en Tunisie
            </span>
          </div>

          <button
            onClick={handleAdd}
            disabled={isAdded}
            className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all duration-200 shadow-sm ${
              isAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-purple-100 hover:bg-purple-700 text-purple-800 hover:text-white hover:shadow-md'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Ajouter</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
