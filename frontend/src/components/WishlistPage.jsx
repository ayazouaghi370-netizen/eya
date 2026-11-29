import React from 'react';
import { Heart, ShoppingBag, Trash2, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

export default function WishlistPage({
  wishlistIds = [],
  products = [],
  onRemoveFromWishlist,
  onAddToCart,
  onClearWishlist,
  onContinueShopping,
  onQuickView
}) {
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-purple-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Mes Créations Favorites
            </h1>
            <span className="text-xs bg-pink-100 text-pink-800 font-bold px-2.5 py-0.5 rounded-full">
              {wishlistedProducts.length} articles
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Retrouvez ici tous les articles que vous avez sauvegardés pour vos futurs achats.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onContinueShopping}
            className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl border border-purple-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continuer le Shopping</span>
          </button>

          {wishlistedProducts.length > 0 && (
            <button
              onClick={onClearWishlist}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 rounded-xl border border-rose-200 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Tout vider</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Wishlist Items */}
      {wishlistedProducts.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto space-y-4">
          <div className="w-20 h-20 rounded-full bg-pink-50 text-pink-500 mx-auto flex items-center justify-center">
            <Heart className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-black text-slate-900">Votre liste de favoris est vide</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Parcourez notre catalogue d'artisanat et cliquez sur le cœur pour mémoriser les pièces qui vous inspirent.
          </p>
          <button
            onClick={onContinueShopping}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Découvrir le Catalogue</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {wishlistedProducts.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onToggleWishlist={() => onRemoveFromWishlist(product.id)}
                isWishlisted={true}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
