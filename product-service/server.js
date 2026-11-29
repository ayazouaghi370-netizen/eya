import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.PRODUCT_SERVICE_PORT || 3003;
const STOCK_SERVICE_URL = process.env.STOCK_SERVICE_URL || 'http://localhost:3005';

app.use(cors());
app.use(express.json());

// In-Memory Categories
const initialCategories = [
  {
    id: 'all',
    name: 'Tous les Produits',
    icon: 'Sparkles',
    count: 148,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'ceramique',
    name: 'Céramique & Poterie Nabeul',
    icon: 'Coffee',
    count: 36,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'distillerie',
    name: 'Distillation, Zhar & Huiles',
    icon: 'Flower2',
    count: 28,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'bijoux',
    name: 'Bijoux Berbères & Argent 925',
    icon: 'Gem',
    count: 42,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'tissage',
    name: 'Margoum & Tissage Artisanal',
    icon: 'Shirt',
    count: 24,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'terroir',
    name: 'Miels & Saveurs du Terroir',
    icon: 'Cookie',
    count: 31,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'decoration',
    name: 'Cuivre & Déco Artisanale',
    icon: 'Home',
    count: 39,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80'
  }
];

// In-Memory Products Database
const initialProducts = [
  {
    id: 'p-1',
    storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    title: 'Service à Café & Dripper en Céramique de Nabeul',
    price: 48.00,
    originalPrice: 65.00,
    discount: '-26%',
    rating: 4.9,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    category: 'ceramique',
    vendor: {
      id: 'vendor-1',
      name: 'Atelier Fekhar Nabeul',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      badge: 'Artisan Certifié',
      location: 'Nabeul - Cité des Potiers'
    },
    inStock: true,
    isArtisanChoice: true,
    isBestSeller: true,
    description: 'Ensemble filtre à café et tasse artisanale en terre cuite de Nabeul émaillée aux reflets lavande. Fait main selon la tradition potière tunisienne.',
    features: ['Émail sans plomb garanti alimentaire', 'Passe au lave-vaisselle', 'Tourné à la main par nos artisans de Nabeul', 'Design contemporain et authentique'],
    tags: ['Nabeul', 'Poterie', 'Céramique', 'Fait main']
  },
  {
    id: 'p-2',
    storeId: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
    title: 'Distillation Pure Fleur d\'Oranger (Zhar) & Lavande Bio',
    price: 24.50,
    originalPrice: 32.00,
    discount: '-23%',
    rating: 4.95,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    category: 'distillerie',
    vendor: {
      id: 'vendor-4',
      name: 'Distillerie Zhar & Aromates',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      badge: '100% Naturel & Bio',
      location: 'Zaghouan'
    },
    inStock: true,
    isArtisanChoice: false,
    isBestSeller: true,
    description: 'Eau florale distillée à l\'alambic en cuivre traditionnel dans la région de Zaghouan. Idéale pour les pâtisseries traditionnelles, tisanes et soins apaisants.',
    features: ['Distillation à la vapeur d\'eau de source', 'Sans parfum de synthèse ni conservateur', 'Flacon en verre teinté ambré (100ml)', 'Récolte artisanale à Zaghouan'],
    tags: ['Zhar', 'Zaghouan', 'Terroir', 'Bio']
  },
  {
    id: 'p-3',
    storeId: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
    title: 'Bague Berbère Solstice Argent 925 & Améthyste Brute',
    price: 89.00,
    originalPrice: 115.00,
    discount: '-22%',
    rating: 5.0,
    reviewsCount: 62,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    category: 'bijoux',
    vendor: {
      id: 'vendor-3',
      name: 'Fadaa El Fodha & Bijoux',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      badge: 'Maître Orfèvre',
      location: 'Médina de Tunis'
    },
    inStock: true,
    isArtisanChoice: true,
    isBestSeller: false,
    description: 'Véritable pierre d\'améthyste violette sertie à la main sur une monture ciselée en argent massif 925. Gravure inspirée des motifs berbères traditionnels.',
    features: ['Argent massif 925 poinçonné', 'Pierre d\'améthyste naturelle non traitée', 'Taille de bague ajustable', 'Livrée dans sa pochette en velours'],
    tags: ['Argent 925', 'Médina', 'Berbère', 'Bijoux']
  },
  {
    id: 'p-4',
    storeId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    title: 'Plaid & Jeté de Lit Traditionnel Tissé en Laine (Djerba)',
    price: 76.00,
    originalPrice: 95.00,
    discount: '-20%',
    rating: 4.88,
    reviewsCount: 81,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    category: 'tissage',
    vendor: {
      id: 'vendor-2',
      name: 'Dar El Margoum & Fouta',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      badge: 'Patrimoine Vivant',
      location: 'Djerba - Houmt Souk'
    },
    inStock: true,
    isArtisanChoice: false,
    isBestSeller: true,
    description: 'Tissé main sur des métiers à tisser traditionnels djerbiens. Laine douce naturelle et coton respirant orné de franges faites main.',
    features: ['Dimensions généreuses 200x150 cm', 'Laine naturelle non allergène', 'Teintures végétales écologiques', 'Chaleur et douceur authentique'],
    tags: ['Djerba', 'Laine', 'Tissage', 'Klim']
  },
  {
    id: 'p-5',
    storeId: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
    title: 'Bougie Parfumée Jasmin de Sidi Bou Saïd & Ambre',
    price: 28.00,
    originalPrice: 35.00,
    discount: '-20%',
    rating: 4.91,
    reviewsCount: 145,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    category: 'decoration',
    vendor: {
      id: 'vendor-4',
      name: 'Distillerie Zhar & Aromates',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      badge: '100% Naturel & Bio',
      location: 'Sidi Bou Saïd'
    },
    inStock: true,
    isArtisanChoice: false,
    isBestSeller: false,
    description: 'Coulée à la main avec de la cire végétale pure et infusée aux extraits de jasmin de Sidi Bou Saïd, d\'ambre et de lavande.',
    features: ['50 heures de diffusion continue', 'Mèche en bois naturel crépitant', 'Pot en verre dépoli réutilisable', 'Parfum authentique de Tunisie'],
    tags: ['Jasmin', 'Sidi Bou Said', 'Bougie', 'Ambre']
  },
  {
    id: 'p-6',
    storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    title: 'Cache-Pot Céramique Lavande & Motifs Berbères (Sejnane)',
    price: 34.00,
    originalPrice: 45.00,
    discount: '-24%',
    rating: 4.85,
    reviewsCount: 77,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    category: 'ceramique',
    vendor: {
      id: 'vendor-1',
      name: 'Atelier Fekhar Nabeul',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      badge: 'Artisan Certifié',
      location: 'Nabeul & Sejnane'
    },
    inStock: true,
    isArtisanChoice: true,
    isBestSeller: false,
    description: 'Inspiré du savoir-faire ancestral des potières de Sejnane (Patrimoine UNESCO) et sublimé par une glaçure lavande satinée avec soucoupe.',
    features: ['Diamètre 18 cm avec trou de drainage', 'Argile rouge locale cuite au four traditionnel', 'Finition satinée résistante', 'Livré avec soucoupe assortie'],
    tags: ['Sejnane', 'Poterie', 'Plantes', 'Déco']
  },
  {
    id: 'p-7',
    storeId: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
    title: 'Miel Sauvage de Thym & Lavande des Montagnes (Testour)',
    price: 32.00,
    originalPrice: 40.00,
    discount: '-20%',
    rating: 4.97,
    reviewsCount: 203,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    category: 'terroir',
    vendor: {
      id: 'vendor-4',
      name: 'Distillerie Zhar & Aromates',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      badge: '100% Naturel & Bio',
      location: 'Zaghouan & Testour'
    },
    inStock: true,
    isArtisanChoice: false,
    isBestSeller: true,
    description: 'Miel cru récolté dans les ruchers traditionnels sur les hauteurs de Testour et Zaghouan. Saveur boisée et florale intense.',
    features: ['100% pur miel non pasteurisé (450g)', 'Riche en antioxydants et enzymes naturelles', 'Cuillère à miel en bois d\'olivier offerte', 'Récolte artisanale contrôlée'],
    tags: ['Miel', 'Testour', 'Terroir', 'Bio']
  },
  {
    id: 'p-8',
    storeId: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
    title: 'Pendentif Khomsa Artisanale Ciselée en Argent 925',
    price: 68.00,
    originalPrice: 85.00,
    discount: '-20%',
    rating: 4.89,
    reviewsCount: 53,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    category: 'bijoux',
    vendor: {
      id: 'vendor-3',
      name: 'Fadaa El Fodha & Bijoux',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      badge: 'Maître Orfèvre',
      location: 'Médina de Tunis'
    },
    inStock: true,
    isArtisanChoice: true,
    isBestSeller: false,
    description: 'Symbole emblématique de protection tunisien, khomsa finement gravée au burin par les maîtres orfèvres du Souk El Fekka à la Médina.',
    features: ['Argent 925 garanti avec certificat', 'Chaîne réglable 45-50 cm comprise', 'Travail de filigrane d\'une grande finesse', 'Poinçon officiel de garantie'],
    tags: ['Khomsa', 'Argent', 'Médina', 'Tradition']
  }
];

