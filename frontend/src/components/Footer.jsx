import React, { useState } from 'react';
import { Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(() => {
    return Boolean(localStorage.getItem('localhub_gazette_subscriber'));
  });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) return;

    setLoading(true);
    try {
      localStorage.setItem('localhub_gazette_subscriber', cleanEmail);
      setIsSubscribed(true);

      const gatewayUrl = import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:8080';
      // Envoi de la notification asynchrone au microservice via l'API Gateway
      await fetch(`${gatewayUrl}/api/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: cleanEmail,
          type: 'welcome',
          title: 'Inscription à la Gazette Artisanale',
          message: `Bienvenue ! Votre email ${cleanEmail} a été enregistré pour la Gazette de l'artisanat tunisien.`
        })
      }).catch(err => console.log('[Gazette Non-Blocking]', err.message));
    } finally {
      setLoading(false);
    }
  };
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-purple-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md shadow-purple-600/40">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Local<span className="text-purple-400">Hub</span> <span className="text-xs bg-purple-900/80 text-purple-300 px-2 py-0.5 rounded-md font-bold">TUNISIE</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              La plateforme multi-vendeurs éthique dédiée à la valorisation du patrimoine artisanal tunisien. Soutenez nos créateurs locaux avec des prix en Dinars Tunisiens (DT).
            </p>

            <div className="pt-2 text-xs text-purple-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>Plus de 50 ateliers artisanaux à travers la Tunisie</span>
            </div>
          </div>

          {/* Quick Links 1: Artisanat */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Artisanat & Métiers d'Art
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Céramique de Nabeul</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Poterie de Sejnane (UNESCO)</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Klim & Margoum de Djerba</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Argent Ciselé & Khomsa Médina</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Distillation Zhar de Zaghouan</a></li>
            </ul>
          </div>

          {/* Quick Links 2: Artisans */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Pour les Artisans
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Ouvrir un atelier en ligne</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Charte Qualité Artisanat TN</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Virements Dinar Tunisien (DT)</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Réseau de Livraison Express</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Histoires de nos créateurs</a></li>
            </ul>
          </div>

          {/* Quick Links 3: Gazette & Newsletter */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Gazette Artisanale
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Découvrez les portraits de nos maîtres artisans et recevez nos offres exclusives en avant-première.
            </p>
            {isSubscribed ? (
              <div className="p-3.5 rounded-2xl bg-purple-950/80 border border-purple-500/40 text-purple-200 text-xs space-y-1.5 animate-in fade-in zoom-in-95">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Marhba bik ! Inscription confirmée</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Vous recevrez nos découvertes artisanales et codes promo à <strong>{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('localhub_gazette_subscriber');
                    setIsSubscribed(false);
                    setEmail('');
                  }}
                  className="text-[10px] text-purple-400 hover:text-purple-300 underline font-medium pt-1 block cursor-pointer"
                >
                  Inscrire une autre adresse
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  className="w-full px-3 py-2.5 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 font-medium"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70"
                >
                  {loading ? (
                    <span>Inscription en cours...</span>
                  ) : (
                    <span>S'inscrire à la Gazette</span>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 LocalHub Tunisie Marketplace. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-purple-400 transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Paiement & Livraison (DT)</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Charte Artisanale Tunisienne</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
