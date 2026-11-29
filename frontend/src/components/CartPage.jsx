import React from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Store, 
  Truck, 
  Tag, 
  Sparkles 
} from 'lucide-react';

export default function CartPage({
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  onContinueShopping
}) {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal >= 80 || subtotal === 0 ? 0 : 7.00;
  const timbre = subtotal > 0 ? 1.00 : 0;
  const total = subtotal + shipping + timbre;

  // Group items by vendor
  const itemsByVendor = cartItems.reduce((acc, item) => {
    const vName = item.vendor?.name || item.storeName || 'Atelier Artisanal';
    if (!acc[vName]) acc[vName] = [];
    acc[vName].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[75vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-purple-100 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Mon Panier d'Achats
            </h1>
            <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2.5 py-0.5 rounded-full">
              {cartItems.reduce((acc, it) => acc + it.quantity, 0)} articles
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Articles sélectionnés auprès de nos maîtres artisans tunisiens.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onContinueShopping}
            className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-4 py-2.5 rounded-xl border border-purple-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continuer le Shopping</span>
          </button>

          {cartItems.length > 0 && (
            <button
              onClick={onClearCart}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3.5 py-2.5 rounded-xl border border-rose-200 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Vider le panier</span>
            </button>
          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto space-y-4">
          <div className="w-20 h-20 rounded-full bg-purple-50 text-purple-400 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-black text-slate-900">Votre panier est actuellement vide</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Parcourez notre catalogue et découvrez l'excellence du savoir-faire traditionnel tunisien.
          </p>
          <button
            onClick={onContinueShopping}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Découvrir la Boutique</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Cart items list grouped by vendor */}
          <div className="lg:col-span-8 space-y-6">
            {Object.entries(itemsByVendor).map(([vendorName, items]) => (
              <div
                key={vendorName}
                className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-2 pb-3 border-b border-purple-50 text-xs font-extrabold text-purple-900">
                  <Store className="w-4 h-4 text-purple-600" />
                  <span>Expédié par : {vendorName}</span>
                </div>

                <div className="divide-y divide-purple-50 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 rounded-2xl object-cover bg-purple-50 border border-purple-100 shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-sm text-slate-900 leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-xs text-purple-700 font-semibold mt-0.5">
                            {Number(item.price || 0).toFixed(2)} DT / unité
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-purple-200 rounded-xl bg-purple-50/50 p-1">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg bg-white hover:bg-purple-100 text-slate-700 font-bold flex items-center justify-center text-xs cursor-pointer shadow-xs"
                          >
                            -
                          </button>
                          <span className="w-10 text-center font-bold text-xs text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-white hover:bg-purple-100 text-slate-700 font-bold flex items-center justify-center text-xs cursor-pointer shadow-xs"
                          >
                            +
                          </button>
                        </div>

                        {/* Total line price */}
                        <span className="font-black text-sm text-purple-950 min-w-[70px] text-right">
                          {(item.price * item.quantity).toFixed(2)} DT
                        </span>

                        {/* Remove button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                          title="Supprimer l'article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6">
              <h3 className="font-black text-slate-900 text-base border-b border-purple-50 pb-3">
                Récapitulatif de Commande
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Sous-total articles :</span>
                  <strong className="text-slate-900">{subtotal.toFixed(2)} DT</strong>
                </div>

                <div className="flex justify-between">
                  <span>Frais de livraison express :</span>
                  {shipping === 0 ? (
                    <span className="text-emerald-600 font-bold">Gratuit (&gt;= 80 DT)</span>
                  ) : (
                    <strong className="text-slate-900">{shipping.toFixed(2)} DT</strong>
                  )}
                </div>

                <div className="flex justify-between">
                  <span>Timbre fiscal tunisien :</span>
                  <strong className="text-slate-900">{timbre.toFixed(2)} DT</strong>
                </div>

                <div className="pt-3 border-t border-purple-100 flex justify-between text-base font-black text-purple-950">
                  <span>Total à Régler :</span>
                  <span className="text-xl text-purple-700">{total.toFixed(2)} DT</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onProceedToCheckout}
                  className="w-full py-4 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs shadow-md shadow-purple-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.01]"
                >
                  <span>Passer à la Caisse</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-4 border-t border-purple-50 space-y-2 text-[11px] text-slate-500">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Livraison express en 24h - 48h partout en Tunisie</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Paiement à la livraison ou virtuel sécurisé</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
