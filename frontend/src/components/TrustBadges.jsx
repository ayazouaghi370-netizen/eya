import React from 'react';
import { Store, Truck, ShieldCheck, Leaf } from 'lucide-react';
import { trustHighlights } from '../data/mockData';

const iconMap = {
  Store,
  Truck,
  ShieldCheck,
  Leaf
};

export default function TrustBadges() {
  return (
    <section className="py-12 bg-gradient-to-r from-purple-900 via-indigo-950 to-purple-950 text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-lavender-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustHighlights.map((item, idx) => {
            const Icon = iconMap[item.icon] || Store;
            return (
              <div 
                key={idx} 
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-purple-400/20 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0 text-purple-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-purple-100 mb-1">{item.title}</h4>
                  <p className="text-xs text-purple-200/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
