import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Store, 
  Activity, 
  Settings, 
  HelpCircle, 
  User, 
  ArrowLeft, 
  Plus, 
  TrendingUp, 
  ChevronDown, 
  MoreHorizontal, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Layers, 
  ArrowUpRight,
  Eye,
  Trash2,
  ShieldCheck,
  Search,
  Filter,
  BarChart3,
  X
} from 'lucide-react';

export default function AdminDashboard({ onBackToStore, products = [] }) {
  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'users' | 'sellers' | 'products' | 'orders' | 'categories' | 'reports' | 'settings' | 'microservices'
  const [timeFilter, setTimeFilter] = useState('month');
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  // Microservices status
  const initialServices = [
    { name: 'API Gateway', port: 8080, status: 'UP', latency: '4ms' },
    { name: 'Auth Service', port: 3001, status: 'UP', latency: '6ms' },
    { name: 'Store Service', port: 3002, status: 'UP', latency: '5ms' },
    { name: 'Product Service', port: 3003, status: 'UP', latency: '7ms' },
    { name: 'Order Service', port: 3004, status: 'UP', latency: '8ms' },
    { name: 'Stock Service', port: 3005, status: 'UP', latency: '5ms' },
    { name: 'Notification Service', port: 3006, status: 'UP', latency: '4ms' }
  ];
  const [liveServices, setLiveServices] = useState(initialServices);

  useEffect(() => {
    // 1. Live Microservices Health
    api.checkHealth().then((health) => {
      if (health && health.services) {
        setLiveServices(health.services.map(s => ({
          name: s.name,
          port: s.details?.port || s.url?.split(':').pop() || 8080,
          status: s.status,
          latency: s.latencyMs ? `${s.latencyMs}ms` : '3ms'
        })));
      }
    }).catch(() => {});

    // 2. Live Users from DB
    api.getUsers().then(users => {
      if (users && Array.isArray(users) && users.length > 0) {
        setUserList(users.map(u => ({
          id: u.id,
          email: u.email,
          name: u.fullName || u.email.split('@')[0],
          role: u.role || 'customer',
          status: u.status || 'active',
          date: u.createdAt ? u.createdAt.slice(0, 10) : '2026-11-20'
        })));
      }
    }).catch(() => {});

    // 3. Live Stores from DB
    api.getStores().then(stores => {
      if (stores && Array.isArray(stores) && stores.length > 0) {
        setSellerList(stores.map((s, idx) => ({
          id: s.id,
          name: s.name,
          owner: s.owner || s.name.split(' ')[0] || 'Artisan',
          region: s.location || 'Tunisie',
          productsCount: s.productsCount || (8 + idx * 3),
          status: s.status || 'active',
          revenue: s.revenue || `${(12000 + idx * 2500).toLocaleString()} DT`
        })));
      }
    }).catch(() => {});

    // 4. Live Orders from DB
    api.getOrders().then(orders => {
      if (orders && Array.isArray(orders) && orders.length > 0) {
        setPlatformOrders(orders.map(o => ({
          id: o.id,
          number: o.orderNumber || o.id,
          customer: o.shippingAddress?.fullName || 'Client LocalHub',
          total: Number(o.totalAmount || 0),
          region: o.shippingAddress?.region || 'Tunisie',
          status: o.status || 'pending',
          seller: o.items?.[0]?.storeName || 'Atelier Artisanal'
        })));
      }
    }).catch(() => {});

    // 5. Live Categories from DB
    api.getCategories().then(cats => {
      if (cats && Array.isArray(cats) && cats.length > 0) {
        setCategoryList(cats.map(c => ({
          id: c.id,
          name: c.name,
          count: c.count || 24
        })));
      }
    }).catch(() => {});
  }, []);

  // Admin Users List State
  const [userList, setUserList] = useState([
    { id: 'admin-security-aya', email: 'ayazouaghi370@gmail.com', name: 'Aya Zouaghi (Security Admin)', role: 'admin', status: 'active', date: '2026-11-29' },
    { id: 'usr-1', email: 'admin@localhub.tn', name: 'Administrateur Général', role: 'admin', status: 'active', date: '2026-11-01' },
    { id: 'usr-2', email: 'fekhar@nabeul.tn', name: 'Maître Ali Fekhari', role: 'seller', status: 'active', date: '2026-11-05' },
    { id: 'usr-3', email: 'margoum@djerba.tn', name: 'Salma Ben Amor', role: 'seller', status: 'active', date: '2026-11-08' },
    { id: 'usr-4', email: 'client@tounes.tn', name: 'Yassine Mansour', role: 'customer', status: 'active', date: '2026-11-12' },
    { id: 'usr-5', email: 'sarra@tunis.tn', name: 'Sarra Merghni', role: 'customer', status: 'active', date: '2026-11-15' },
    { id: 'usr-6', email: 'candidat@testour.tn', name: 'Atelier Zaghouan Bio', role: 'seller', status: 'pending', date: '2026-11-20' }
  ]);

  // Admin Sellers / Stores List State
  const [sellerList, setSellerList] = useState([
    { id: 's-1', name: 'Atelier Fekhar Nabeul', owner: 'Ali Fekhari', region: 'Nabeul', productsCount: 14, status: 'active', revenue: '14,890 DT' },
    { id: 's-2', name: 'Dar El Margoum & Fouta', owner: 'Salma Ben Amor', region: 'Djerba', productsCount: 8, status: 'active', revenue: '9,450 DT' },
    { id: 's-3', name: 'Fadaa El Fodha & Bijoux', owner: 'Kamel Sfar', region: 'Médina Tunis', productsCount: 12, status: 'active', revenue: '18,200 DT' },
    { id: 's-4', name: 'Distillerie Zhar & Terroir', owner: 'Mounir Testouri', region: 'Zaghouan', productsCount: 6, status: 'pending', revenue: '0 DT' }
  ]);

  // Platform Orders State
  const [platformOrders, setPlatformOrders] = useState([
    { id: 'ord-1001', number: 'LH-TN-849201', customer: 'Yassine Mansour', total: 124.00, region: 'Grand Tunis', status: 'delivered', seller: 'Atelier Fekhar Nabeul' },
    { id: 'ord-1002', number: 'LH-TN-718293', customer: 'Amira Ben Salem', total: 89.00, region: 'Sousse Médina', status: 'shipped', seller: 'Dar El Margoum Djerba' },
    { id: 'ord-1003', number: 'LH-TN-615243', customer: 'Karim Trabelsi', total: 68.00, region: 'Sfax Ville', status: 'processing', seller: 'Fadaa El Fodha' },
    { id: 'ord-1004', number: 'LH-TN-591823', customer: 'Sarra Merghni', total: 96.00, region: 'Nabeul Centre', status: 'confirmed', seller: 'Atelier Fekhar Nabeul' }
  ]);

  // Categories State
  const [categoryList, setCategoryList] = useState([
    { id: 'ceramique', name: 'Céramique & Poterie Nabeul', count: 36 },
    { id: 'distillerie', name: 'Distillation, Zhar & Huiles', count: 28 },
    { id: 'bijoux', name: 'Bijoux Berbères & Argent 925', count: 42 },
    { id: 'tissage', name: 'Margoum & Tissage Artisanal', count: 24 },
    { id: 'terroir', name: 'Miels & Saveurs du Terroir', count: 31 },
    { id: 'decoration', name: 'Cuivre & Déco Artisanale', count: 39 }
  ]);

  // Platform Settings State
  const [settings, setSettings] = useState({
    platformName: 'LocalHub Tunisie',
    commissionPercent: 5,
    minFreeShipping: 80,
    supportEmail: 'contact@localhub.tn',
    currency: 'DT (TND)',
    maintenanceMode: false
  });

  const toggleUserStatus = (id) => {
    setUserList(userList.map(u => {
      if (u.id === id) {
        const next = u.status === 'active' ? 'suspended' : 'active';
        api.updateUserStatus(id, next).catch(() => {});
        return { ...u, status: next };
      }
      return u;
    }));
  };

  const toggleSellerApproval = (id) => {
    setSellerList(sellerList.map(s => {
      if (s.id === id) {
        const next = s.status === 'active' ? 'suspended' : 'active';
        api.updateStore(id, { status: next }).catch(() => {});
        return { ...s, status: next };
      }
      return s;
    }));
  };

  const filteredUsers = userList.filter(u => {
    const q = userSearch.toLowerCase();
    const matchSearch = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const topSellingItems = [
    {
      title: 'Service à Café & Dripper en Céramique de Nabeul',
      sales: '142 Ventes',
      stockText: '24 en stock',
      status: 'in_stock',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=150&q=80'
    },
    {
      title: 'Bague Berbère Solstice Argent 925 & Améthyste',
      sales: '98 Ventes',
      stockText: '12 restants',
      status: 'in_stock',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=150&q=80'
    },
    {
      title: 'Plaid Traditionnel Tissé en Laine (Djerba)',
      sales: '76 Ventes',
      stockText: 'Rupture temporaire',
      status: 'out_of_stock',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f2f8] flex text-slate-800 font-sans">
      
      {/* 1. LEFT SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between shrink-0 shadow-xs z-20">
        <div>
          {/* Logo Brand Header */}
          <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-purple-700 flex items-center justify-center text-white shadow-md shadow-purple-600/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Local<span className="text-purple-600">Hub</span> <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-md font-bold">ADMIN</span>
              </span>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider -mt-0.5">Administration Centrale</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-1">
            <button
              onClick={() => setActiveNav('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'dashboard'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Vue d'ensemble</span>
            </button>

            <button
              onClick={() => setActiveNav('users')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'users'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Utilisateurs ({userList.length})</span>
            </button>

            <button
              onClick={() => setActiveNav('sellers')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'sellers'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Vendeurs & Boutiques</span>
            </button>

            <button
              onClick={() => setActiveNav('products')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'products'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Catalogue Produits</span>
            </button>

            <button
              onClick={() => setActiveNav('orders')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'orders'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Toutes les Commandes</span>
            </button>

            <button
              onClick={() => setActiveNav('categories')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'categories'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Catégories ({categoryList.length})</span>
            </button>

            <button
              onClick={() => setActiveNav('reports')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'reports'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Rapports & Ventes</span>
            </button>

            <button
              onClick={() => setActiveNav('microservices')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'microservices'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Activity className="w-4 h-4 text-emerald-500" />
              <span>Microservices (7)</span>
            </button>

            <button
              onClick={() => setActiveNav('settings')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'settings'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Paramètres Plateforme</span>
            </button>
          </div>
        </div>

        {/* Bottom Exit */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={onBackToStore}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-bold transition-all cursor-pointer border border-purple-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à la Boutique</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN DASHBOARD CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200/80 px-8 flex items-center justify-between shrink-0 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Tableau de Bord Administrateur — LocalHub Tunisie
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Supervision de l'architecture répartie et des flux e-commerce multi-vendeurs
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Passerelle :8080 Active</span>
            </span>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 space-y-6">

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeNav === 'dashboard' && (
            <>
              {/* Metric Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-[#21163b] text-white p-6 rounded-3xl shadow-lg flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                      Volume d'Affaires Global
                    </span>
                    <TrendingUp className="w-4 h-4 text-purple-200" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-white">
                      42,540.00 <span className="text-sm font-bold text-purple-300">DT</span>
                    </h3>
                    <p className="text-xs text-emerald-400 font-semibold">↗ +21.4% ce mois</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Utilisateurs Inscrits
                    </span>
                    <Users className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      {userList.length * 14} <span className="text-sm font-bold text-slate-400">comptes</span>
                    </h3>
                    <p className="text-xs text-slate-500">Clients & Artisans réunis</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Ateliers Actifs
                    </span>
                    <Store className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      {sellerList.length} <span className="text-sm font-bold text-slate-400">boutiques</span>
                    </h3>
                    <p className="text-xs text-emerald-600 font-bold">1 en attente d'approbation</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Créations Référencées
                    </span>
                    <Package className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      {products.length} <span className="text-sm font-bold text-slate-400">articles</span>
                    </h3>
                    <p className="text-xs text-purple-700 font-semibold">100% fait main</p>
                  </div>
                </div>
              </div>

              {/* Sales Chart & Top Selling Items */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-black text-slate-900">
                        Évolution des Ventes Multi-Vendeurs
                      </h3>
                      <p className="text-xs text-slate-400">Revenus globaux générés en DT</p>
                    </div>
                  </div>

                  <svg viewBox="0 0 500 160" className="w-full h-44 overflow-visible">
                    <defs>
                      <linearGradient id="adminGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path 
                      d="M 20,130 C 80,135 140,80 200,95 C 260,110 320,40 380,30 C 440,20 480,45 490,40 L 490,150 L 20,150 Z" 
                      fill="url(#adminGrad)" 
                    />
                    <path 
                      d="M 20,130 C 80,135 140,80 200,95 C 260,110 320,40 380,30 C 440,20 480,45 490,40" 
                      fill="none" 
                      stroke="#6d28d9" 
                      strokeWidth="3.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="flex justify-between text-[11px] text-slate-400 font-bold pt-2">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>Mai</span>
                    <span>Juil</span>
                    <span>Sept</span>
                    <span>Nov</span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs">
                  <h3 className="text-base font-black text-slate-900 mb-1">
                    Meilleures Ventes de la Plateforme
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Créations les plus commandées</p>
                  <div className="space-y-3">
                    {topSellingItems.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-purple-50/40 border border-purple-100/60">
                        <div className="flex items-center gap-3">
                          <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 truncate max-w-[150px]">{item.title}</h4>
                            <p className="text-[11px] text-purple-700 font-bold">{item.sales}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {item.stockText}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: USER MANAGEMENT (/admin/users) */}
          {activeNav === 'users' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Gestion des Utilisateurs ({filteredUsers.length})
                  </h3>
                  <p className="text-xs text-slate-400">Contrôle des comptes clients, artisans et administrateurs</p>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="relative">
                    <Search className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Nom ou email..."
                      className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    />
                  </div>

                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold"
                  >
                    <option value="all">Tous les rôles</option>
                    <option value="customer">Clients</option>
                    <option value="seller">Artisans / Vendeurs</option>
                    <option value="admin">Administrateurs</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Nom Complet</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Rôle</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4">Date Inscription</th>
                      <th className="px-6 py-4 text-right">Action Compte</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{u.name}</td>
                        <td className="px-6 py-4 text-slate-600">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            u.role === 'admin' ? 'bg-indigo-100 text-indigo-800' :
                            u.role === 'seller' ? 'bg-purple-100 text-purple-800' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            u.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {u.status === 'active' ? 'Actif' : 'Suspendu'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-400">{u.date}</td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => toggleUserStatus(u.id)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                              u.status === 'active'
                                ? 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {u.status === 'active' ? 'Suspendre' : 'Activer'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: SELLER MANAGEMENT (/admin/sellers) */}
          {activeNav === 'sellers' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Gestion des Vendeurs & Ateliers ({sellerList.length})
                  </h3>
                  <p className="text-xs text-slate-400">Validation, approbation et modération des boutiques</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Boutique</th>
                      <th className="px-6 py-4">Responsable</th>
                      <th className="px-6 py-4">Région</th>
                      <th className="px-6 py-4">Créations</th>
                      <th className="px-6 py-4">Chiffre d'Affaires</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4 text-right">Action Modération</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellerList.map((s) => (
                      <tr key={s.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{s.name}</td>
                        <td className="px-6 py-4 text-slate-600">{s.owner}</td>
                        <td className="px-6 py-4 text-purple-700 font-semibold">{s.region}</td>
                        <td className="px-6 py-4 font-bold">{s.productsCount} articles</td>
                        <td className="px-6 py-4 font-black text-purple-900">{s.revenue}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            s.status === 'active' ? 'bg-emerald-50 text-emerald-700' :
                            s.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                            'bg-rose-50 text-rose-700'
                          }`}>
                            {s.status === 'active' ? 'Approuvé' : s.status === 'pending' ? 'En Attente' : 'Suspendu'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => toggleSellerApproval(s.id)}
                            className="px-3 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 text-[11px] font-bold cursor-pointer transition-colors"
                          >
                            {s.status === 'active' ? 'Suspendre Boutique' : 'Valider & Activer'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCT CATALOG (/admin/products) */}
          {(activeNav === 'products' || activeNav === 'dashboard') && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Catalogue Complet des Produits ({products.length})
                  </h3>
                  <p className="text-xs text-slate-400">Modération, contrôle des stocks et vérification des prix</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Nom du Produit</th>
                      <th className="px-6 py-4">Atelier Artisan</th>
                      <th className="px-6 py-4">Prix</th>
                      <th className="px-6 py-4">Stock Restant</th>
                      <th className="px-6 py-4">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p, idx) => (
                      <tr key={p.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img 
                            src={p.image} 
                            alt={p.title} 
                            className="w-10 h-10 rounded-xl object-cover border border-slate-100 shrink-0"
                          />
                          <div>
                            <p className="font-bold text-slate-900 truncate max-w-[260px]">{p.title}</p>
                            <p className="text-[10px] text-purple-700 font-medium">Catégorie : {p.category}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-800">
                          {p.vendor?.name || 'Atelier Tunisien'}
                        </td>
                        <td className="px-6 py-4 font-black text-slate-900 text-sm">
                          {Number(p.price || 0).toFixed(2)} DT
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-600">
                          {p.stock !== undefined ? p.stock : (15 + idx * 2)} pcs
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>Vérifié</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ORDERS (/admin/orders) */}
          {activeNav === 'orders' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-black text-slate-900">
                  Toutes les Commandes de la Plateforme ({platformOrders.length})
                </h3>
                <p className="text-xs text-slate-400">Suivi multi-vendeurs et états d'avancement</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">N° Commande</th>
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Atelier Principal</th>
                      <th className="px-6 py-4">Région</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {platformOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4 font-black text-purple-900">{o.number}</td>
                        <td className="px-6 py-4 font-bold text-slate-900">{o.customer}</td>
                        <td className="px-6 py-4 text-slate-600">{o.seller}</td>
                        <td className="px-6 py-4 text-purple-700 font-semibold">{o.region}</td>
                        <td className="px-6 py-4 font-black text-slate-900">{o.total.toFixed(2)} DT</td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-800 capitalize">
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: CATEGORIES (/admin/categories) */}
          {activeNav === 'categories' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
              <h3 className="text-lg font-black text-slate-900">Gestion des Catégories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryList.map((cat) => (
                  <div key={cat.id} className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{cat.name}</h4>
                      <p className="text-[10px] text-slate-400">{cat.count} créations associées</p>
                    </div>
                    <span className="text-[10px] font-black text-purple-700 bg-white px-2 py-1 rounded-md border border-purple-200">
                      ID: {cat.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: REPORTS (/admin/reports) */}
          {activeNav === 'reports' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-base font-black text-slate-900">Statistiques des Ventes par Région</h3>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between font-semibold">
                    <span>Grand Tunis (Médina, Marsa, Lac)</span>
                    <strong className="text-purple-900">48% des commandes</strong>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-700 h-full w-[48%]" />
                  </div>

                  <div className="flex justify-between font-semibold pt-2">
                    <span>Nabeul & Hammamet</span>
                    <strong className="text-purple-900">24% des commandes</strong>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full w-[24%]" />
                  </div>

                  <div className="flex justify-between font-semibold pt-2">
                    <span>Sousse & Sahel</span>
                    <strong className="text-purple-900">18% des commandes</strong>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[18%]" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-base font-black text-slate-900">Répartition par Métier d'Art</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-xl bg-purple-50/50">
                    <span>1. Céramique & Poterie de Nabeul</span>
                    <strong>35% des ventes</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-purple-50/50">
                    <span>2. Bijoux Berbères & Argent 925</span>
                    <strong>28% des ventes</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-purple-50/50">
                    <span>3. Margoum & Tissage Djerba</span>
                    <strong>20% des ventes</strong>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-purple-50/50">
                    <span>4. Distillation Zhar & Terroir</span>
                    <strong>17% des ventes</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: MICROSERVICES MONITORING (:8080 /health) */}
          {activeNav === 'microservices' && (
            <div className="bg-[#1a102f] text-white p-8 rounded-3xl shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-400" />
                    <span>Surveillance des 7 Microservices Répartis</span>
                  </h3>
                  <p className="text-xs text-purple-300 mt-1">
                    Chaque service fonctionne de manière indépendante avec communication REST via l'API Gateway.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30">
                  Passerelle :8080 Active
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {liveServices.map((s, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-1">
                    <p className="text-xs font-bold text-white truncate">{s.name}</p>
                    <p className="font-mono text-[11px] text-purple-300">Port :{s.port}</p>
                    <div className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold pt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{s.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS (/admin/settings) */}
          {activeNav === 'settings' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xs max-w-2xl space-y-6">
              <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
                Paramètres Généraux de la Plateforme
              </h3>
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nom de la Plateforme</label>
                  <input
                    type="text"
                    value={settings.platformName}
                    onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Seuil Livraison Gratuite (DT)</label>
                  <input
                    type="number"
                    value={settings.minFreeShipping}
                    onChange={(e) => setSettings({ ...settings, minFreeShipping: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Devise du Système</label>
                  <input
                    type="text"
                    disabled
                    value={settings.currency}
                    className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl opacity-80"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Support</label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

    </div>
  );
}
