import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck, 
  Tag, 
  CheckCircle2, 
  Store,
  User,
  Phone,
  MapPin,
  Banknote,
  CreditCard,
  AlertCircle
} from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  onCheckoutSuccess
}) {
  const [viewStep, setViewStep] = useState('cart'); // 'cart' | 'checkout'
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [formError, setFormError] = useState('');

  // Tunisian Customer Delivery & Payment form
  const [shippingForm, setShippingForm] = useState({
    name: '',
    phone: '',
    region: 'Grand Tunis (Médina, Marsa, Lac)',
    address: '',
    paymentMethod: 'cod'
  });

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  // In Tunisia: Free delivery for orders >= 80 DT, otherwise 7.00 DT courier express
  const estimatedDelivery = subtotal >= 80 || subtotal === 0 ? 0 : 7.00;
  const estimatedTimbre = subtotal > 0 ? 1.00 : 0; // Timbre fiscal tunisien habituel 1 DT
  const grandTotal = Math.max(0, subtotal - discountAmount + estimatedDelivery + estimatedTimbre);

  // Group items by vendor to emphasize multi-vendor architecture
  const itemsByVendor = cartItems.reduce((acc, item) => {
    const vendorName = item.vendor?.name || 'Artisan Tunisien';
    if (!acc[vendorName]) {
      acc[vendorName] = [];
    }
    acc[vendorName].push(item);
    return acc;
  }, {});

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'TOUNES15') {
      setDiscountPercent(15);
      setPromoSuccess('Code TOUNES15 appliqué : -15% de réduction !');
    } else if (code === 'LAVENDER10') {
      setDiscountPercent(10);
      setPromoSuccess('Code LAVENDER10 appliqué : -10% sur votre commande !');
    } else {
      setPromoError('Code invalide. Essayez "TOUNES15" ou "LAVENDER10"');
    }
  };

  const handleStartCheckout = (e) => {
    if (e) e.preventDefault();
    setFormError('');

    if (!shippingForm.name.trim() || !shippingForm.phone.trim() || !shippingForm.address.trim()) {
      setFormError('Veuillez remplir votre nom, téléphone et adresse de livraison.');
      return;
    }

    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      if (onCheckoutSuccess) {
        onCheckoutSuccess({
          id: `ord-${Date.now()}`,
          orderNumber: `LH-TN-${Math.floor(100000 + Math.random() * 900000)}`,
          createdAt: new Date().toISOString(),
          items: cartItems.map((item) => ({
            title: item.title,
            storeName: item.vendor?.name || 'Artisan Tunisien',
            quantity: item.quantity,
            unitPrice: item.price
          })),
          shippingAddress: {
            name: shippingForm.name,
            phone: shippingForm.phone,
            region: shippingForm.region,
            street: shippingForm.address
          },
          paymentMethod: shippingForm.paymentMethod,
          total: grandTotal,
          totalAmount: grandTotal,
          status: 'pending'
        });
      }
      onClearCart();
      setViewStep('cart');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/40 backdrop-blur-sm transition-opacity animate-in fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-purple-100">
          
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-purple-800 to-indigo-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              {viewStep === 'checkout' ? (
                <button
                  onClick={() => setViewStep('cart')}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Retour au panier"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold">
                  {viewStep === 'checkout' ? 'Coordonnées de Livraison' : 'Mon Panier Tunisien'}
                </h2>
                <p className="text-xs text-purple-200">
                  {viewStep === 'checkout'
                    ? 'Remplissez vos informations de livraison en Tunisie'
                    : `${cartItems.length} ${cartItems.length === 1 ? 'création artisanale' : 'créations artisanales'}`}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setViewStep('cart');
                onClose();
              }}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Checkout Success Screen */}
          {checkoutComplete ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Commande Confirmée !</h3>
              <p className="text-sm text-slate-600 max-w-xs">
                Mabrouk ! Votre commande a été transmise directement aux ateliers d'artisans. Notre livreur express vous contactera par téléphone pour la livraison à domicile.
              </p>
              <div className="p-4 rounded-2xl bg-purple-50 text-xs text-purple-800 border border-purple-100 text-left w-full space-y-1">
                <p className="font-bold">Code de suivi Tunisien :</p>
                <p className="font-mono text-purple-900 font-bold">#TN-LOCAL-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p className="text-[11px] text-slate-500">Paiement : {shippingForm.paymentMethod === 'cod' ? 'Espèces à la livraison' : 'Carte bancaire GIMTEL'}</p>
                <p className="text-[11px] text-slate-500">Destinataire : {shippingForm.name || 'Client LocalHub'} ({shippingForm.phone || '+216 -- --- ---'})</p>
              </div>
              <button
                onClick={() => {
                  setCheckoutComplete(false);
                  onClose();
                }}
                className="w-full py-3.5 rounded-2xl bg-purple-700 text-white font-bold text-sm hover:bg-purple-800 transition-colors cursor-pointer"
              >
                Continuer mes achats
              </button>
            </div>
          ) : viewStep === 'checkout' ? (
            /* VIEW STEP 2: CHECKOUT / DELIVERY FORM */
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500">Articles commandés :</span>
                  <span className="font-bold text-slate-800 ml-1.5">{cartItems.length} article(s)</span>
                </div>
                <div className="font-black text-purple-950 text-sm">
                  {grandTotal.toFixed(2)} DT
                </div>
              </div>

              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleStartCheckout} className="space-y-4 text-xs">
                {/* Full Name */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Nom & Prénom <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-purple-400" />
                    <input
                      type="text"
                      required
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      placeholder="ex: Yassine Mansour"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-purple-200 focus:outline-none focus:border-purple-600 text-slate-800 font-medium"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Numéro de Téléphone (Tunisie) <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-purple-400" />
                    <input
                      type="tel"
                      required
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      placeholder="ex: +216 98 123 456"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-purple-200 focus:outline-none focus:border-purple-600 text-slate-800 font-medium"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    Le livreur express vous appellera pour confirmer la livraison.
                  </span>
                </div>

                {/* Region / Governorate */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Gouvernorat / Région <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3 top-3 text-purple-400" />
                    <select
                      value={shippingForm.region}
                      onChange={(e) => setShippingForm({ ...shippingForm, region: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-purple-200 focus:outline-none focus:border-purple-600 text-slate-800 font-medium cursor-pointer"
                    >
                      <option value="Grand Tunis (Médina, Marsa, Lac)">Grand Tunis (Médina, Marsa, Lac)</option>
                      <option value="Nabeul & Hammamet">Nabeul & Hammamet</option>
                      <option value="Sousse & Sahel">Sousse & Sahel</option>
                      <option value="Sfax & Centre">Sfax & Centre</option>
                      <option value="Djerba & Sud Tunisien">Djerba & Sud Tunisien</option>
                      <option value="Bizerte & Nord">Bizerte & Nord</option>
                      <option value="Monastir & Mahdia">Monastir & Mahdia</option>
                      <option value="Autre région en Tunisie">Autre région en Tunisie</option>
                    </select>
                  </div>
                </div>

                {/* Detailed Address */}
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Adresse de Livraison Complète <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    placeholder="Rue, numéro de porte, bâtiment, ville..."
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-purple-200 focus:outline-none focus:border-purple-600 text-slate-800 font-medium resize-none"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block font-bold text-slate-700 mb-2">
                    Mode de Paiement
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'cod' })}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        shippingForm.paymentMethod === 'cod'
                          ? 'border-purple-600 bg-purple-50/80 text-purple-950 font-bold'
                          : 'border-purple-100 bg-white text-slate-600 hover:border-purple-200'
                      }`}
                    >
                      <Banknote className="w-5 h-5 text-emerald-600 mb-1" />
                      <span className="text-xs">Espèces à la livraison</span>
                      <span className="text-[10px] text-slate-400 font-normal">Paiement au livreur</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'card_gimtel' })}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        shippingForm.paymentMethod === 'card_gimtel'
                          ? 'border-purple-600 bg-purple-50/80 text-purple-950 font-bold'
                          : 'border-purple-100 bg-white text-slate-600 hover:border-purple-200'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-purple-600 mb-1" />
                      <span className="text-xs">Carte Bancaire</span>
                      <span className="text-[10px] text-slate-400 font-normal">GIMTEL / En ligne</span>
                    </button>
                  </div>
                </div>

                {/* Submit Order Button */}
                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    disabled={isCheckingOut}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-700 to-lavender-600 hover:from-purple-800 hover:to-lavender-700 text-white font-extrabold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 cursor-pointer"
                  >
                    {isCheckingOut ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmission aux artisans...</span>
                      </div>
                    ) : (
                      <>
                        <span>Confirmer ma Commande ({grandTotal.toFixed(2)} DT)</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewStep('cart')}
                    className="w-full py-2.5 rounded-xl text-purple-700 font-bold text-xs hover:bg-purple-50 transition-colors cursor-pointer"
                  >
                    Retour aux articles du panier
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-slate-400 py-12">
                    <div className="w-20 h-20 rounded-full bg-purple-50 flex items-center justify-center text-purple-300">
                      <ShoppingBag className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-slate-700">Votre panier est vide</p>
                      <p className="text-xs text-slate-400 mt-1">Découvrez les trésors de nos artisans de Nabeul, Djerba, Tunis et Zaghouan.</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-xl bg-purple-100 text-purple-700 font-bold text-xs hover:bg-purple-200 transition-colors"
                    >
                      Commencer mes achats
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Multi-Vendor grouped list */}
                    {Object.entries(itemsByVendor).map(([vendorName, items]) => (
                      <div key={vendorName} className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-purple-900 pb-2 border-b border-purple-100">
                          <Store className="w-3.5 h-3.5 text-purple-600" />
                          <span>Atelier : {vendorName}</span>
                          <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium ml-auto">
                            Artisan Tunisien
                          </span>
                        </div>

                        <div className="space-y-3">
                          {items.map((item) => (
                            <div 
                              key={item.id} 
                              className="flex gap-3 p-3 rounded-2xl bg-purple-50/50 border border-purple-100 hover:border-purple-200 transition-colors"
                            >
                              <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-18 h-18 rounded-xl object-cover shrink-0 aspect-square border border-purple-100"
                              />
                              <div className="flex-1 min-w-0 flex flex-col justify-between">
                                <div>
                                  <h4 className="font-semibold text-xs text-slate-900 truncate">
                                    {item.title}
                                  </h4>
                                  <p className="text-xs font-bold text-purple-900 mt-0.5">
                                    {item.price.toFixed(2)} DT
                                  </p>
                                </div>

                                <div className="flex items-center justify-between pt-2">
                                  <div className="flex items-center gap-2 bg-white rounded-lg border border-purple-200 px-2 py-1">
                                    <button
                                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                      className="text-slate-400 hover:text-purple-700 p-0.5"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="text-xs font-bold text-slate-800 w-4 text-center">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                      className="text-slate-400 hover:text-purple-700 p-0.5"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => onRemoveItem(item.id)}
                                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                                    title="Supprimer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Promo Code input */}
                    <div className="pt-2">
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="w-4 h-4 absolute left-3 top-3 text-purple-400" />
                          <input
                            type="text"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="Code promo (ex: TOUNES15)"
                            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-purple-50/60 border border-purple-200 focus:outline-none focus:border-purple-500 font-medium"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl transition-colors shrink-0"
                        >
                          Appliquer
                        </button>
                      </form>
                      {promoSuccess && (
                        <p className="text-[11px] font-semibold text-emerald-600 mt-1.5 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{promoSuccess}</span>
                        </p>
                      )}
                      {promoError && (
                        <p className="text-[11px] font-semibold text-rose-500 mt-1.5">
                          {promoError}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Order Summary in DT */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-purple-50/70 border-t border-purple-100 space-y-3">
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between">
                      <span>Sous-total</span>
                      <span className="font-semibold text-slate-900">{subtotal.toFixed(2)} DT</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-purple-700 font-semibold">
                        <span>Réduction ({discountPercent}%)</span>
                        <span>-{discountAmount.toFixed(2)} DT</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Livraison Express (Tunisie)</span>
                      <span>
                        {estimatedDelivery === 0 ? (
                          <span className="text-emerald-600 font-bold">GRATUITE (Dès 80 DT)</span>
                        ) : (
                          `${estimatedDelivery.toFixed(2)} DT`
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-slate-500">
                      <span>Timbre fiscal</span>
                      <span>{estimatedTimbre.toFixed(2)} DT</span>
                    </div>

                    <div className="pt-2 border-t border-purple-200 flex justify-between text-base font-black text-slate-900">
                      <span>Total à payer</span>
                      <span className="text-purple-900 text-lg">{grandTotal.toFixed(2)} DT</span>
                    </div>
                  </div>

                  {/* Proceed to Step 2 (Delivery & Payment details) */}
                  <button
                    onClick={() => setViewStep('checkout')}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-700 to-lavender-600 hover:from-purple-800 hover:to-lavender-700 text-white font-extrabold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <span>Passer à la livraison & coordonnées</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Garantie Qualité Artisanat Tunisien & Retours Faciles</span>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
