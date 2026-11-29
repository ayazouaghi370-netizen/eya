import React from 'react';
import { Sparkles, ArrowRight, HeartHandshake, MapPin, Star } from 'lucide-react';

export default function HeroSection({ onExploreShops }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Gradient Mesh & Orbs */}
      <div className="absolute top-0 inset-x-0 h-full bg-gradient-to-b from-purple-100/60 via-purple-50/40 to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-300/30 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute -top-10 -right-20 w-80 h-80 bg-lavender-400/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border border-purple-200/80 text-purple-800 text-xs font-bold tracking-wide shadow-sm animate-float">
              <Sparkles className="w-4 h-4 text-purple-600 fill-purple-400" />
              <span>Marché Multi-Vendeurs de l'Artisanat Tunisien</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              L'Artisanat Tunisien.{' '}
              <span className="bg-gradient-to-r from-purple-700 via-purple-600 to-lavender-500 bg-clip-text text-transparent">
                Authentique, Raffiné
              </span>{' '}
              & Fait Main.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Connectez-vous directement aux maîtres potiers de Nabeul, tisserands de Djerba, orfèvres de la Médina et distillateurs de Zaghouan. Commandez en Dinar Tunisien (DT) avec livraison express partout en Tunisie.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#products-section"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-700 via-purple-600 to-lavender-600 text-white font-bold text-base shadow-lg shadow-purple-600/30 hover:shadow-purple-glow hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <span>Découvrir les Créations</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onExploreShops}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white hover:bg-purple-50/80 text-purple-800 border border-purple-200 font-bold text-base shadow-sm hover:border-purple-300 transition-all"
              >
                <MapPin className="w-5 h-5 text-purple-600" />
                <span>Explorer les Ateliers</span>
              </button>
            </div>

            {/* Social Trust Metrics */}
            <div className="pt-6 border-t border-purple-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-purple-900">50+</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Ateliers Tunisiens</p>
              </div>
              <div className="border-x border-purple-200/60 px-3">
                <p className="text-2xl sm:text-3xl font-black text-purple-900">100%</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Fait Main Local</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-purple-900">4.9★</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Avis Clients Vérifiés</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Art & Floating Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] group">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80"
                  alt="Service à café artisanal en céramique émaillée"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-black/20" />
                
                {/* Overlay Caption */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-600/80 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-lavender-200" />
                    <span>Coup de Cœur de la Semaine</span>
                  </div>
                  <h3 className="text-xl font-bold">Atelier Fekhar Nabeul</h3>
                  <p className="text-xs text-purple-200 mt-1 line-clamp-2">
                    Céramiques tournées à la main et émaillées selon le savoir-faire ancestral des potiers de Nabeul.
                  </p>
                </div>
              </div>

              {/* Floating Badge 1: Artisan Spotlight */}
              <div className="absolute -top-4 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-purple-100 flex items-center gap-3 animate-float hidden sm:flex">
                <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400 uppercase">Circuit Court</p>
                  <p className="text-xs font-bold text-slate-900">Directement de l'Artisan</p>
                </div>
              </div>

              {/* Floating Badge 2: Real-time rating */}
              <div className="absolute -bottom-6 -right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-purple-100 flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-500 font-bold">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
                    <span>4.96 / 5.0</span>
                    <span className="text-[10px] text-purple-600 font-normal">(1,240+ avis)</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">Avis vérifiés en Tunisie</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