const categoriesCollection = createCollection('categories', initialCategories);
const categoriesDb = categoriesCollection.raw;

const productsCollection = createCollection('products', initialProducts);
let productsDb = productsCollection.raw;

// Health Check
app.get('/health', (req, res) => {
  res.json({ service: 'product-service', status: 'UP', port: PORT, productsCount: productsDb.length });
});

// 1. GET ALL CATEGORIES
app.get('/api/categories', (req, res) => {
  res.json(categoriesDb);
});

// 2. GET PRODUCTS WITH FILTERS & SEARCH
app.get('/api/products', (req, res) => {
  const { category, search, storeId, sort } = req.query;

  let results = [...productsDb];

  if (category && category !== 'all') {
    results = results.filter(p => p.category === category);
  }

  if (storeId) {
    results = results.filter(p => p.storeId === storeId);
  }

  if (search) {
    const q = search.toLowerCase().trim();
    results = results.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.vendor.name.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  if (sort === 'price-low') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    results.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    results.sort((a, b) => b.rating - a.rating);
  }

  res.json(results);
});

// 3. GET PRODUCT BY ID
app.get('/api/products/:id', (req, res) => {
  const product = productsDb.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Produit introuvable' });
  }
  res.json(product);
});

// 4. GET PRODUCTS FOR A SPECIFIC STORE
app.get('/api/products/store/:storeId', (req, res) => {
  const storeProducts = productsDb.filter(p => p.storeId === req.params.storeId);
  res.json(storeProducts);
});

