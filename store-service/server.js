import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.STORE_SERVICE_PORT || 3002;

app.use(cors());
app.use(express.json());

// In-Memory store of Tunisian Artisan Workshops
const initialStores = [
  {
    id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    sellerId: '22222222-2222-2222-2222-222222222221',
    name: 'Atelier Fekhar Nabeul',
    slug: 'atelier-fekhar-nabeul',
    category: 'Céramique & Poterie Artisanale',
    location: 'Nabeul - Cité des Potiers',
    bio: 'Poterie tournée à la main et céramiques émaillées aux nuances lavande et bleu de Nabeul.',
    badge: 'Artisan Certifié',
    rating: 4.96,
    reviewsCount: 342,
    responseTime: '< 1 h',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    followers: '3.4k',
    featuredItems: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=300&q=80'
    ],
    createdAt: '2021-03-15T10:00:00Z'
  },
  {
    id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    sellerId: '22222222-2222-2222-2222-222222222222',
    name: 'Dar El Margoum & Fouta',
    slug: 'dar-el-margoum-fouta',
    category: 'Tissage Traditionnel & Laine',
    location: 'Djerba - Houmt Souk',
    bio: 'Klim, margoum authentique et plaids en pure laine tissés sur métiers à tisser traditionnels.',
    badge: 'Patrimoine Vivant',
    rating: 4.93,
    reviewsCount: 220,
    responseTime: '< 2 h',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    followers: '4.8k',
    featuredItems: [
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=300&q=80'
    ],
    createdAt: '2020-07-20T14:30:00Z'
  },
  {
    id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
    sellerId: '22222222-2222-2222-2222-222222222223',
    name: 'Fadaa El Fodha & Bijoux',
    slug: 'fadaa-el-fodha-bijoux',
    category: 'Bijouterie & Argent Berbère',
    location: 'Médina de Tunis - Souk El Fekka',
    bio: 'Bijoux ancestraux en argent massif 925, khomsa ciselée main et améthystes naturelles.',
    badge: 'Maître Orfèvre',
    rating: 4.98,
    reviewsCount: 489,
    responseTime: '< 30 min',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    followers: '7.1k',
    featuredItems: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1611591475152-4735d387bd21?auto=format&fit=crop&w=300&q=80'
    ],
    createdAt: '2019-11-10T09:15:00Z'
  },
  {
    id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
    sellerId: '22222222-2222-2222-2222-222222222224',
    name: 'Distillerie Zhar & Aromates',
    slug: 'distillerie-zhar-aromates',
    category: 'Distillation & Huiles Naturelles',
    location: 'Zaghouan & Sidi Bou Saïd',
    bio: 'Fleurs d\'oranger (Zhar), eau de rose de Zaghouan, lavande et jasmin distillés à l\'alambic en cuivre.',
    badge: '100% Naturel & Bio',
    rating: 4.89,
    reviewsCount: 185,
    responseTime: '< 2 h',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    followers: '2.5k',
    featuredItems: [
      'https://images.unsplash.com/photo-1608248597359-0d12e68f3a38?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=300&q=80'
    ],
    createdAt: '2022-04-05T11:45:00Z'
  }
];

const storesCollection = createCollection('stores', initialStores);
let storesDb = storesCollection.raw;

// Health Check
app.get('/health', (req, res) => {
  res.json({ service: 'store-service', status: 'UP', port: PORT, storesCount: storesDb.length });
});

// 1. GET ALL STORES
app.get('/api/stores', (req, res) => {
  res.json(storesDb);
});

// 2. GET STORE BY ID OR SLUG
app.get('/api/stores/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;
  const store = storesDb.find(s => s.id === idOrSlug || s.slug === idOrSlug);

  if (!store) {
    return res.status(404).json({ error: 'Atelier / Boutique introuvable' });
  }

  res.json(store);
});

// 3. GET STORE BY SELLER ID
app.get('/api/stores/seller/:sellerId', (req, res) => {
  const store = storesDb.find(s => s.sellerId === req.params.sellerId);
  if (!store) {
    return res.status(404).json({ error: 'Aucune boutique trouvée pour cet artisan' });
  }
  res.json(store);
});

// 4. CREATE STORE (Seller / Artisan onboard)
app.post('/api/stores', (req, res) => {
  const { sellerId, name, category, location, bio } = req.body;

  if (!name || !location) {
    return res.status(400).json({ error: 'Le nom de l\'atelier et la région sont requis' });
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const newStore = {
    id: `str-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sellerId: sellerId || `usr-${Date.now()}`,
    name,
    slug,
    category: category || 'Artisanat Tunisien',
    location,
    bio: bio || 'Atelier artisanal authentique en Tunisie.',
    badge: 'Nouvel Artisan',
    rating: 5.0,
    reviewsCount: 0,
    responseTime: '< 2 h',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80',
    followers: '1',
    featuredItems: [],
    createdAt: new Date().toISOString()
  };

  storesDb.push(newStore);
  storesCollection.save();
  res.status(201).json(newStore);
});

// 5. UPDATE STORE
app.put('/api/stores/:id', (req, res) => {
  const index = storesDb.findIndex(s => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Atelier introuvable' });
  }

  storesDb[index] = {
    ...storesDb[index],
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  storesCollection.save();

  res.json(storesDb[index]);
});

app.listen(PORT, () => {
  console.log(`[Store Service] Running on port ${PORT}`);
});
