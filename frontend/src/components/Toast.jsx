import React from 'react';
import { CheckCircle2, Heart, ShoppingBag, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isCart = toast.type === 'cart';
  const isWishlist = toast.type === 'wishlist';

  return (
    <div className="fixed top-6 right-6 z-[9999] flex items-center gap-3 bg-white border border-purple-200 shadow-2xl rounded-2xl px-5 py-4 max-w-sm transition-all duration-300 animate-bounce-once">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        isCart ? 'bg-purple-100 text-purple-700' : isWishlist ? 'bg-pink-100 text-pink-600' : 'bg-green-100 text-green-700'
      }`}>
        {isCart && <ShoppingBag className="w-5 h-5" />}
        {isWishlist && <Heart className="w-5 h-5 fill-pink-500" />}
        {!isCart && !isWishlist && <CheckCircle2 className="w-5 h-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
          {isCart ? 'Panier Mis à Jour' : isWishlist ? 'Favoris Mis à Jour' : 'Information'}
        </p>
        <p className="text-sm font-medium text-slate-800 truncate">
          {toast.message}
        </p>
      </div>
      <button 
        onClick={onClose}
        className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
