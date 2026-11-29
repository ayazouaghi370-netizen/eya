import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  User, 
  Banknote, 
  CreditCard, 
  Store, 
  Truck, 
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export default function CheckoutPage({
  cartItems = [],
  currentUser,
  onBackToCart,
  onOrderCompleted
}) {
  const [shippingForm, setShippingForm] = useState({
    name: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    region: currentUser?.region || 'Grand Tunis (Médina, Marsa, Lac)',
    address: '',
    paymentMethod: 'cod', // 'cod' (Cash on Delivery) | 'simulated_card'
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [formError, setFormError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shippingCost = subtotal >= 80 || subtotal === 0 ? 0 : 7.00;
  const timbreFiscal = subtotal > 0 ? 1.00 : 0;
  const grandTotal = subtotal + shippingCost + timbreFiscal;

  // Group items by vendor
  const itemsByVendor = cartItems.reduce((acc, item) => {
    const vendorName = item.vendor?.name || item.storeName || 'Atelier Artisanal';
    if (!acc[vendorName]) acc[vendorName] = [];
    acc[vendorName].push(item);
    return acc;
  }, {});

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!shippingForm.name || !shippingForm.phone || !shippingForm.address) {
      setFormError('Veuillez renseigner votre nom, téléphone et adresse de livraison complète.');
      return;
    }

    if (cartItems.length === 0) {
      setFormError('Votre panier est vide.');
      return;
    }

    setLoading(true);

    const newOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: `LH-TN-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      customerName: shippingForm.name,
      customerEmail: shippingForm.email,
      customerPhone: shippingForm.phone,
      totalAmount: grandTotal,
      subtotalAmount: subtotal,
      shippingCost,
      status: 'pending',
      paymentMethod: shippingForm.paymentMethod === 'cod' ? 'Paiement à la livraison (Espèces)' : 'Carte Bancaire Virtuelle (Simulation)',
      shippingAddress: {
        address: shippingForm.address,
        region: shippingForm.region
      },
      items: cartItems.map((item) => ({
        id: item.id,
        productId: item.id,
        title: item.title,
        storeName: item.vendor?.name || item.storeName || 'Atelier Artisanal',
        quantity: item.quantity,
        unitPrice: item.price,
        image: item.image
      }))
    };

    setTimeout(() => {
      setLoading(false);
      setOrderSuccess(newOrder);
      if (onOrderCompleted) onOrderCompleted(newOrder);
    }, 1200);
  };

  if (orderSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-xl space-y-6">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Commande Confirmée avec Succès !
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-md mx-auto">
              Votre commande a été transmise aux ateliers artisans respectifs et le stock a été réservé en temps réel.
            </p>
          </div>

          <div className="bg-purple-50/60 rounded-2xl p-5 border border-purple-100 text-left max-w-md mx-auto space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Numéro de Commande :</span>
              <strong className="text-purple-900 font-black">{orderSuccess.orderNumber}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Réglé / Dû :</span>
              <strong className="text-purple-900 font-black">{orderSuccess.totalAmount.toFixed(2)} DT</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Mode de Paiement :</span>
              <span className="text-slate-800 font-bold">{orderSuccess.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Livraison vers :</span>
              <span className="text-slate-800 font-bold">{orderSuccess.shippingAddress.region}</span>
            </div>
          </div>

          <button
            onClick={() => window.location.href = '/'}
            className="px-8 py-3.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Retourner à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-purple-100 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Validation & Paiement de la Commande
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Complétez vos coordonnées de livraison sécurisée en Tunisie.
          </p>
        </div>
        <button
          onClick={onBackToCart}
          className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl border border-purple-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Modifier le Panier</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Delivery & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmitOrder} className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6">
            <h2 className="text-lg font-black text-slate-900 border-b border-purple-50 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              <span>1. Coordonnées de Livraison en Tunisie</span>
            </h2>

            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-bold">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom et Prénom *</label>
                <input
                  type="text"
                  required
                  value={shippingForm.name}
                  onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                  placeholder="Ex: Yassine Mansour"
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone de contact *</label>
                <input
                  type="text"
                  required
                  value={shippingForm.phone}
                  onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                  placeholder="+216 98 --- ---"
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={shippingForm.email}
                  onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                  placeholder="client@domaine.tn"
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Gouvernorat / Région *</label>
                <select
                  value={shippingForm.region}
                  onChange={(e) => setShippingForm({ ...shippingForm, region: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400 cursor-pointer font-medium"
                >
                  <option value="Grand Tunis (Médina, Marsa, Lac)">Grand Tunis (Médina, Marsa, Lac)</option>
                  <option value="Nabeul & Hammamet">Nabeul & Hammamet</option>
                  <option value="Sousse & Sahel">Sousse & Sahel</option>
                  <option value="Sfax & Centre">Sfax & Centre</option>
                  <option value="Djerba & Sud Tunisien">Djerba & Sud Tunisien</option>
                  <option value="Bizerte & Nord">Bizerte & Nord</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Adresse complète de livraison *</label>
                <textarea
                  required
                  rows={2}
                  value={shippingForm.address}
                  onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                  placeholder="Numéro de rue, bâtiment, étage, repères..."
                  className="w-full px-3.5 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <h2 className="text-lg font-black text-slate-900 border-t border-purple-50 pt-6 pb-2 flex items-center gap-2">
              <Banknote className="w-5 h-5 text-purple-600" />
              <span>2. Mode de Règlement (Sans Vrai Paiement Bancaire)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'cod' })}
                className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                  shippingForm.paymentMethod === 'cod'
                    ? 'border-purple-600 bg-purple-50/70 shadow-sm'
                    : 'border-purple-100 hover:border-purple-200 bg-white'
                }`}
              >
                <div className="w-5 h-5 rounded-full border-2 border-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  {shippingForm.paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Paiement à la Livraison (Cash on Delivery)</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Réglez en espèces au livreur lors de la réception de votre colis.
                  </p>
                </div>
              </label>

              <label
                onClick={() => setShippingForm({ ...shippingForm, paymentMethod: 'simulated_card' })}
                className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                  shippingForm.paymentMethod === 'simulated_card'
                    ? 'border-purple-600 bg-purple-50/70 shadow-sm'
                    : 'border-purple-100 hover:border-purple-200 bg-white'
                }`}
              >
                <div className="w-5 h-5 rounded-full border-2 border-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  {shippingForm.paymentMethod === 'simulated_card' && <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Paiement Virtuel Simulé</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Simulation académique de validation bancaire (sans débit réel).
                  </p>
                </div>
              </label>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {loading ? (
                  <span>Communication avec le Stock Service & Order Service...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Confirmer la commande ({grandTotal.toFixed(2)} DT)</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Multi-Vendor Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6">
            <h3 className="font-black text-slate-900 text-base border-b border-purple-50 pb-3">
              Récapitulatif de Commande Multi-Vendeurs
            </h3>

            {/* Vendor breakdown */}
            <div className="space-y-4">
              {Object.entries(itemsByVendor).map(([vName, items]) => (
                <div key={vName} className="bg-purple-50/40 rounded-2xl p-4 border border-purple-100/70">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-purple-900 mb-2">
                    <Store className="w-3.5 h-3.5 text-purple-600" />
                    <span>{vName}</span>
                  </div>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 truncate max-w-[190px]">
                          {item.quantity}x {item.title}
                        </span>
                        <strong className="text-slate-900">
                          {(item.price * item.quantity).toFixed(2)} DT
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-purple-50 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Sous-total articles :</span>
                <span>{subtotal.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Frais d'expédition express :</span>
                <span>{shippingCost === 0 ? <strong className="text-emerald-600">Gratuit (&gt;= 80 DT)</strong> : `${shippingCost.toFixed(2)} DT`}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Timbre fiscal tunisien :</span>
                <span>{timbreFiscal.toFixed(2)} DT</span>
              </div>
              <div className="flex justify-between text-base font-black text-purple-950 pt-3 border-t border-purple-100">
                <span>Total TTC à Régler :</span>
                <span>{grandTotal.toFixed(2)} DT</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
