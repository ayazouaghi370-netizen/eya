import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Save, 
  LogOut, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  CheckCircle2,
  Package
} from 'lucide-react';

export default function ProfilePage({
  user,
  onUpdateProfile,
  onLogout,
  onViewOrders
}) {
  const [activeTab, setActiveTab] = useState('info'); // 'info' | 'password' | 'addresses'

  // Profile fields state
  const [fullName, setFullName] = useState(user?.fullName || 'Utilisateur LocalHub');
  const [email, setEmail] = useState(user?.email || 'client@tounes.tn');
  const [phone, setPhone] = useState(user?.phone || '+216 98 123 456');
  const [region, setRegion] = useState(user?.region || 'Grand Tunis (Médina, Marsa, Lac)');

  // Password fields state
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Addresses state
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: 'Domicile (Principal)',
      address: '14 Rue des Orangers, La Marsa',
      region: 'Grand Tunis',
      phone: '+216 98 123 456',
      isDefault: true
    },
    {
      id: 2,
      title: 'Bureau / Travail',
      address: 'Centre Urbain Nord, Immeuble Alyssa',
      region: 'Grand Tunis',
      phone: '+216 71 800 900',
      isDefault: false
    }
  ]);
  const [newAddressText, setNewAddressText] = useState('');
  const [newAddressTitle, setNewAddressTitle] = useState('');

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updated = {
      ...user,
      fullName,
      email,
      phone,
      region
    };
    localStorage.setItem('localhub_user', JSON.stringify(updated));
    if (onUpdateProfile) onUpdateProfile(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (newPassword.length < 6) {
      setPasswordError('Le nouveau mot de passe doit comporter au moins 6 caractères');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas');
      return;
    }

    setPasswordSuccess('Mot de passe mis à jour avec succès !');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPasswordSuccess(''), 3500);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddressText || !newAddressTitle) return;
    setAddresses([
      ...addresses,
      {
        id: Date.now(),
        title: newAddressTitle,
        address: newAddressText,
        region,
        phone,
        isDefault: false
      }
    ]);
    setNewAddressTitle('');
    setNewAddressText('');
  };

  const handleDeleteAddress = (id) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Profile Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-lavender-card flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <img
            src={user?.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
            alt="avatar"
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-purple-100 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-slate-900">{fullName}</h1>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                {user?.role || 'Client'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{email}</p>
            <p className="text-xs text-purple-700 font-semibold mt-1">
              Région active : {region}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onViewOrders}
            className="px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 text-xs font-bold flex items-center gap-2 transition-colors"
          >
            <Package className="w-4 h-4 text-purple-600" />
            <span>Mes Commandes</span>
          </button>
          <button
            onClick={onLogout}
            className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-xs font-bold flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-purple-100 pb-4 mb-8">
        <button
          onClick={() => setActiveTab('info')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'info'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
          }`}
        >
          Informations Personnelles
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'password'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
          }`}
        >
          Mot de Passe & Sécurité
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'addresses'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
          }`}
        >
          Adresses de Livraison ({addresses.length})
        </button>
      </div>

      {/* Tab 1: Personal Info */}
      {activeTab === 'info' && (
        <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-slate-900 border-b border-purple-50 pb-3">
            Modifier mes Coordonnées
          </h2>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Vos informations personnelles ont été enregistrées avec succès.</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Nom Complet</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Adresse Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Numéro de Téléphone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+216 -- --- ---"
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Gouvernorat / Région</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400 cursor-pointer font-medium"
              >
                <option value="Grand Tunis (Médina, Marsa, Lac)">Grand Tunis (Médina, Marsa, Lac)</option>
                <option value="Nabeul & Hammamet">Nabeul & Hammamet</option>
                <option value="Sousse & Sahel">Sousse & Sahel</option>
                <option value="Sfax & Centre">Sfax & Centre</option>
                <option value="Djerba & Sud Tunisien">Djerba & Sud Tunisien</option>
                <option value="Bizerte & Nord">Bizerte & Nord</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer les modifications</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Password */}
      {activeTab === 'password' && (
        <form onSubmit={handleChangePassword} className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-6 max-w-xl">
          <h2 className="text-lg font-black text-slate-900 border-b border-purple-50 pb-3">
            Changer le Mot de Passe
          </h2>

          {passwordSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{passwordSuccess}</span>
            </div>
          )}

          {passwordError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-bold">
              {passwordError}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Ancien Mot de Passe</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Nouveau Mot de Passe</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Confirmer le Nouveau Mot de Passe</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none focus:bg-white focus:ring-2 focus:ring-purple-400"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Mettre à jour le mot de passe</span>
          </button>
        </form>
      )}

      {/* Tab 3: Delivery Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-3xl p-6 border border-purple-100 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-slate-900">{addr.title}</span>
                    {addr.isDefault && (
                      <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">
                        Par défaut
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{addr.address}</p>
                  <p className="text-xs text-purple-700 font-semibold mt-1">{addr.region}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{addr.phone}</p>
                </div>

                <div className="pt-3 border-t border-purple-50 flex items-center justify-end">
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Supprimer</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Address Form */}
          <form onSubmit={handleAddAddress} className="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-sm space-y-4">
            <h3 className="font-black text-slate-900 text-sm">Ajouter une nouvelle adresse de livraison</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Nom / Libellé de l'adresse</label>
                <input
                  type="text"
                  placeholder="Ex: Maison de vacances, Bureau..."
                  value={newAddressTitle}
                  onChange={(e) => setNewAddressTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Adresse complète</label>
                <input
                  type="text"
                  placeholder="Rue, numéro, quartier, ville..."
                  value={newAddressText}
                  onChange={(e) => setNewAddressText(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-purple-50/50 rounded-xl border border-purple-200 outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Ajouter cette adresse</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
