import React from 'react';
import { Store, ArrowRight, Sparkles, DollarSign, Users, ShieldCheck } from 'lucide-react';

export default function VendorBannerCTA({ onOpenRegisterModal }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950 p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-lavender-400/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-lavender-300" />
                <span>Rejoignez le Premier Réseau d'Artisans Tunisiens</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Vous êtes artisan ou créateur en Tunisie ? <br />
                <span className="text-lavender-300">Ouvrez votre boutique en ligne</span> sur LocalHub TN.
              </h2>

              <p className="text-purple-200 text-sm sm:text-base max-w-2xl leading-relaxed">
                Touchez des milliers de clients passionnés de savoir-faire local partout en Tunisie. Nous gérons la logistique de livraison porte-à-porte et les paiements sécurisés en Dinar Tunisien (DT).
              </p>

              {/* 3 Value Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="flex items-center gap-2 text-xs text-purple-100 font-semibold">
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <DollarSign className="w-4 h-4" />
                  </span>
                  <span>0 DT Frais d'Inscription</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-purple-100 font-semibold">
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <Users className="w-4 h-4" />
                  </span>
                  <span>Clientèle Tunisienne Ciblée</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-purple-100 font-semibold">
                  <span className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-purple-300 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span>Virements Bancaires Rapides</span>
                </div>
              </div>
            </div>

            {/* CTA action button */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <button
                onClick={onOpenRegisterModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white hover:bg-purple-50 text-purple-950 font-black text-base shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 group"
              >
                <Store className="w-5 h-5 text-purple-700" />
                <span>Devenir Vendeur Artisan</span>
                <ArrowRight className="w-5 h-5 text-purple-700 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-purple-300 mt-3 text-center sm:text-left">
                Inscription simple en moins de 3 minutes.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
