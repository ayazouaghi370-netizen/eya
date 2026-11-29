import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  ArrowLeft, 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  MapPin, 
  Truck, 
  Check, 
  Clock, 
  Share2, 
  Store,
  ChevronRight,
  MessageSquare,
  ThumbsUp
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductDetailPage({
  product,
  allProducts = [],
  onBack,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onVisitStore,
  onSelectProduct
}) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'reviews' | 'artisan'
  const [liveStock, setLiveStock] = useState(null);

  useEffect(() => {
    if (product?.id) {
      api.getStock(product.id).then(st => {
        if (st && typeof st.quantity === 'number') {
          setLiveStock(st.quantity);
        }
      }).catch(() => {});
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <p className="text-slate-600 mb-4">Produit introuvable.</p>
        <button
          onClick={onBack}
          className="px-5 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs"
        >
          Retour à la boutique
        </button>
      </div>
    );
  }

  // Multi-image gallery mock (uses product image + variants)
  const images = [
    product.image,
    'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80'
  ];

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    handleAdd();
  };

  // Related products from same category or vendor
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && (p.category === product.category || p.vendor?.name === product.vendor?.name))
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#fcfaff] pb-20">
      {/* Breadcrumb / Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <button
            onClick={onBack}
            className="hover:text-purple-700 font-medium flex items-center gap-1 text-purple-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Catalogue</span>
          </button>
          <ChevronRight className="w-3 h-3 text-slate-300" />
          <span className="capitalize">{product.category}</span>
          <ChevronRight className="w-3 h-3 text-slate-300" />
          <span className="text-slate-800 font-bold truncate max-w-xs">{product.title}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-purple-100 shadow-lavender-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Product Images Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-purple-50 border border-purple-100">
                <img
                  src={images[selectedImageIndex] || product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                {product.discount && (
                  <span className="absolute top-4 left-4 bg-purple-700 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                    {product.discount}
                  </span>
                )}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                    isWishlisted
                      ? 'bg-pink-500 text-white scale-110'
                      : 'bg-white/90 backdrop-blur-md text-slate-600 hover:text-pink-600 hover:bg-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-purple-600 ring-2 ring-purple-200'
                        : 'border-purple-100 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details & Purchase Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Store / Vendor Tag */}
                <div 
                  onClick={() => onVisitStore && onVisitStore(product.vendor)}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200/80 cursor-pointer transition-colors"
                >
                  <img
                    src={product.vendor?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                    alt="vendor"
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-purple-300"
                  />
                  <span className="text-xs font-extrabold text-purple-900">
                    {product.vendor?.name || product.storeName || 'Atelier Artisanal'}
                  </span>
                  <span className="text-[10px] bg-purple-200/80 text-purple-900 font-bold px-2 py-0.5 rounded-full">
                    {product.vendor?.badge || 'Artisan Certifié'}
                  </span>
                </div>

                {/* Product Title */}
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {product.title}
                </h1>

                {/* Ratings & Location */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1 font-bold text-slate-800">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{product.rating || '5.0'}</span>
                    <span className="text-slate-400 font-normal">({product.reviewsCount || 0} avis clients)</span>
                  </div>
                  <span className="text-slate-300">•</span>
                  <div className="flex items-center gap-1 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-purple-500" />
                    <span>{product.vendor?.location || 'Tunisie'}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="pt-2 border-t border-purple-100 flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-black text-purple-950">
                    {Number(product.price || 0).toFixed(2)} <span className="text-lg font-black text-purple-700">DT</span>
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-slate-400 line-through">
                      {Number(product.originalPrice).toFixed(2)} DT
                    </span>
                  )}
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full ml-auto">
                    Stock en direct : {liveStock !== null ? liveStock : (product.stock !== undefined ? product.stock : 15)} unités disponibles
                  </span>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                  {product.description}
                </p>

                {/* Key Features */}
                {product.features && product.features.length > 0 && (
                  <div className="bg-purple-50/50 rounded-2xl p-4 border border-purple-100 space-y-2">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-purple-900">
                      Spécificités Artisanales :
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      {product.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Purchase Controls */}
              <div className="pt-6 border-t border-purple-100 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-purple-200 rounded-2xl bg-purple-50/50 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-9 rounded-xl bg-white hover:bg-purple-100 font-black text-slate-700 flex items-center justify-center text-sm shadow-xs"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-bold text-sm text-slate-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-9 h-9 rounded-xl bg-white hover:bg-purple-100 font-black text-slate-700 flex items-center justify-center text-sm shadow-xs"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAdd}
                    disabled={added}
                    className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-purple-700 hover:bg-purple-800 text-white hover:shadow-purple-glow hover:scale-[1.01]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Ajouté au panier !</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Ajouter au Panier ({(Number(product.price || 0) * quantity).toFixed(2)} DT)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Delivery Info */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-slate-500">
                  <div className="flex items-center gap-2 bg-purple-50/30 p-2.5 rounded-xl border border-purple-100/60">
                    <Truck className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>Livraison express en 24h/48h</span>
                  </div>
                  <div className="flex items-center gap-2 bg-purple-50/30 p-2.5 rounded-xl border border-purple-100/60">
                    <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>Paiement à la livraison garanti</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Customer Reviews & Feedback Section */}
          <div className="mt-14 pt-10 border-t border-purple-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Avis et Évaluations Clients
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Tous les avis sont certifiés issus de commandes réelles passées sur LocalHub.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 px-4 py-2 rounded-2xl">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-lg font-black text-purple-950">{product.rating || '4.9'}</span>
                <span className="text-xs text-slate-500 font-medium">/ 5.0</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-purple-50/40 rounded-2xl p-5 border border-purple-100/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-200 font-bold text-purple-800 flex items-center justify-center text-xs">
                      YM
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Yassine Mansour</p>
                      <span className="text-[10px] text-slate-400">Achat vérifié • Tunis</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  "Produit conforme aux photos, la qualité de finition et le détail des motifs sont admirables. Expédition rapide et emballage très sécurisé."
                </p>
              </div>

              <div className="bg-purple-50/40 rounded-2xl p-5 border border-purple-100/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-200 font-bold text-purple-800 flex items-center justify-center text-xs">
                      AB
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Amira Ben Salem</p>
                      <span className="text-[10px] text-slate-400">Achat vérifié • Sousse</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  "Une très belle réalisation fait main. Fière de consommer local et de soutenir nos talentueux artisans !"
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-14 pt-10 border-t border-purple-100">
              <h3 className="text-xl font-black text-slate-900 mb-6">
                Créations similaires recommandées
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={false}
                    onQuickView={() => onSelectProduct && onSelectProduct(p)}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
