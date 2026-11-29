import React, { useState } from 'react';
import { X, Star, ShoppingBag, ShieldCheck, Heart, MapPin, Truck, Check } from 'lucide-react';

export default function QuickViewModal({ 
  product, 
  onClose, 
  onAddToCart, 
  onToggleWishlist, 
  isWishlisted 
}) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/50 backdrop-blur-sm animate-in fade-in"
      />

      {/* Modal Box */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-purple-100 max-w-3xl w-full overflow-hidden z-10 animate-in zoom-in-95 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-slate-900 flex items-center justify-center shadow-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image */}
        <div className="md:w-1/2 relative bg-purple-50 aspect-square md:aspect-auto">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover"
          />
          {product.discount && (
            <span className="absolute top-4 left-4 bg-purple-700 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
              {product.discount}
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            {/* Vendor Tag */}
            <div className="flex items-center gap-2 text-xs text-purple-700 font-bold">
              <img 
                src={product.vendor?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
                alt={product.vendor?.name || product.storeName || 'Atelier'} 
                className="w-5 h-5 rounded-full object-cover ring-1 ring-purple-300"
              />
              <span>{product.vendor?.name || product.storeName || 'Atelier Artisanal'}</span>
              <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                {product.vendor?.badge || 'Artisan Certifié'}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-snug">
              {product.title}
            </h2>

            {/* Rating and Location */}
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 font-bold text-slate-800">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>{product.rating || '5.0'}</span>
                <span className="text-slate-400 font-normal">({product.reviewsCount || 0} avis)</span>
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-purple-500" />
                <span>{product.vendor?.location || 'Tunisie'}</span>
              </span>
            </div>

            {/* Price in DT */}
            <div className="flex items-baseline gap-2 pt-2 border-t border-purple-100">
              <span className="text-2xl font-black text-purple-950">
                {Number(product.price || 0).toFixed(2)} <span className="text-sm font-black text-purple-700">DT</span>
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  {Number(product.originalPrice).toFixed(2)} DT
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-xs text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Key Features */}
            {product.features && (
              <div className="space-y-1.5 pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-purple-900">
                  Caractéristiques Artisanales :
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-6 mt-6 border-t border-purple-100 space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <div className="flex items-center border border-purple-200 rounded-xl px-3 py-2 bg-purple-50/50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-slate-500 hover:text-purple-700 font-bold text-sm px-1"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-slate-800">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-slate-500 hover:text-purple-700 font-bold text-sm px-1"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAdd}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all ${
                  added 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-purple-700 hover:bg-purple-800 text-white shadow-purple-600/30'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Ajouté au Panier</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Ajouter - {(product.price * quantity).toFixed(2)} DT</span>
                  </>
                )}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3 rounded-xl border border-purple-200 transition-colors ${
                  isWishlisted ? 'bg-pink-50 text-pink-600 border-pink-200' : 'text-slate-500 hover:text-purple-700 hover:bg-purple-50'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Livraison partout en Tunisie (24h/48h)</span>
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                <span>Artisanat Certifié</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
