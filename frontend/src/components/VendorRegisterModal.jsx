import React, { useState } from 'react';
import { X, Store, CheckCircle2 } from 'lucide-react';

export default function VendorRegisterModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studioName: '',
    ownerName: '',
    craftType: 'Poterie & Céramique de Nabeul',
    region: 'Nabeul & Cap Bon',
    phone: '',
    email: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm animate-in fade-in"
      />

      <div className="relative bg-white rounded-3xl shadow-2xl border border-purple-100 max-w-lg w-full p-8 z-10 animate-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Demande Enregistrée !</h3>
            <p className="text-sm text-slate-600 max-w-xs mx-auto">
              Marhba bik sur LocalHub Tunisie. Notre équipe de curation va vérifier les informations de <strong>{formData.studioName}</strong> et vous contactera au {formData.phone || formData.email} sous 24h.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs"
            >
              Fermer la fenêtre
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-purple-700 font-bold text-xs uppercase tracking-wider">
              <Store className="w-4 h-4" />
              <span>Portail Artisans Tunisiens</span>
            </div>
            
            <div>
              <h3 className="text-2xl font-black text-slate-900">Ouvrez Votre Atelier en Ligne</h3>
              <p className="text-xs text-slate-500 mt-1">
                Faites rayonner votre savoir-faire tunisien auprès de clients passionnés.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom de l'Atelier / Marque</label>
                <input
                  type="text"
                  required
                  placeholder="ex : Atelier Fekhar Nabeul"
                  value={formData.studioName}
                  onChange={(e) => setFormData({ ...formData, studioName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom & Prénom de l'Artisan</label>
                <input
                  type="text"
                  required
                  placeholder="ex : Mohamed Ben Salah"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Spécialité Artisanale</label>
                  <select
                    value={formData.craftType}
                    onChange={(e) => setFormData({ ...formData, craftType: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                  >
                    <option>Poterie & Céramique de Nabeul</option>
                    <option>Poterie de Sejnane</option>
                    <option>Tissage & Margoum (Djerba/Kairouan)</option>
                    <option>Bijouterie & Argent Berbère</option>
                    <option>Distillation & Eaux Florales (Zhar)</option>
                    <option>Cuivre & Déco Médina</option>
                    <option>Saveurs du Terroir & Miel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gouvernorat / Région</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                  >
                    <option>Nabeul & Cap Bon</option>
                    <option>Tunis & Grand Tunis</option>
                    <option>Djerba & Médenine</option>
                    <option>Zaghouan & Béja</option>
                    <option>Sousse & Monastir</option>
                    <option>Sfax</option>
                    <option>Bizerte</option>
                    <option>Autre gouvernorat</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Numéro de Téléphone (TN)</label>
                  <input
                    type="tel"
                    required
                    placeholder="+216 98 123 456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Professionnel</label>
                  <input
                    type="email"
                    required
                    placeholder="artisan@atelier.tn"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm shadow-md shadow-purple-600/30 transition-all"
              >
                Envoyer ma Candidature Artisan
              </button>
              <p className="text-[10px] text-slate-400 text-center mt-2">
                En soumettant ce formulaire, vous rejoignez la charte de qualité de l'artisanat tunisien.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
