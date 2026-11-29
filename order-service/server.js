import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.ORDER_SERVICE_PORT || 3004;

const STOCK_SERVICE_URL = process.env.STOCK_SERVICE_URL || 'http://localhost:3005';
const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3006';

app.use(cors());
app.use(express.json());

// In-Memory Orders Database
const initialOrders = [
  {
    id: 'ord-1001',
    orderNumber: 'LH-TN-849201',
    userId: '33333333-3333-3333-3333-333333333333',
    totalAmount: 124.00,
    discountAmount: 18.60,
    shippingAmount: 0.00,
    taxAmount: 1.00,
    paymentMethod: 'cod',
    shippingAddress: {
      name: 'Yassine Mansour',
      phone: '+216 98 123 456',
      region: 'Grand Tunis (Médina, Marsa, Lac)',
      street: '14 Rue Sidi Bou Krissane, La Marsa'
    },
    status: 'delivered',
    createdAt: '2026-11-20T14:30:00Z',
    items: [
      {
        id: 'item-1',
        productId: 'p-1',
        title: 'Service à Café & Dripper en Céramique de Nabeul',
        storeId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        storeName: 'Atelier Fekhar Nabeul',
        unitPrice: 48.00,
        quantity: 1,
        totalPrice: 48.00
      },
      {
        id: 'item-2',
        productId: 'p-4',
        title: 'Plaid & Jeté de Lit Traditionnel Tissé en Laine (Djerba)',
        storeId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        storeName: 'Dar El Margoum & Fouta',
        unitPrice: 76.00,
        quantity: 1,
        totalPrice: 76.00
      }
    ]
  }
];

const ordersCollection = createCollection('orders', initialOrders);
let ordersDb = ordersCollection.raw;

// Health Check
app.get('/health', (req, res) => {
  res.json({
    service: 'order-service',
    status: 'UP',
    port: PORT,
    ordersCount: ordersDb.length
  });
});

// 1. LIST ORDERS (Customer, Seller, or Admin)
app.get('/api/orders', (req, res) => {
  const { userId, status } = req.query;
  let results = [...ordersDb];

  if (userId) {
    results = results.filter(o => o.userId === userId);
  }
  if (status) {
    results = results.filter(o => o.status === status);
  }

  res.json(results);
});

// 2. GET ORDER BY ID OR ORDER NUMBER
app.get('/api/orders/:idOrNumber', (req, res) => {
  const { idOrNumber } = req.params;
  const order = ordersDb.find(o => o.id === idOrNumber || o.orderNumber === idOrNumber);

  if (!order) {
    return res.status(404).json({ error: 'Commande introuvable' });
  }

  res.json(order);
});

// 3. GET ORDERS FOR A SPECIFIC ARTISAN / STORE
app.get('/api/orders/store/:storeId', (req, res) => {
  const { storeId } = req.params;

  const relevantOrders = ordersDb.filter(order =>
    order.items.some(item => item.storeId === storeId)
  ).map(order => ({
    ...order,
    items: order.items.filter(item => item.storeId === storeId)
  }));

  res.json(relevantOrders);
});

// 4. CREATE NEW ORDER (With inter-service Stock Reservation & Asynchronous Notifications)
app.post('/api/orders', async (req, res) => {
  const {
    userId,
    items = [],
    shippingAddress,
    paymentMethod = 'cod',
    discountAmount = 0
  } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Le panier ne peut pas être vide' });
  }

  const orderId = `ord-${Date.now()}`;
  const orderNumber = `LH-TN-${Math.floor(100000 + Math.random() * 900000)}`;

  // --- ÉTAPE 1 : Appel REST au Stock Service pour vérifier et réserver le stock ---
  console.log(`[Order -> Stock] Tentative de réservation du stock pour ${items.length} articles...`);
  try {
    const stockResponse = await fetch(`${STOCK_SERVICE_URL}/api/stock/reserve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, items })
    });

    if (!stockResponse.ok) {
      const stockErr = await stockResponse.json().catch(() => ({}));
      return res.status(400).json({
        error: 'Échec de la commande : stock insuffisant pour un ou plusieurs articles',
        details: stockErr
      });
    }
  } catch (error) {
    console.warn('[Order -> Stock] Service indisponible ou hors-ligne (Fault Tolerance fallback):', error.message);
    // En mode démonstration / secours, on tolère la panne et on continue
  }

  // --- ÉTAPE 2 : Calcul des montants en Dinar Tunisien (DT) ---
  const subtotal = items.reduce((acc, it) => acc + (it.price || it.unitPrice || 0) * (it.quantity || 1), 0);
  const shippingAmount = subtotal >= 80 ? 0.00 : 7.00;
  const taxAmount = 1.00; // Timbre fiscal
  const totalAmount = Math.max(0, subtotal - (discountAmount || 0) + shippingAmount + taxAmount);

  const formattedItems = items.map((it, idx) => ({
    id: `item-${Date.now()}-${idx}`,
    productId: it.productId || it.id,
    title: it.title,
    storeId: it.vendor?.id || it.storeId || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    storeName: it.vendor?.name || it.storeName || 'Atelier Tunisien',
    unitPrice: it.price || it.unitPrice || 0,
    quantity: it.quantity || 1,
    totalPrice: (it.price || it.unitPrice || 0) * (it.quantity || 1)
  }));

  const newOrder = {
    id: orderId,
    orderNumber,
    userId: userId || 'anonymous',
    totalAmount,
    discountAmount: parseFloat(discountAmount) || 0,
    shippingAmount,
    taxAmount,
    paymentMethod,
    shippingAddress: shippingAddress || {
      name: 'Client LocalHub',
      phone: '+216 -- --- ---',
      region: 'Grand Tunis',
      street: 'Adresse locale'
    },
    status: 'pending',
    createdAt: new Date().toISOString(),
    items: formattedItems
  };

  ordersDb.unshift(newOrder);
  ordersCollection.save();

  // --- ÉTAPE 3 : Notification asynchrone (Notification Service) ---
  fetch(`${NOTIFICATION_SERVICE_URL}/api/notifications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: newOrder.userId,
      type: 'order_placed',
      title: 'Commande confirmée !',
      message: `Votre commande #${newOrder.orderNumber} d'un montant de ${newOrder.totalAmount.toFixed(2)} DT a été transmise aux ateliers.`
    })
  }).catch(err => console.log('[Order -> Notif] Asynchronous notification dispatched:', err.message));

  res.status(201).json({
    message: 'Commande enregistrée avec succès',
    order: newOrder
  });
});

// 5. UPDATE ORDER STATUS (Seller or Admin)
app.put('/api/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Statut de commande invalide' });
  }

  const order = ordersDb.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Commande introuvable' });
  }

  const oldStatus = order.status;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  ordersCollection.save();

  // If order is cancelled, trigger compensating rollback in Stock Service!
  if (status === 'cancelled' && oldStatus !== 'cancelled') {
    fetch(`${STOCK_SERVICE_URL}/api/stock/release`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: order.id, items: order.items })
    }).catch(err => console.log('[Order -> Stock Rollback] Error:', err.message));
  }

  // Notify customer of status change
  fetch(`${NOTIFICATION_SERVICE_URL}/api/notifications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: order.userId,
      type: 'order_status',
      title: `Commande #${order.orderNumber} mise à jour`,
      message: `Le statut de votre commande est maintenant : ${status}`
    })
  }).catch(err => console.log('[Order -> Notif] Notice:', err.message));

  res.json({ message: 'Statut de commande mis à jour', order });
});

app.listen(PORT, () => {
  console.log(`[Order Service] Running on port ${PORT}`);
});
