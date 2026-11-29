import React from 'react';
import { X, Star, MapPin, Clock, ShieldCheck, ShoppingBag, Eye, ArrowRight, Store } from 'lucide-react';

export default function ShopModal({ 
  isOpen, 
  onClose, 
  vendor, 
  products = [], 
  onQuickView, 
  onAddToCart 
}) {
  if (!isOpen || !vendor) return null;

  // Filtrer les créations de cet artisan
  const vendorProducts = products.filter(
    (p) => p.vendor?.name === vendor.name || p.storeId === vendor.id
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm animate-in fade-in"
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-purple-100 max-w-4xl w-full overflow-hidden z-10 animate-in zoom-in-95 max-h-[92vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-slate-900 flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Vendor Header Banner */}
        <div className="relative h-36 sm:h-48 overflow-hidden bg-purple-900 shrink-0">
          <img 
            src={vendor.banner} 
            alt={vendor.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />
          
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-white/95 backdrop-blur-md text-purple-900 text-[11px] font-black px-3 py-1 rounded-full shadow-md">
              {vendor.badge}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 sm:left-6 flex items-end gap-4 text-white">
            <img 
              src={vendor.avatar} 
              alt={vendor.name} 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-3 border-white shadow-xl ring-2 ring-purple-400 shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {vendor.name}
                </h2>
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-lg text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{vendor.rating}</span>
                </div>
              </div>
              <p className="text-xs text-purple-200 mt-0.5 font-medium">
                {vendor.category} • {vendor.location}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Bio & Information Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b border-purple-100">
            <div className="md:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-1">
                À Propos de l'Atelier
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {vendor.bio}
              </p>
            </div>
            <div className="bg-purple-50/70 rounded-2xl p-3 space-y-2 text-xs border border-purple-100">
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Origine : <strong>{vendor.location}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Réponse : <strong>{vendor.responseTime}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Artisan Vérifié & Certifié</span>
              </div>
            </div>
          </div>

          {/* Artisan Products List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Store className="w-4 h-4 text-purple-700" />
                <span>Créations en Vente dans cet Atelier ({vendorProducts.length})</span>
              </h3>
              <span className="text-xs text-purple-600 font-semibold">
                Paiement à la livraison (DT)
              </span>
            </div>

            {vendorProducts.length === 0 ? (
              <div className="py-12 text-center bg-purple-50/50 rounded-2xl border border-purple-100">
                <p className="text-xs font-semibold text-slate-500">
                  Toutes les créations de cet atelier sont actuellement en cours de cuisson ou fabrication.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {vendorProducts.map((p) => (
                  <div 
                    key={p.id}
                    className="bg-white rounded-2xl border border-purple-100/90 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
                  >
                    <div 
                      onClick={() => onQuickView(p)}
                      className="relative aspect-square overflow-hidden bg-purple-50 cursor-pointer"
                    >
                      <img 
                        src={p.image} 
                        alt={p.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {p.discount && (
                        <span className="absolute top-2 left-2 bg-purple-700 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                          {p.discount}
                        </span>
                      )}
                      <div className="absolute inset-0 bg-purple-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 rounded-xl bg-white/95 text-purple-900 text-xs font-bold shadow-md flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-purple-600" />
                          <span>Voir le produit</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 flex flex-col justify-between flex-1 space-y-2">
                      <div>
                        <h4 
                          onClick={() => onQuickView(p)}
                          className="font-bold text-xs text-slate-900 line-clamp-2 hover:text-purple-700 cursor-pointer transition-colors leading-snug"
                        >
                          {p.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold mt-1">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{p.rating}</span>
                          <span className="text-slate-400 font-normal">({p.reviewsCount})</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-purple-50 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-sm font-black text-purple-950">
                            {p.price.toFixed(2)} <span className="text-[10px] text-purple-700">DT</span>
                          </span>
                        </div>
                        <button
                          onClick={() => onAddToCart(p)}
                          className="px-3 py-1.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                          title="Ajouter au panier"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Ajouter</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
