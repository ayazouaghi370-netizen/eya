import React, { useState } from 'react';
import { api } from '../services/api';
import { X, Lock, Mail, User, Phone, Sparkles, ShieldCheck, ArrowRight, Store } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    role: 'customer'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let resUser;
      let token;

      if (isRegister) {
        if (formData.password.length < 6) {
          setError('Le mot de passe doit comporter au moins 6 caractères');
          setLoading(false);
          return;
        }

        try {
          const res = await api.register({
            email: formData.email,
            password: formData.password,
            fullName: formData.fullName,
            phone: formData.phone,
            role: formData.role
          });
          if (res && res.user) {
            resUser = res.user;
            token = res.token;
          }
        } catch (err) {
          // Si le backend répond avec une erreur métier (ex: email déjà existant)
          if (err.message && !err.message.includes('Failed to fetch') && !err.message.includes('NetworkError')) {
            setError(err.message);
            setLoading(false);
            return;
          }
          console.warn('[Auth Gateway Offline Fallback]', err.message);
        }
      } else {
        try {
          const res = await api.login(formData.email, formData.password);
          if (res && res.user) {
            resUser = res.user;
            token = res.token;
          }
        } catch (err) {
          if (err.message && !err.message.includes('Failed to fetch') && !err.message.includes('NetworkError')) {
            setError(err.message);
            setLoading(false);
            return;
          }
          console.warn('[Auth Gateway Offline Fallback]', err.message);
        }
      }

      // If backend responded, use the real user & token
      if (resUser) {
        localStorage.setItem('localhub_user', JSON.stringify(resUser));
        localStorage.setItem('localhub_token', token || 'jwt_session_token');
        onLoginSuccess(resUser);
        onClose();
        return;
      }

      // Demo authentication simulation (works immediately online and offline)
      const user = {
        id: `usr-${Date.now()}`,
        email: formData.email,
        fullName: formData.fullName || formData.email.split('@')[0],
        role: formData.role,
        phone: formData.phone || '+216 98 000 000',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
      };

      localStorage.setItem('localhub_user', JSON.stringify(user));
      localStorage.setItem('localhub_token', 'demo_jwt_token_tounes_2026');

      onLoginSuccess(user);
      onClose();
    } catch (err) {
      setError(err.message || 'Erreur lors de l\'authentification');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (role) => {
    let demoUser = {
      id: '33333333-3333-3333-3333-333333333333',
      email: 'client@tounes.tn',
      fullName: 'Yassine Mansour (Client)',
      role: 'customer',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    };

    if (role === 'seller') {
      demoUser = {
        id: '22222222-2222-2222-2222-222222222221',
        email: 'fekhar@nabeul.tn',
        fullName: 'Maître Ali Fekhari (Artisan)',
        role: 'seller',
        storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        storeName: 'Atelier Fekhar Nabeul',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      };
    } else if (role === 'admin') {
      demoUser = {
        id: '11111111-1111-1111-1111-111111111111',
        email: 'admin@localhub.tn',
        fullName: 'Admin LocalHub Tunisie',
        role: 'admin',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      };
    } else if (role === 'security-admin') {
      demoUser = {
        id: 'admin-security-aya',
        email: 'ayazouaghi370@gmail.com',
        fullName: 'Aya Zouaghi (Security Admin)',
        role: 'admin',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
      };
    }

    localStorage.setItem('localhub_user', JSON.stringify(demoUser));
    localStorage.setItem('localhub_token', 'demo_jwt_token_tounes_2026');
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm animate-in fade-in"
      />

      <div className="relative bg-white rounded-3xl shadow-2xl border border-purple-100 max-w-md w-full p-8 z-10 animate-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 mx-auto flex items-center justify-center mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">
            {isRegister ? 'Créer un Compte LocalHub' : 'Espace Utilisateur'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {isRegister ? 'Rejoignez la communauté de l\'artisanat tunisien' : 'Connectez-vous pour suivre vos commandes et favoris'}
          </p>
        </div>

        {/* Quick Demo Switcher (Crucial for university presentation) */}
        <div className="p-3 mb-5 bg-purple-50/80 rounded-2xl border border-purple-200/70">
          <p className="text-[10px] font-bold uppercase tracking-wider text-purple-700 mb-2 text-center">
            ⚡ Accès Démo Rapide (Évaluation & Soutenance) :
          </p>
          <div className="grid grid-cols-4 gap-1.5">
            <button
              onClick={() => handleQuickDemo('customer')}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-slate-700 hover:text-purple-900 transition-colors shadow-xs"
            >
              Client
            </button>
            <button
              onClick={() => handleQuickDemo('seller')}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors shadow-xs"
            >
              Artisan
            </button>
            <button
              onClick={() => handleQuickDemo('admin')}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-purple-100 border border-purple-200 text-xs font-bold text-indigo-700 hover:text-indigo-900 transition-colors shadow-xs"
            >
              Admin
            </button>
            <button
              onClick={() => handleQuickDemo('security-admin')}
              className="px-1.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 text-white text-[11px] font-bold shadow-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
              title="Aya Zouaghi (Security Admin)"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-purple-200" />
              <span>Aya (Sec)</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs border border-rose-200">
            {error}
          </div>
        )}

        {!isRegister && (
          <div className="flex items-center justify-between gap-1 text-[11px] bg-purple-50/60 p-2.5 rounded-xl border border-purple-100 mb-3 flex-wrap">
            <span className="font-semibold text-slate-500">Pré-remplir :</span>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, email: 'ayazouaghi370@gmail.com', password: 'Ayouta#' })}
              className="px-2 py-1 bg-purple-100 hover:bg-purple-200 rounded-lg text-purple-900 font-black border border-purple-300 cursor-pointer transition-colors"
            >
              👑 Aya (Sec Admin)
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, email: 'client@tounes.tn', password: 'password123' })}
              className="px-2 py-1 bg-white hover:bg-purple-100 rounded-lg text-slate-700 font-bold border border-purple-200 cursor-pointer transition-colors"
            >
              Client
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, email: 'fekhar@nabeul.tn', password: 'password123' })}
              className="px-2 py-1 bg-white hover:bg-purple-100 rounded-lg text-purple-700 font-bold border border-purple-200 cursor-pointer transition-colors"
            >
              Artisan
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {isRegister && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom Complet</label>
                <div className="relative">
                  <User className="w-4 h-4 text-purple-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="ex: Yassine Mansour"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Type de Compte</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
                >
                  <option value="customer">Client (Acheter des créations)</option>
                  <option value="seller">Artisan / Vendeur (Vendre mes créations)</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Adresse Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-purple-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="votre.email@domaine.tn"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Mot de Passe</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-purple-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 focus:outline-none focus:border-purple-600 font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm shadow-md shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
          >
            <span>{isRegister ? 'S\'inscrire' : 'Se Connecter'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-xs text-purple-700 hover:text-purple-950 font-bold underline"
          >
            {isRegister
              ? 'Vous avez déjà un compte ? Connectez-vous'
              : 'Pas encore de compte ? Inscrivez-vous gratuitement'}
          </button>
        </div>
      </div>
    </div>
  );
}
