import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Layers, 
  Settings, 
  ArrowLeft, 
  Plus, 
  TrendingUp, 
  ChevronDown, 
  MoreHorizontal, 
  Sparkles, 
  Eye, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  X,
  Store,
  Star,
  Clock,
  MapPin,
  Phone,
  Mail,
  Edit,
  Save,
  Truck
} from 'lucide-react';

export default function SellerDashboard({ 
  user, 
  products = [], 
  onBackToStore, 
  onAddProduct, 
  onDeleteProduct, 
  onUpdateStock, 
  onQuickView 
}) {
  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'store' | 'products' | 'orders' | 'stock' | 'reviews'
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStore, setEditingStore] = useState(false);
  const [storeSavedMessage, setStoreSavedMessage] = useState(false);

  // Store Management Form State
  const [storeDetails, setStoreDetails] = useState({
    name: user?.storeName || 'Atelier Fekhar Nabeul',
    category: 'Céramique & Poterie Artisanale',
    location: 'Nabeul - Cité des Potiers',
    phone: '+216 72 200 100',
    email: user?.email || 'fekhar@nabeul.tn',
    bio: 'Poterie tournée à la main et céramiques émaillées aux nuances lavande et bleu de Nabeul selon les méthodes ancestrales.',
    banner: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    avatar: user?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  });

  const [newProduct, setNewProduct] = useState({
    title: '',
    price: '',
    category: 'ceramique',
    description: '',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    stock: 15
  });

  // Mock Orders belonging to this Seller
  const [sellerOrders, setSellerOrders] = useState([
    {
      id: 'ord-1001',
      orderNumber: 'LH-TN-849201',
      customerName: 'Yassine Mansour',
      customerPhone: '+216 98 123 456',
      region: 'Grand Tunis (La Marsa)',
      productTitle: 'Service à Café & Dripper Céramique Nabeul',
      quantity: 1,
      totalAmount: 48.00,
      status: 'shipped', // 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered'
      createdAt: '2026-11-20T14:30:00Z'
    },
    {
      id: 'ord-1004',
      orderNumber: 'LH-TN-591823',
      customerName: 'Sarra Merghni',
      customerPhone: '+216 22 456 789',
      region: 'Nabeul Centre',
      productTitle: 'Vase Céramique Lavande Traditionnel',
      quantity: 2,
      totalAmount: 96.00,
      status: 'processing',
      createdAt: '2026-11-25T11:15:00Z'
    },
    {
      id: 'ord-1005',
      orderNumber: 'LH-TN-419208',
      customerName: 'Karim Trabelsi',
      customerPhone: '+216 50 112 233',
      region: 'Sousse Médina',
      productTitle: 'Coupe à Fruits Émaillée Main',
      quantity: 1,
      totalAmount: 52.00,
      status: 'pending',
      createdAt: '2026-11-28T16:45:00Z'
    }
  ]);

  // Mock Reviews for this Seller
  const sellerReviews = [
    {
      id: 1,
      author: 'Yassine Mansour',
      product: 'Service à Café & Dripper Céramique Nabeul',
      rating: 5,
      comment: 'Finitions irréprochables, l\'émail lavande est superbe. Emballage anti-casse très professionnel.',
      date: '2026-11-22'
    },
    {
      id: 2,
      author: 'Amira Ben Salem',
      product: 'Cache-Pot Céramique Berbère',
      rating: 5,
      comment: 'Authentique poterie tournée à la main, ravie de mon achat.',
      date: '2026-11-24'
    },
    {
      id: 3,
      author: 'Mohamed Anis Khemir',
      product: 'Plat à Couscous Décoratif',
      rating: 4,
      comment: 'Très belle pièce traditionnelle. Délai de livraison respecté en 48h à Sousse.',
      date: '2026-11-27'
    }
  ];

  // Synchronize orders and store profile with backend & database
  useEffect(() => {
    api.getOrders().then(orders => {
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sellerName = user?.storeName || storeDetails.name;
        const matching = orders.filter(o => 
          o.sellerId === user?.id || 
          o.storeId === user?.storeId || 
          o.items?.some(i => i.storeName === sellerName || i.storeId === user?.storeId)
        );
        if (matching.length > 0) {
          setSellerOrders(matching.map(o => ({
            id: o.id,
            orderNumber: o.orderNumber || o.id,
            customerName: o.shippingAddress?.fullName || 'Client LocalHub',
            customerPhone: o.shippingAddress?.phone || '+216 98 000 000',
            region: o.shippingAddress?.region || 'Tunisie',
            productTitle: o.items?.[0]?.title || 'Création Artisanale',
            quantity: o.items?.[0]?.quantity || 1,
            totalAmount: Number(o.totalAmount || 0),
            status: o.status || 'pending',
            createdAt: o.createdAt || new Date().toISOString()
          })));
        }
      }
    }).catch(() => {});

    if (user?.storeId || user?.id) {
      api.getStores().then(stores => {
        if (stores && Array.isArray(stores)) {
          const myStore = stores.find(s => s.id === user?.storeId || s.sellerId === user?.id || s.name === user?.storeName);
          if (myStore) {
            setStoreDetails(prev => ({
              ...prev,
              name: myStore.name || prev.name,
              category: myStore.category || prev.category,
              location: myStore.location || prev.location,
              bio: myStore.bio || prev.bio,
              banner: myStore.banner || prev.banner,
              avatar: myStore.avatar || prev.avatar
            }));
          }
        }
      }).catch(() => {});
    }
  }, [user]);

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setSellerOrders(sellerOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    api.updateOrderStatus(orderId, newStatus).catch(() => {});
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.price) return;

    onAddProduct({
      ...newProduct,
      price: parseFloat(newProduct.price),
      storeName: storeDetails.name,
      vendorName: storeDetails.name,
      vendorLocation: storeDetails.location
    });

    setShowAddModal(false);
    setNewProduct({
      title: '',
      price: '',
      category: 'ceramique',
      description: '',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
      stock: 15
    });
  };

  const handleSaveStore = (e) => {
    e.preventDefault();
    setEditingStore(false);
    setStoreSavedMessage(true);
    setTimeout(() => setStoreSavedMessage(false), 3000);

    const storeId = user?.storeId || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
    api.updateStore(storeId, storeDetails).catch(() => {});
  };

  const topSellingItems = [
    {
      title: 'Service à Café & Dripper en Céramique de Nabeul',
      sales: '142 Ventes',
      stockText: '24 en stock',
      status: 'in_stock',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=150&q=80'
    },
    {
      title: 'Cache-Pot Céramique Lavande & Motifs Berbères (Sejnane)',
      sales: '87 Ventes',
      stockText: '10 restants',
      status: 'in_stock',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f2f8] flex text-slate-800 font-sans">
      
      {/* 1. LEFT SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between shrink-0 shadow-xs z-20">
        <div>
          {/* Brand Header */}
          <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-purple-700 flex items-center justify-center text-white shadow-md shadow-purple-600/30">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Local<span className="text-purple-600">Hub</span> <span className="text-[10px] bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded-md font-bold">SELLER</span>
              </span>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider -mt-0.5">Portail Artisan</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-1.5">
            <button
              onClick={() => setActiveNav('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'dashboard'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Vue d'ensemble</span>
            </button>

            <button
              onClick={() => setActiveNav('store')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'store'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Ma Boutique</span>
            </button>

            <button
              onClick={() => setActiveNav('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'products'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Gestion Produits</span>
            </button>

            <button
              onClick={() => setActiveNav('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'orders'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Commandes ({sellerOrders.length})</span>
            </button>

            <button
              onClick={() => setActiveNav('stock')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'stock'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Layers className="w-4 h-4 text-emerald-500" />
              <span>Inventaire & Stock</span>
            </button>

            <button
              onClick={() => setActiveNav('reviews')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                activeNav === 'reviews'
                  ? 'bg-purple-900 text-white shadow-md shadow-purple-900/25'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-950'
              }`}
            >
              <Star className="w-4 h-4 text-amber-400" />
              <span>Avis Clients ({sellerReviews.length})</span>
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
              Tableau de Bord Vendeur — {storeDetails.name}
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Espace de gestion des ventes artisanales en Dinars Tunisiens (DT)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 pl-3 pr-4 py-2 rounded-2xl bg-slate-50 border border-slate-200/70">
              <img 
                src={storeDetails.avatar} 
                alt="Seller" 
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-purple-600/30"
              />
              <div className="text-left hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-tight">{user?.fullName || 'Maître Artisan'}</p>
                <p className="text-[10px] text-slate-400 font-medium leading-tight">{user?.email || 'artisan@tounes.tn'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 space-y-6">

          {/* TAB 1: OVERVIEW / DASHBOARD */}
          {activeNav === 'dashboard' && (
            <>
              {/* Metric Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-[#21163b] text-white p-6 rounded-3xl shadow-lg flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-purple-200 uppercase tracking-wider">
                      Ventes Totales
                    </span>
                    <ShoppingBag className="w-4 h-4 text-purple-200" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-white">
                      14,890.00 <span className="text-sm font-bold text-purple-300">DT</span>
                    </h3>
                    <p className="text-xs text-emerald-400 font-semibold">↗ +18.4% ce mois</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Commandes
                    </span>
                    <Package className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      {sellerOrders.length + 42} <span className="text-sm font-bold text-slate-400">reçues</span>
                    </h3>
                    <p className="text-xs text-slate-500">3 en attente de préparation</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Créations en Rayon
                    </span>
                    <Store className="w-4 h-4 text-purple-700" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      {products.length} <span className="text-sm font-bold text-slate-400">produits</span>
                    </h3>
                    <p className="text-xs text-emerald-600 font-bold">100% actifs</p>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Note Moyenne
                    </span>
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight text-slate-900">
                      4.96 <span className="text-sm font-bold text-slate-400">/ 5.0</span>
                    </h3>
                    <p className="text-xs text-purple-700 font-semibold">342 avis certifiés</p>
                  </div>
                </div>
              </div>

              {/* Sales Chart & Top Selling Items */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs">
                  <h3 className="text-base font-black text-slate-900 mb-1">
                    Courbe des Ventes de l'Atelier
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Revenus mensuels générés en DT</p>
                  
                  <svg viewBox="0 0 500 160" className="w-full h-44 overflow-visible">
                    <defs>
                      <linearGradient id="sellerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path 
                      d="M 20,135 C 80,120 140,90 200,95 C 260,105 320,50 380,35 C 440,25 480,45 490,40 L 490,150 L 20,150 Z" 
                      fill="url(#sellerGrad)" 
                    />
                    <path 
                      d="M 20,135 C 80,120 140,90 200,95 C 260,105 320,50 380,35 C 440,25 480,45 490,40" 
                      fill="none" 
                      stroke="#7c3aed" 
                      strokeWidth="3.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="flex justify-between text-[11px] text-slate-400 font-bold pt-2">
                    <span>Juin</span>
                    <span>Juil</span>
                    <span>Août</span>
                    <span>Sept</span>
                    <span>Oct</span>
                    <span>Nov</span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xs">
                  <h3 className="text-base font-black text-slate-900 mb-1">
                    Articles les Plus Demandés
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Pièces de poterie les plus vendues</p>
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

          {/* TAB 2: STORE MANAGEMENT (/seller/store) */}
          {activeNav === 'store' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xs max-w-4xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Gestion de la Boutique Artisanale</h2>
                  <p className="text-xs text-slate-400">Informations publiques affichées sur votre page d'atelier</p>
                </div>
                <button
                  onClick={() => setEditingStore(!editingStore)}
                  className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit className="w-4 h-4" />
                  <span>{editingStore ? 'Annuler' : 'Modifier les infos'}</span>
                </button>
              </div>

              {storeSavedMessage && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Informations de l'atelier enregistrées avec succès !</span>
                </div>
              )}

              <form onSubmit={handleSaveStore} className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden h-40 bg-purple-900">
                  <img src={storeDetails.banner} alt="banner" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-xs text-white font-bold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                      Bannière de l'Atelier
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nom de la Boutique</label>
                    <input
                      type="text"
                      disabled={!editingStore}
                      value={storeDetails.name}
                      onChange={(e) => setStoreDetails({ ...storeDetails, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none disabled:opacity-70"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Spécialité Artisanale</label>
                    <input
                      type="text"
                      disabled={!editingStore}
                      value={storeDetails.category}
                      onChange={(e) => setStoreDetails({ ...storeDetails, category: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none disabled:opacity-70"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Localisation / Région</label>
                    <input
                      type="text"
                      disabled={!editingStore}
                      value={storeDetails.location}
                      onChange={(e) => setStoreDetails({ ...storeDetails, location: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none disabled:opacity-70"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone Professionnel</label>
                    <input
                      type="text"
                      disabled={!editingStore}
                      value={storeDetails.phone}
                      onChange={(e) => setStoreDetails({ ...storeDetails, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none disabled:opacity-70"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Présentation & Histoire de l'Atelier</label>
                    <textarea
                      rows={3}
                      disabled={!editingStore}
                      value={storeDetails.bio}
                      onChange={(e) => setStoreDetails({ ...storeDetails, bio: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none disabled:opacity-70"
                    />
                  </div>
                </div>

                {editingStore && (
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-purple-900 text-white font-bold text-xs flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Enregistrer les modifications</span>
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}

          {/* TAB 3: PRODUCT MANAGEMENT (/seller/products) */}
          {(activeNav === 'products' || activeNav === 'dashboard') && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Gestion des Produits du Catalogue ({products.length})
                  </h3>
                  <p className="text-xs text-slate-400">Ajout, modification, suppression et suivi des stocks</p>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-900 hover:bg-purple-950 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter une Création</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Nom de la Création</th>
                      <th className="px-6 py-4">Prix (DT)</th>
                      <th className="px-6 py-4">Stock</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4 text-right">Actions</th>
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
                        <td className="px-6 py-4 font-black text-slate-900 text-sm">
                          {Number(p.price || 0).toFixed(2)} DT
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-600">
                          {p.stock !== undefined ? p.stock : 15} unités
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>En Vente</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-1">
                          {onQuickView && (
                            <button
                              onClick={() => onQuickView(p)}
                              className="p-1.5 text-slate-400 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                              title="Aperçu client"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Supprimer du catalogue"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS MANAGEMENT (/seller/orders) */}
          {activeNav === 'orders' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-black text-slate-900">
                  Commandes Assignées à l'Atelier ({sellerOrders.length})
                </h3>
                <p className="text-xs text-slate-400">
                  Suivi de préparation, confirmation et expédition des commandes clients.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">N° Commande</th>
                      <th className="px-6 py-4">Client & Adresse</th>
                      <th className="px-6 py-4">Article</th>
                      <th className="px-6 py-4">Montant</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4 text-right">Mettre à Jour</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sellerOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-purple-50/30 transition-colors">
                        <td className="px-6 py-4 font-black text-purple-900">
                          {o.orderNumber}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{o.customerName}</p>
                          <p className="text-[11px] text-slate-500">{o.customerPhone}</p>
                          <p className="text-[10px] text-purple-700 font-semibold">{o.region}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-slate-800">{o.quantity}x {o.productTitle}</span>
                        </td>
                        <td className="px-6 py-4 font-black text-slate-900">
                          {o.totalAmount.toFixed(2)} DT
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold text-[10px] ${
                            o.status === 'delivered' ? 'bg-emerald-50 text-emerald-700' :
                            o.status === 'shipped' ? 'bg-blue-50 text-blue-700' :
                            o.status === 'processing' ? 'bg-amber-50 text-amber-700' :
                            'bg-purple-50 text-purple-700'
                          }`}>
                            <span className="capitalize">{o.status}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-1">
                          {o.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'confirmed')}
                              className="px-2.5 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-800 font-bold text-[11px] transition-colors"
                            >
                              Confirmer
                            </button>
                          )}
                          {o.status === 'confirmed' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'processing')}
                              className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold text-[11px] transition-colors"
                            >
                              Préparer
                            </button>
                          )}
                          {o.status === 'processing' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(o.id, 'shipped')}
                              className="px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold text-[11px] transition-colors"
                            >
                              Expédier
                            </button>
                          )}
                          {o.status === 'shipped' && (
                            <span className="text-[11px] text-slate-400 font-semibold">En transit</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: INVENTORY & STOCK (/seller/inventory) */}
          {activeNav === 'stock' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Contrôle des Stocks & Inventaires (Stock Service)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Ajustez les quantités physiques et évitez les ruptures de stock
                  </p>
                </div>
                <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-bold">
                  Synchronisé avec Stock Service (:3005)
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Produit</th>
                      <th className="px-6 py-4">Stock Actuel</th>
                      <th className="px-6 py-4">Seuil d'Alerte</th>
                      <th className="px-6 py-4">Alerte Rupture</th>
                      <th className="px-6 py-4 text-right">Ajuster Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p, idx) => {
                      const qty = p.stock !== undefined ? p.stock : (12 + idx * 3);
                      const isLow = qty <= 5;
                      return (
                        <tr key={p.id} className="hover:bg-purple-50/30 transition-colors">
                          <td className="px-6 py-4 font-bold text-slate-900">
                            {p.title}
                          </td>
                          <td className="px-6 py-4 font-black text-sm text-slate-800">
                            {qty} pièces
                          </td>
                          <td className="px-6 py-4 text-slate-500">
                            5 pièces
                          </td>
                          <td className="px-6 py-4">
                            {isLow ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                                <AlertCircle className="w-3 h-3" />
                                <span>Stock Faible</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Optimal</span>
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button
                              onClick={() => onUpdateStock && onUpdateStock(p.id, -1)}
                              className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                            >
                              -
                            </button>
                            <button
                              onClick={() => onUpdateStock && onUpdateStock(p.id, 5)}
                              className="px-3 py-1 rounded-lg bg-purple-100 hover:bg-purple-200 text-purple-900 font-bold text-xs cursor-pointer"
                            >
                              +5 unités
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: REVIEWS (/seller/reviews) */}
          {activeNav === 'reviews' && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xs space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-black text-slate-900">
                  Avis et Évaluations Clients sur l'Atelier
                </h3>
                <p className="text-xs text-slate-400">
                  Consultez les commentaires laissés par les clients ayant acheté vos créations
                </p>
              </div>

              <div className="space-y-4">
                {sellerReviews.map((r) => (
                  <div key={r.id} className="p-5 rounded-2xl bg-purple-50/40 border border-purple-100/70 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{r.author}</span>
                        <span className="text-[10px] text-slate-400">• {r.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-purple-800 font-bold">Produit : {r.product}</p>
                    <p className="text-xs text-slate-600 italic">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Modal: Ajouter un produit */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xl font-black text-slate-900">Publier une Nouvelle Création</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Titre de la création</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Vase en Céramique Bleue de Nabeul"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Prix (DT)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    placeholder="45.00"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Catégorie</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="ceramique">Céramique & Poterie</option>
                    <option value="distillerie">Distillation & Zhar</option>
                    <option value="bijoux">Bijoux & Argent 925</option>
                    <option value="tissage">Margoum & Tissage</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description artisanale</label>
                <textarea
                  rows="3"
                  placeholder="Détails sur les matières premières et le savoir-faire..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-900 hover:bg-purple-950 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Enregistrer et Mettre en Rayon
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
