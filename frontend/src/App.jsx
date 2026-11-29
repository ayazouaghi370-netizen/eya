import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import FeaturedShops from './components/FeaturedShops';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import VendorBannerCTA from './components/VendorBannerCTA';
import VendorRegisterModal from './components/VendorRegisterModal';
import TrustBadges from './components/TrustBadges';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AuthModal from './components/AuthModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import ShopModal from './components/ShopModal';
import SellerDashboard from './components/SellerDashboard';
import AdminDashboard from './components/AdminDashboard';

// Dedicated Full-Page Views
import ShopPage, { matchesCategory } from './components/ShopPage';
import CategoriesPage from './components/CategoriesPage';
import StoresPage from './components/StoresPage';
import StoreDetailPage from './components/StoreDetailPage';
import ProductDetailPage from './components/ProductDetailPage';
import WishlistPage from './components/WishlistPage';
import ProfilePage from './components/ProfilePage';
import NotificationsPage from './components/NotificationsPage';
import CheckoutPage from './components/CheckoutPage';
import CartPage from './components/CartPage';
import TestimonialsSection from './components/TestimonialsSection';
import PromoBanner from './components/PromoBanner';

import { products as initialProducts, categories, featuredVendors } from './data/mockData';
import { ArrowUpDown, X, AlertCircle, Sparkles, Flame, Award, ShieldAlert, ArrowLeft } from 'lucide-react';
import { api } from './services/api';

// Helper to determine initial view from browser pathname
function parseInitialRoute() {
  const path = window.location.pathname.toLowerCase();
  if (path === '/shop') return { view: 'shop' };
  if (path === '/categories') return { view: 'categories' };
  if (path === '/stores') return { view: 'stores' };
  if (path.startsWith('/store/')) return { view: 'store-details', param: path.replace('/store/', '') };
  if (path.startsWith('/product/')) return { view: 'product', param: path.replace('/product/', '') };
  if (path === '/profile') return { view: 'profile' };
  if (path === '/wishlist') return { view: 'wishlist' };
  if (path === '/cart') return { view: 'cart' };
  if (path === '/checkout') return { view: 'checkout' };
  if (path === '/orders') return { view: 'orders' };
  if (path === '/notifications') return { view: 'notifications' };
  if (path.startsWith('/seller')) return { view: 'seller' };
  if (path.startsWith('/admin')) return { view: 'admin' };
  return { view: 'home' };
}

