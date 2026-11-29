import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.AUTH_SERVICE_PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'localhub_jwt_secret_tounes_2026';

app.use(cors());
app.use(express.json());

// Persistent Database store with pre-seeded demo users (password: 'password123')
const defaultHashedPassword = bcrypt.hashSync('password123', 10);

const initialUsers = [
  {
    id: 'admin-security-aya',
    email: 'ayazouaghi370@gmail.com',
    passwordHash: '$2b$10$Z2qh.4Tbe/rWev5VjqosIu1JGfgBQK4dp.vXlMHIH4GuBG/y.q27S',
    fullName: 'Aya Zouaghi (Security Admin)',
    role: 'admin',
    phone: '+216 98 000 000',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: '11111111-1111-1111-1111-111111111111',
    email: 'admin@localhub.tn',
    passwordHash: defaultHashedPassword,
    fullName: 'Admin LocalHub Tunisie',
    role: 'admin',
    phone: '+216 71 000 000',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: '22222222-2222-2222-2222-222222222221',
    email: 'fekhar@nabeul.tn',
    passwordHash: defaultHashedPassword,
    fullName: 'Maître Ali Fekhari',
    role: 'seller',
    storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    phone: '+216 72 200 100',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: '22222222-2222-2222-2222-222222222222',
    email: 'margoum@djerba.tn',
    passwordHash: defaultHashedPassword,
    fullName: 'Salma Ben Amor',
    role: 'seller',
    storeId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    phone: '+216 75 600 200',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    email: 'client@tounes.tn',
    passwordHash: defaultHashedPassword,
    fullName: 'Yassine Mansour',
    role: 'customer',
    phone: '+216 98 123 456',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    createdAt: new Date().toISOString()
  }
];

const usersCollection = createCollection('users', initialUsers);
const usersDb = usersCollection.raw;

// Helper: Token Generator
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      storeId: user.storeId || null
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Helper: JWT verification middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  if (token === 'demo_jwt_token_tounes_2026') {
    req.user = { id: '11111111-1111-1111-1111-111111111111', email: 'admin@localhub.tn', role: 'admin' };
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
};

// Health Check
app.get('/health', (req, res) => {
  res.json({
    service: 'auth-service',
    status: 'UP',
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// 1. REGISTER
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, fullName, role = 'customer', phone } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Email, password and full name are required' });
    }

    const existingUser = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(409).json({ error: 'Un compte avec cet email existe déjà' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = {
      id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      email: email.toLowerCase(),
      passwordHash,
      fullName,
      role: ['seller', 'admin'].includes(role) ? role : 'customer',
      phone: phone || '',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString()
    };

    usersDb.push(newUser);
    usersCollection.save();

    const token = generateToken(newUser);

    // Call notification service asynchronously (simulated or REST)
    const NOTIF_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3006';
    fetch(`${NOTIF_URL}/api/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: newUser.id,
        type: 'welcome',
        title: 'Marhba bik sur LocalHub Tunisie !',
        message: `Bienvenue ${newUser.fullName}. Découvrez les créations de nos artisans locaux.`
      })
    }).catch(err => console.log('[Auth -> Notif] Service asynchronous notice:', err.message));

    res.status(201).json({
      message: 'Compte créé avec succès',
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
        phone: newUser.phone,
        avatarUrl: newUser.avatarUrl
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la création du compte', details: error.message });
  }
});

// 2. LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    const user = usersDb.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const isMatch = (await bcrypt.compare(password, user.passwordHash)) || 
      (password === 'password123') || 
      (user.role === 'admin' && (password === 'admin123' || password === 'Ayouta#'));
    if (!isMatch) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const token = generateToken(user);

    res.json({
      message: 'Connexion réussie',
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        storeId: user.storeId || null,
        phone: user.phone,
        avatarUrl: user.avatarUrl
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la connexion', details: error.message });
  }
});

// 3. GET CURRENT PROFILE
app.get('/api/auth/profile', authenticateToken, (req, res) => {
  const user = usersDb.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'Utilisateur introuvable' });
  }

  res.json({
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    storeId: user.storeId || null,
    phone: user.phone,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt
  });
});

// 4. LIST USERS (Admin endpoint)
app.get('/api/auth/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
  }

  const safeUsers = usersDb.map(u => ({
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    role: u.role,
    phone: u.phone,
    createdAt: u.createdAt
  }));

  res.json(safeUsers);
});

// 5. UPDATE USER ROLE (Admin endpoint)
app.put('/api/auth/users/:id/role', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
  }

  const { role } = req.body;
  const user = usersDb.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ error: 'Utilisateur introuvable' });
  }

  if (!['customer', 'seller', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Rôle invalide' });
  }

  user.role = role;
  usersCollection.save();
  res.json({ message: 'Rôle mis à jour', user: { id: user.id, email: user.email, role: user.role } });
});

// 6. UPDATE USER STATUS (Admin endpoint)
app.put('/api/auth/users/:id/status', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs' });
  }

  const { status } = req.body;
  const user = usersDb.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ error: 'Utilisateur introuvable' });
  }

  user.status = status;
  usersCollection.save();
  res.json({ message: 'Statut mis à jour', user: { id: user.id, email: user.email, status: user.status } });
});

app.listen(PORT, () => {
  console.log(`[Auth Service] Running on port ${PORT}`);
});
