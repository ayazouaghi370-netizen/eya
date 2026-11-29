import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  ShoppingBag, 
  Heart, 
  Store, 
  Menu, 
  X, 
  ChevronDown, 
  User, 
  LogOut, 
  ShieldCheck, 
  Package, 
  Bell, 
  Layers, 
  ShoppingBasket
} from 'lucide-react';

export default function Navbar({ 
  currentView = 'home',
  onNavigate,
  cartCount = 0, 
  wishlistCount = 0, 
  onOpenCart, 
  searchQuery, 
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  onOpenVendorModal,
  currentUser,
  onOpenAuthModal,
  onOpenOrdersModal,
  onOpenSellerDashboard,
  onOpenAdminDashboard,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const locations = [
    'Toute la Tunisie',
    'Grand Tunis (Médina, Marsa, Lac)',
    'Nabeul & Hammamet',
    'Sousse & Sahel',
    'Sfax & Centre',
    'Djerba & Sud Tunisien',
    'Bizerte & Nord'
  ];

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'shop', label: 'Boutique' },
    { id: 'categories', label: 'Catégories' },
    { id: 'stores', label: 'Boutiques & Ateliers' }
  ];

  const handleLinkClick = (viewId) => {
    if (onNavigate) {
      onNavigate(viewId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-nav border-b border-purple-100/80 shadow-xs transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-purple-800 via-indigo-900 to-purple-900 text-white text-xs py-2 px-4 text-center font-medium tracking-wide">
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span>Foire de l'Artisanat Tunisien : </span>
          <span className="text-purple-200">Profitez de 15% de réduction avec le code</span>
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-white font-bold tracking-wider">TOUNES15</span>
          <span className="text-purple-300 hidden sm:inline">| Livraison partout en Tunisie (DT)</span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Navbar Bar */}
        <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6 shrink-0">
            <button 
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 group cursor-pointer text-left"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-700 via-purple-600 to-lavender-400 p-0.5 shadow-md shadow-purple-500/25 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-700 group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-purple-950 via-purple-800 to-purple-600 bg-clip-text text-transparent">
                  Local<span className="text-purple-600">Hub</span> <span className="text-xs font-black text-purple-700 uppercase bg-purple-100 px-1.5 py-0.5 rounded-md ml-0.5">TN</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-purple-600 -mt-1">
                  Artisanat de Tunisie
                </span>
              </div>
            </button>

            {/* Tunisian Location selector */}
            <div className="relative hidden xl:block">
              <button 
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100/70 border border-purple-200/60 text-xs text-purple-900 font-medium transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                <span className="truncate max-w-[140px]">{selectedLocation}</span>
                <ChevronDown className="w-3.5 h-3.5 text-purple-500" />
              </button>

              {locationDropdownOpen && (
                <div className="absolute left-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-purple-100 py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Région de Livraison
                  </div>
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setLocationDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium hover:bg-purple-50 hover:text-purple-700 flex items-center justify-between transition-colors ${
                        selectedLocation === loc ? 'text-purple-700 bg-purple-50/70 font-semibold' : 'text-slate-600'
                      }`}
                    >
                      <span>{loc}</span>
                      {selectedLocation === loc && <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Central Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentView !== 'shop' && currentView !== 'home') {
                    if (onNavigate) onNavigate('shop');
                  }
                }}
                placeholder="Chercher poterie de Nabeul, zhar Zaghouan, argent Médina..."
                className="w-full pl-11 pr-24 py-2.5 text-xs bg-purple-50/50 hover:bg-purple-50/80 focus:bg-white rounded-2xl border border-purple-200/70 focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50 outline-none transition-all placeholder:text-slate-400 text-slate-800"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-20 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <div className="absolute right-2">
                <span className="text-[10px] bg-purple-100 text-purple-700 font-semibold px-2 py-0.5 rounded-lg">
                  Tunisie
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons & Navigation */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Vendor Portal CTA */}
            <button
              onClick={onOpenVendorModal}
              className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-100/60 hover:bg-purple-100 border border-purple-200/80 transition-all cursor-pointer"
            >
              <Store className="w-4 h-4 text-purple-600" />
              <span>Vendre sur LocalHub</span>
            </button>

            {/* Wishlist Button */}
            <button 
              onClick={() => handleLinkClick('wishlist')}
              className={`relative p-2.5 rounded-xl transition-colors cursor-pointer ${
                currentView === 'wishlist'
                  ? 'bg-pink-50 text-pink-600'
                  : 'text-slate-600 hover:text-pink-600 hover:bg-purple-50'
              }`}
              title="Favoris enregistrés"
            >
              <Heart className={`w-5 h-5 ${currentView === 'wishlist' ? 'fill-current' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Notifications Button */}
            <button 
              onClick={() => handleLinkClick('notifications')}
              className={`relative p-2.5 rounded-xl transition-colors cursor-pointer ${
                currentView === 'notifications'
                  ? 'bg-purple-100 text-purple-800'
                  : 'text-slate-600 hover:text-purple-700 hover:bg-purple-50'
              }`}
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-purple-600 ring-2 ring-white" />
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-700 to-lavender-600 hover:from-purple-800 hover:to-lavender-700 text-white font-semibold text-xs shadow-md shadow-purple-600/25 hover:shadow-purple-glow hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Panier</span>
              <span className="w-5 h-5 rounded-full bg-white text-purple-800 text-[11px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* User Profile / Auth Button */}
            <div className="relative">
              {currentUser ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 pr-3 rounded-2xl bg-purple-50 hover:bg-purple-100/80 border border-purple-200 transition-colors cursor-pointer"
                  >
                    <img 
                      src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'} 
                      alt="avatar" 
                      className="w-8 h-8 rounded-xl object-cover ring-1 ring-purple-300"
                    />
                    <div className="text-left hidden sm:block">
                      <p className="text-xs font-bold text-slate-900 leading-tight truncate max-w-[100px]">{currentUser.fullName}</p>
                      <span className="text-[10px] font-extrabold text-purple-700 uppercase">{currentUser.role}</span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-purple-100 py-2 z-50 animate-in fade-in">
                      <div className="px-4 py-2 border-b border-purple-50">
                        <p className="text-xs font-bold text-slate-900 truncate">{currentUser.fullName}</p>
                        <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      </div>

                      <button
                        onClick={() => { handleLinkClick('profile'); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center gap-2 cursor-pointer"
                      >
                        <User className="w-4 h-4 text-purple-600" />
                        <span>Mon Profil</span>
                      </button>

                      <button
                        onClick={() => { handleLinkClick('orders'); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center gap-2 cursor-pointer"
                      >
                        <Package className="w-4 h-4 text-purple-600" />
                        <span>Mes Commandes</span>
                      </button>

                      <button
                        onClick={() => { handleLinkClick('wishlist'); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center gap-2 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 text-pink-500" />
                        <span>Mes Favoris ({wishlistCount})</span>
                      </button>

                      <button
                        onClick={() => { handleLinkClick('notifications'); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center gap-2 cursor-pointer"
                      >
                        <Bell className="w-4 h-4 text-purple-600" />
                        <span>Notifications</span>
                      </button>

                      {['seller', 'admin'].includes(currentUser.role) && (
                        <button
                          onClick={() => { onOpenSellerDashboard(); setUserDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 flex items-center gap-2 cursor-pointer"
                        >
                          <Store className="w-4 h-4 text-purple-600" />
                          <span>Espace Artisan / Vendeur</span>
                        </button>
                      )}

                      {currentUser.role === 'admin' && (
                        <button
                          onClick={() => { onOpenAdminDashboard(); setUserDropdownOpen(false); }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 flex items-center gap-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-indigo-600" />
                          <span>Tableau de Bord Admin</span>
                        </button>
                      )}

                      <div className="border-t border-purple-50 my-1" />

                      <button
                        onClick={() => { onLogout(); setUserDropdownOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        <span>Déconnexion</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onOpenAuthModal}
                  className="px-3.5 py-2.5 rounded-2xl bg-white hover:bg-purple-50 text-purple-900 border border-purple-200 text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <User className="w-4 h-4 text-purple-600" />
                  <span className="hidden sm:inline">Connexion / Inscription</span>
                </button>
              )}
            </div>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-purple-50 md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Links Bar */}
        <nav className="hidden md:flex items-center gap-8 py-2.5 border-t border-purple-100/60 text-xs font-bold">
          {navLinks.map((link) => {
            const isActive = currentView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-purple-800 font-extrabold border-b-2 border-purple-700 -mb-[11px]'
                    : 'text-slate-600 hover:text-purple-700'
                }`}
              >
                <span>{link.label}</span>
                {link.id === 'categories' && <ChevronDown className="w-3 h-3 text-slate-400" />}
              </button>
            );
          })}
        </nav>

        {/* Mobile Search input bar */}
        <div className="pb-3 md:hidden">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3.5 text-purple-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher artisanat tunisien..."
              className="w-full pl-10 pr-10 py-2.5 text-xs bg-purple-50 rounded-xl border border-purple-200 outline-none focus:ring-2 focus:ring-purple-400 text-slate-800"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-purple-100 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs text-purple-800 font-medium pb-2 border-b border-purple-100">
            <MapPin className="w-3.5 h-3.5 text-purple-600" />
            <span>Livraison vers : <strong>{selectedLocation}</strong></span>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between ${
                  currentView === link.id
                    ? 'bg-purple-100 text-purple-900'
                    : 'text-slate-700 hover:bg-purple-50'
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          <div className="border-t border-purple-100 pt-2 space-y-1">
            <button
              onClick={() => handleLinkClick('wishlist')}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 flex items-center justify-between"
            >
              <span>Mes Favoris</span>
              <span className="text-[10px] bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full">{wishlistCount}</span>
            </button>
            <button
              onClick={() => handleLinkClick('notifications')}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-purple-50 flex items-center justify-between"
            >
              <span>Notifications</span>
            </button>
          </div>

          <button
            onClick={() => {
              onOpenVendorModal();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-100 text-purple-800 font-bold text-xs"
          >
            <Store className="w-4 h-4" />
            <span>Ouvrir une boutique artisanale</span>
          </button>
        </div>
      )}
    </header>
  );
}