export default function App() {
  const initialRoute = parseInitialRoute();

  // Navigation State
  const [currentView, setCurrentView] = useState(initialRoute.view);
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.param || null);
  const [selectedStoreObj, setSelectedStoreObj] = useState(null);

  // Search, Filter & Location State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [homeTab, setHomeTab] = useState('all'); // 'all' | 'trending' | 'new' | 'bestsellers'
  const [selectedLocation, setSelectedLocation] = useState('Grand Tunis (Médina, Marsa, Lac)');
  const [selectedVendorFilter, setSelectedVendorFilter] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Dynamic Product State
  const [productsList, setProductsList] = useState(initialProducts);

  // Authenticated User State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('localhub_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Shopping State
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [ordersList, setOrdersList] = useState([
    {
      id: 'ord-1001',
      orderNumber: 'LH-TN-849201',
      createdAt: '2026-11-20T14:30:00Z',
      totalAmount: 124.00,
      status: 'delivered',
      shippingAddress: { region: 'Grand Tunis (La Marsa)' },
      items: [
        { title: 'Service à Café & Dripper Céramique Nabeul', storeName: 'Atelier Fekhar Nabeul', quantity: 1, unitPrice: 48.00 },
        { title: 'Plaid Traditionnel Tissé en Laine (Djerba)', storeName: 'Dar El Margoum & Fouta', quantity: 1, unitPrice: 76.00 }
      ]
    }
  ]);

  // Modals & UI Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedShopModalVendor, setSelectedShopModalVendor] = useState(null);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Toast Notification
  const showToast = (message, type = 'cart') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  };

  // URL Navigation router helper
  const navigate = (view, extra = null) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let newUrl = '/';
    if (view === 'shop') newUrl = '/shop';
    else if (view === 'categories') newUrl = '/categories';
    else if (view === 'stores') newUrl = '/stores';
    else if (view === 'store-details' && extra) {
      newUrl = `/store/${extra.id || extra}`;
      setSelectedStoreObj(extra);
    } else if (view === 'product' && extra) {
      newUrl = `/product/${extra.id || extra}`;
      setSelectedProductId(typeof extra === 'string' ? extra : extra.id);
    } else if (view === 'profile') newUrl = '/profile';
    else if (view === 'wishlist') newUrl = '/wishlist';
    else if (view === 'cart') newUrl = '/cart';
    else if (view === 'checkout') newUrl = '/checkout';
    else if (view === 'orders') newUrl = '/orders';
    else if (view === 'notifications') newUrl = '/notifications';
    else if (view === 'seller') newUrl = '/seller/dashboard';
    else if (view === 'admin') newUrl = '/admin';

    window.history.pushState({ view, extra }, '', newUrl);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = (e) => {
      const route = parseInitialRoute();
      setCurrentView(route.view);
      if (route.param) {
        if (route.view === 'product') setSelectedProductId(route.param);
        if (route.view === 'store-details') {
          const found = featuredVendors.find(v => v.id === route.param || v.name === route.param);
          if (found) setSelectedStoreObj(found);
        }
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Fetch initial data from API Gateway with graceful fallback
  useEffect(() => {
    api.getProducts().then(backendProducts => {
      if (backendProducts && Array.isArray(backendProducts) && backendProducts.length > 0) {
        setProductsList(backendProducts);
      }
    }).catch(err => {
      console.log('[LocalHub Gateway] Utilisation du catalogue local:', err.message);
    });

    api.getOrders().then(backendOrders => {
      if (backendOrders && Array.isArray(backendOrders) && backendOrders.length > 0) {
        setOrdersList(backendOrders);
      }
    }).catch(() => {});
  }, []);

  // Cart Handlers
  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`"${product.title}" ajouté à votre panier`, 'cart');
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product) => {
    setWishlist((prev) => {
      const isExist = prev.includes(product.id);
      if (isExist) {
        showToast(`Retiré des favoris`, 'wishlist');
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Ajouté à vos favoris`, 'wishlist');
        return [...prev, product.id];
      }
    });
  };

  // Seller Dashboard CRUD Handlers
  const handleAddProduct = (newProduct) => {
    const created = {
      id: `p-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      inStock: true,
      isArtisanChoice: true,
      features: ['Création fait main en Tunisie', 'Série limitée'],
      tags: ['Artisanat', 'Tunisie'],
      vendor: {
        id: 'vendor-user',
        name: newProduct.vendorName || 'Atelier Artisanal',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        badge: 'Artisan Certifié',
        location: newProduct.vendorLocation || 'Tunisie'
      },
      ...newProduct
    };

    setProductsList([created, ...productsList]);
    api.createProduct(created).catch(() => {});
    showToast(`Nouvelle création "${created.title}" publiée avec succès !`, 'general');
  };

  const handleDeleteProduct = (productId) => {
    setProductsList(productsList.filter(p => p.id !== productId));
    api.deleteProduct(productId).catch(() => {});
    showToast('Produit retiré du catalogue', 'general');
  };

  const handleCancelOrder = async (orderId) => {
    try {
      await api.updateOrderStatus(orderId, 'cancelled');
    } catch (err) {
      console.warn('[Cancel Order Fallback]', err.message);
    }
    setOrdersList(prev => prev.map(o => (o.id === orderId || o.orderNumber === orderId) ? { ...o, status: 'cancelled' } : o));
    showToast('Commande annulée (Stock restitué en temps réel)', 'general');
  };

  const handleLogout = () => {
    localStorage.removeItem('localhub_user');
    localStorage.removeItem('localhub_token');
    setCurrentUser(null);
    navigate('home');
    showToast('Vous êtes déconnecté', 'general');
  };

  // Filter & Search Logic for Homepage Showcase (Including Trending, New Arrivals, Best Sellers)
  const filteredProducts = useMemo(() => {
    return productsList.filter((product) => {
      const matchesCategoryCheck =
        matchesCategory(product.category, selectedCategory);

      const matchesVendor =
        !selectedVendorFilter || product.vendor?.name === selectedVendorFilter;

      // Sub-tab filter (Trending, New, Best Sellers)
      let matchesTab = true;
      if (homeTab === 'trending') matchesTab = (product.rating >= 4.9 || product.isArtisanChoice);
      else if (homeTab === 'new') matchesTab = (product.id.includes('p-6') || product.id.includes('p-7') || product.id.includes('p-8') || product.id.includes('fashion') || product.id.includes('beauty'));
      else if (homeTab === 'bestsellers') matchesTab = Boolean(product.isBestSeller);

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.vendor?.name?.toLowerCase().includes(query) ||
        product.tags?.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategoryCheck && matchesVendor && matchesTab && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });
  }, [productsList, selectedCategory, selectedVendorFilter, homeTab, searchQuery, sortBy]);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedVendorFilter('');
    setHomeTab('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleExploreShopsScroll = () => {
    navigate('stores');
  };

  // Find active product for details view
  const activeProduct = useMemo(() => {
    if (!selectedProductId) return null;
    return productsList.find(p => p.id === selectedProductId) || null;
  }, [productsList, selectedProductId]);

  // Find active store for store-details view
  const activeStore = useMemo(() => {
    if (selectedStoreObj) return selectedStoreObj;
    return featuredVendors[0];
  }, [selectedStoreObj]);

  // RENDER SELLER DASHBOARD VIEW WITH RBAC ROLE GUARD
  if (currentView === 'seller') {
    if (!currentUser || (currentUser.role !== 'seller' && currentUser.role !== 'admin')) {
      return (
        <div className="min-h-screen bg-[#fcfaff] flex flex-col justify-center items-center p-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4 shadow-sm">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Accès Réservé aux Artisans & Vendeurs</h2>
          <p className="text-xs text-slate-500 max-w-md mb-6 leading-relaxed">
            Cet espace de gestion d'atelier est protégé par le contrôle d'accès basé sur les rôles (RBAC). Vous devez être authentifié avec un compte artisan ou administrateur.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const demoSeller = {
                  id: '22222222-2222-2222-2222-222222222221',
                  email: 'fekhar@nabeul.tn',
                  fullName: 'Maître Ali Fekhari (Artisan)',
                  role: 'seller',
                  storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                  storeName: 'Atelier Fekhar Nabeul',
                  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
                };
                setCurrentUser(demoSeller);
                localStorage.setItem('localhub_user', JSON.stringify(demoSeller));
                showToast('Connecté en tant qu\'Artisan Vendeur', 'general');
              }}
              className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md cursor-pointer transition-all"
            >
              Connexion Démo Vendeur
            </button>
            <button
              onClick={() => navigate('home')}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-all"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      );
    }

    return (
      <>
        <Toast toast={toast} onClose={() => setToast(null)} />
        <SellerDashboard
          user={currentUser}
          products={productsList}
          onBackToStore={() => navigate('home')}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onQuickView={(p) => setQuickViewProduct(p)}
          onUpdateStock={(productId, delta) => {
            showToast(`Stock mis à jour (+${delta})`, 'general');
          }}
        />
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        />
      </>
    );
  }

  // RENDER ADMIN DASHBOARD VIEW WITH RBAC ROLE GUARD
  if (currentView === 'admin') {
    if (!currentUser || currentUser.role !== 'admin') {
      return (
        <div className="min-h-screen bg-[#fcfaff] flex flex-col justify-center items-center p-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4 shadow-sm">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Accès Réservé aux Administrateurs</h2>
          <p className="text-xs text-slate-500 max-w-md mb-6 leading-relaxed">
            Seuls les utilisateurs authentifiés possédant le rôle <code className="bg-purple-100 px-1 py-0.5 rounded text-purple-900 font-bold">admin</code> sont autorisés à accéder à la supervision centrale et à l'infrastructure répartie.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const demoAdmin = {
                  id: '11111111-1111-1111-1111-111111111111',
                  email: 'admin@localhub.tn',
                  fullName: 'Admin LocalHub Tunisie',
                  role: 'admin',
                  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
                };
                setCurrentUser(demoAdmin);
                localStorage.setItem('localhub_user', JSON.stringify(demoAdmin));
                showToast('Connecté en tant qu\'Administrateur Général', 'general');
              }}
              className="px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-xs shadow-md cursor-pointer transition-all"
            >
              Connexion Démo Admin
            </button>
            <button
              onClick={() => navigate('home')}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-all"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      );
    }

    return (
      <>
        <Toast toast={toast} onClose={() => setToast(null)} />
        <AdminDashboard
          onBackToStore={() => navigate('home')}
          products={productsList}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaff]">
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Main Responsive Navbar with Full Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => navigate(view)}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        onOpenVendorModal={() => setIsVendorModalOpen(true)}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenOrdersModal={() => navigate('orders')}
        onOpenSellerDashboard={() => navigate('seller')}
        onOpenAdminDashboard={() => navigate('admin')}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {/* VIEW: SHOP PAGE */}
        {currentView === 'shop' && (
          <ShopPage
            products={productsList}
            categories={categories}
            initialCategory={selectedCategory}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {/* VIEW: CATEGORIES PAGE */}
        {currentView === 'categories' && (
          <CategoriesPage
            onSelectCategory={(catId) => {
              setSelectedCategory(catId);
              navigate('shop');
            }}
            onBackToHome={() => navigate('home')}
          />
        )}

        {/* VIEW: STORES DIRECTORY */}
        {currentView === 'stores' && (
          <StoresPage
            products={productsList}
            onVisitStore={(store) => {
              setSelectedStoreObj(store);
              navigate('store-details', store);
            }}
          />
        )}

        {/* VIEW: STORE DETAILS (/store/:id) */}
        {currentView === 'store-details' && (
          <StoreDetailPage
            store={activeStore}
            products={productsList}
            onBack={() => navigate('stores')}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {/* VIEW: PRODUCT DETAILS (/product/:id) */}
        {currentView === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={productsList}
            onBack={() => navigate('shop')}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
            onVisitStore={(store) => {
              setSelectedStoreObj(store);
              navigate('store-details', store);
            }}
            onSelectProduct={(p) => {
              setSelectedProductId(p.id);
              navigate('product', p);
            }}
          />
        )}

        {/* VIEW: WISHLIST (/wishlist) */}
        {currentView === 'wishlist' && (
          <WishlistPage
            wishlistIds={wishlist}
            products={productsList}
            onRemoveFromWishlist={(id) => setWishlist(wishlist.filter(x => x !== id))}
            onAddToCart={handleAddToCart}
            onClearWishlist={() => setWishlist([])}
            onContinueShopping={() => navigate('shop')}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {/* VIEW: CART FULL PAGE (/cart) */}
        {currentView === 'cart' && (
          <CartPage
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onProceedToCheckout={() => navigate('checkout')}
            onContinueShopping={() => navigate('shop')}
          />
        )}

        {/* VIEW: CHECKOUT (/checkout) */}
        {currentView === 'checkout' && (
          <CheckoutPage
            cartItems={cart}
            currentUser={currentUser}
            onBackToCart={() => navigate('cart')}
            onOrderCompleted={(newOrder) => {
              setOrdersList((prev) => [newOrder, ...prev]);
              setCart([]);
              api.createOrder(newOrder).catch(() => {});
              showToast(`Commande ${newOrder.orderNumber} enregistrée !`, 'general');
            }}
          />
        )}

        {/* VIEW: ORDERS (/orders) */}
        {currentView === 'orders' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between pb-6 border-b border-purple-100 mb-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Suivi de Vos Commandes
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Consultez l'historique et l'avancement en temps réel de vos commandes artisanales.
                </p>
              </div>
              <button
                onClick={() => navigate('shop')}
                className="px-4 py-2 rounded-xl bg-purple-50 text-purple-800 font-bold text-xs hover:bg-purple-100 transition-colors"
              >
                Passer une commande
              </button>
            </div>

            <OrderHistoryModal
              isOpen={true}
              onClose={() => navigate('home')}
              orders={ordersList}
              onCancelOrder={handleCancelOrder}
            />
          </div>
        )}

        {/* VIEW: NOTIFICATIONS (/notifications) */}
        {currentView === 'notifications' && (
          <NotificationsPage
            onBackToHome={() => navigate('home')}
          />
        )}

        {/* VIEW: PROFILE (/profile) */}
        {currentView === 'profile' && (
          <ProfilePage
            user={currentUser}
            onUpdateProfile={(u) => {
              setCurrentUser(u);
              showToast('Profil mis à jour', 'general');
            }}
            onLogout={handleLogout}
            onViewOrders={() => navigate('orders')}
          />
        )}

        {/* VIEW: HOMEPAGE (DEFAULT /) */}
        {currentView === 'home' && (
          <>
            {/* Hero Section */}
            <HeroSection
              onExploreShops={handleExploreShopsScroll}
            />

            {/* Value Highlights & Trust Metrics */}
            <TrustBadges />

            {/* Catalog Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Department Pills */}
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={(catId) => setSelectedCategory(catId)}
              />

              {/* Main Products Header & Filter Bar */}
              <section id="products-section" className="pt-6 pb-16">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-purple-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-black text-slate-900">
                        Créations Artisanales de Tunisie
                      </h2>
                      <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2.5 py-0.5 rounded-full">
                        {filteredProducts.length} pièces
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fabriquées en séries limitées par des maîtres artisans certifiés
                    </p>
                  </div>

                  {/* Sorting & Filter controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white border border-purple-200/80 rounded-2xl px-3 py-2 shadow-xs">
                      <ArrowUpDown className="w-3.5 h-3.5 text-purple-600" />
                      <span className="hidden sm:inline text-slate-400">Trier par :</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-transparent font-bold text-purple-900 focus:outline-none cursor-pointer"
                      >
                        <option value="featured">Sélection Artisan</option>
                        <option value="price-low">Prix : Croissant (DT)</option>
                        <option value="price-high">Prix : Décroissant (DT)</option>
                        <option value="rating">Meilleures Évaluations ★</option>
                      </select>
                    </div>

                    <button
                      onClick={() => navigate('shop')}
                      className="text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3.5 py-2 rounded-2xl border border-purple-200 transition-colors cursor-pointer"
                    >
                      Voir tout le catalogue &rarr;
                    </button>
                  </div>
                </div>

                {/* Sub-Tabs: All | Trending | New Arrivals | Best Sellers */}
                <div className="flex items-center gap-2 pt-5 pb-2 overflow-x-auto">
                  <button
                    onClick={() => setHomeTab('all')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      homeTab === 'all'
                        ? 'bg-purple-900 text-white shadow-sm'
                        : 'bg-white border border-purple-100 text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    Toutes les créations
                  </button>
                  <button
                    onClick={() => setHomeTab('trending')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                      homeTab === 'trending'
                        ? 'bg-purple-900 text-white shadow-sm'
                        : 'bg-white border border-purple-100 text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>Tendances</span>
                  </button>
                  <button
                    onClick={() => setHomeTab('new')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                      homeTab === 'new'
                        ? 'bg-purple-900 text-white shadow-sm'
                        : 'bg-white border border-purple-100 text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                    <span>Nouveautés</span>
                  </button>
                  <button
                    onClick={() => setHomeTab('bestsellers')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                      homeTab === 'bestsellers'
                        ? 'bg-purple-900 text-white shadow-sm'
                        : 'bg-white border border-purple-100 text-slate-600 hover:bg-purple-50'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5 text-pink-500" />
                    <span>Meilleures Ventes</span>
                  </button>
                </div>

                {/* Active Filter Badges */}
                {(selectedCategory !== 'all' || selectedVendorFilter || searchQuery || homeTab !== 'all') && (
                  <div className="flex items-center gap-2 pt-4 flex-wrap">
                    <span className="text-xs text-slate-400 font-medium">Filtres actifs :</span>
                    
                    {selectedCategory !== 'all' && (
                      <span className="inline-flex items-center gap-1 text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                        <span>Catégorie : {categories.find(c => c.id === selectedCategory)?.name || selectedCategory}</span>
                        <button onClick={() => setSelectedCategory('all')} className="hover:text-purple-950 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}

                    {selectedVendorFilter && (
                      <span className="inline-flex items-center gap-1 text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                        <span>Atelier : {selectedVendorFilter}</span>
                        <button onClick={() => setSelectedVendorFilter('')} className="hover:text-purple-950 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}

                    {searchQuery && (
                      <span className="inline-flex items-center gap-1 text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                        <span>Recherche : "{searchQuery}"</span>
                        <button onClick={() => setSearchQuery('')} className="hover:text-purple-950 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}

                    <button
                      onClick={resetFilters}
                      className="text-xs text-purple-600 hover:text-purple-900 underline font-semibold ml-2 cursor-pointer"
                    >
                      Effacer tous les filtres
                    </button>
                  </div>
                )}

                {/* Products Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="py-20 text-center space-y-4 bg-white rounded-3xl border border-purple-100 p-8 mt-6">
                    <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-500 mx-auto flex items-center justify-center">
                      <AlertCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">Aucune création trouvée</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Essayez de modifier vos mots-clés ou sélectionnez une autre catégorie artisanale.
                    </p>
                    <button
                      onClick={resetFilters}
                      className="px-6 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-colors cursor-pointer"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                    {filteredProducts.slice(0, 8).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        onToggleWishlist={handleToggleWishlist}
                        isWishlisted={wishlist.includes(product.id)}
                        onQuickView={(p) => {
                          setSelectedProductId(p.id);
                          navigate('product', p);
                        }}
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Promotional Banner Section */}
            <PromoBanner onShopNow={() => navigate('shop')} />

            {/* Featured Shops / Multi-Vendor Hub */}
            <FeaturedShops
              onVisitShop={(vendor) => {
                setSelectedStoreObj(vendor);
                navigate('store-details', vendor);
              }}
              onSelectVendorFilter={(vendorName) => {
                setSelectedCategory('all');
                setSelectedVendorFilter(vendorName);
                const el = document.getElementById('products-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Customer Testimonials Section */}
            <TestimonialsSection />

            {/* Join as Vendor Banner */}
            <VendorBannerCTA onOpenRegisterModal={() => setIsVendorModalOpen(true)} />
          </>
        )}
      </main>

      {/* Comprehensive Footer */}
      <Footer />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckoutSuccess={(newOrder) => {
          setOrdersList((prev) => [newOrder, ...prev]);
          api.createOrder(newOrder).catch(() => {});
          showToast(`Commande ${newOrder.orderNumber} confirmée avec succès !`, 'general');
        }}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
      />

      {/* Vendor Application Modal */}
      <VendorRegisterModal
        isOpen={isVendorModalOpen}
        onClose={() => setIsVendorModalOpen(false)}
      />

      {/* Auth Modal (Login / Register / Demo Switcher) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Bienvenue, ${user.fullName} (${user.role}) !`, 'general');
        }}
      />

      {/* Dedicated Artisan Shop Modal */}
      <ShopModal
        isOpen={Boolean(selectedShopModalVendor)}
        onClose={() => setSelectedShopModalVendor(null)}
        vendor={selectedShopModalVendor}
        products={productsList}
        onQuickView={(p) => {
          setSelectedShopModalVendor(null);
          setSelectedProductId(p.id);
          navigate('product', p);
        }}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
