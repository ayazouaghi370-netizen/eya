import React from 'react';
import { Sparkles, ArrowRight, Gift, Clock } from 'lucide-react';

export default function PromoBanner({ onShopNow }) {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-950 text-white shadow-xl p-8 sm:p-12">
          {/* Decorative glowing blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-pink-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-purple-200">
                <Gift className="w-3.5 h-3.5 text-pink-300" />
                <span>Offre Spéciale — Artisanat & Fêtes</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                -15% sur toutes les créations régionales
              </h2>
              <p className="text-purple-200 text-xs sm:text-sm max-w-xl leading-relaxed">
                Utilisez le code promo <span className="bg-white/20 text-white px-2 py-0.5 rounded font-black tracking-wider">TOUNES15</span> au panier. Livraison gratuite partout en Tunisie dès 80 DT d'achat.
              </p>
              <div className="flex items-center gap-4 text-xs text-purple-300 pt-2">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-pink-300" />
                  <span>Offre valable pour une durée limitée</span>
                </span>
                <span>•</span>
                <span>Paiement à la livraison sécurisé</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={onShopNow}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-purple-50 text-purple-950 font-black text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <span>Profiter de l'offre</span>
                <ArrowRight className="w-4 h-4 text-purple-700" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
