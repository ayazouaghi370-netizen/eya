import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarra Merghni',
      city: 'Tunis',
      role: 'Acheteuse vérifiée',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      comment: 'Le service à café en poterie de Nabeul est tout simplement magnifique. Emballage soigné, livraison rapide en 48h à Tunis et une authenticité incomparable !',
      rating: 5,
      product: 'Service à Café & Dripper Céramique'
    },
    {
      id: 2,
      name: 'Mohamed Anis Khemir',
      city: 'Sousse',
      role: 'Acheteur vérifié',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      comment: 'Pouvoir commander directement auprès des artisans de Djerba et de Zaghouan sur un seul panier avec paiement à la livraison, c\'est une innovation remarquable.',
      rating: 5,
      product: 'Plaid Traditionnel Tissé en Laine'
    },
    {
      id: 3,
      name: 'Leila Bouazizi',
      city: 'Sfax',
      role: 'Acheteuse vérifiée',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      comment: 'La fiole d\'eau de rose distillée est d\'une pureté divine. On sent la passion et le respect des traditions tunisiennes. Bravo LocalHub !',
      rating: 5,
      product: 'Eau de Rose Pure Distillée'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white via-purple-50/40 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Quote className="w-3.5 h-3.5 text-purple-600" />
            <span>Retours d'Expérience</span>
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Ce que disent nos clients
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Des milliers de passionnés d'artisanat et de créations faites main font confiance à LocalHub partout en Tunisie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 border border-purple-100 shadow-lavender-card hover:shadow-lavender-card-hover transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full">
                    {item.city}
                  </span>
                </div>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-purple-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <span>{item.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    </h4>
                    <p className="text-[10px] text-slate-400">{item.role}</p>
                  </div>
                </div>
                <span className="text-[10px] text-purple-700 font-bold truncate max-w-[110px]">
                  {item.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