// 5. CREATE PRODUCT (Seller / Artisan)
app.post('/api/products', async (req, res) => {
  try {
    const { title, price, category, description, image, storeId, vendorName, vendorLocation, initialStock = 10 } = req.body;

    if (!title || !price || !category) {
      return res.status(400).json({ error: 'Titre, prix et catégorie sont obligatoires' });
    }

    const newProduct = {
      id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      storeId: storeId || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      title,
      price: parseFloat(price),
      originalPrice: req.body.originalPrice ? parseFloat(req.body.originalPrice) : null,
      discount: req.body.discount || null,
      rating: 5.0,
      reviewsCount: 0,
      image: image || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      category,
      vendor: {
        id: storeId || 'vendor-custom',
        name: vendorName || 'Atelier Artisanal',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        badge: 'Artisan Certifié',
        location: vendorLocation || 'Tunisie'
      },
      inStock: true,
      isArtisanChoice: false,
      isBestSeller: false,
      description: description || 'Création artisanale tunisienne de qualité supérieure.',
      features: req.body.features || ['Fait main en Tunisie', 'Matières premières locales'],
      tags: req.body.tags || ['Artisanat', 'Tunisie']
    };

    productsDb.unshift(newProduct);
    productsCollection.save();

    // Call Stock Service to initialize inventory for this new product! (Inter-Service REST call)
    try {
      await fetch(`${STOCK_SERVICE_URL}/api/stock/${newProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: initialStock })
      });
    } catch (stockErr) {
      console.warn('[Product -> Stock] Failed to init stock in Stock Service:', stockErr.message);
    }

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du produit', details: error.message });
  }
});

// 6. UPDATE PRODUCT
app.put('/api/products/:id', (req, res) => {
  const index = productsDb.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Produit introuvable' });
  }

  productsDb[index] = {
    ...productsDb[index],
    ...req.body,
    price: req.body.price !== undefined ? parseFloat(req.body.price) : productsDb[index].price
  };
  productsCollection.save();

  res.json(productsDb[index]);
});

// 7. DELETE PRODUCT
app.delete('/api/products/:id', (req, res) => {
  const initialLength = productsDb.length;
  productsDb = productsDb.filter(p => p.id !== req.params.id);
  productsCollection.raw = productsDb;
  productsCollection.save();

  if (productsDb.length === initialLength) {
    return res.status(404).json({ error: 'Produit introuvable' });
  }

  res.json({ message: 'Produit supprimé avec succès' });
});

app.listen(PORT, () => {
  console.log(`[Product Service] Running on port ${PORT}`);
});
