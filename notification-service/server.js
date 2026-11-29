import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.NOTIFICATION_SERVICE_PORT || 3006;

app.use(cors());
app.use(express.json());

// In-Memory Notifications store
const initialNotifications = [
  {
    id: 'notif-1',
    userId: '33333333-3333-3333-3333-333333333333',
    type: 'welcome',
    title: 'Marhba bik sur LocalHub Tunisie !',
    message: 'Votre compte a été activé. Profitez de 15% de réduction avec le code TOUNES15.',
    isRead: true,
    createdAt: '2026-11-20T10:00:00Z'
  },
  {
    id: 'notif-2',
    userId: '33333333-3333-3333-3333-333333333333',
    type: 'order_status',
    title: 'Commande #LH-TN-849201 Livrée',
    message: 'Votre commande a été livrée avec succès par notre transporteur express.',
    isRead: false,
    createdAt: '2026-11-21T16:00:00Z'
  }
];

const notificationsCollection = createCollection('notifications', initialNotifications);
let notificationsDb = notificationsCollection.raw;

// Health Check
app.get('/health', (req, res) => {
  res.json({
    service: 'notification-service',
    status: 'UP',
    port: PORT,
    notificationsCount: notificationsDb.length
  });
});

// 1. GET NOTIFICATIONS
app.get('/api/notifications', (req, res) => {
  const { userId } = req.query;
  let results = [...notificationsDb];

  if (userId) {
    results = results.filter(n => n.userId === userId || n.userId === 'anonymous');
  }

  res.json(results);
});

// 2. DISPATCH NOTIFICATION (Called by Auth, Order, or Product service)
app.post('/api/notifications', (req, res) => {
  const { userId, type = 'general', title, message } = req.body;

  if (!title || !message) {
    return res.status(400).json({ error: 'Titre et message obligatoires' });
  }

  const newNotif = {
    id: `notif-${Date.now()}`,
    userId: userId || 'anonymous',
    type,
    title,
    message,
    isRead: false,
    createdAt: new Date().toISOString()
  };

  notificationsDb.unshift(newNotif);
  notificationsCollection.save();

  // Simulated email / SMS delivery log
  console.log(`\n📬 [NOTIFICATION DISPATCHED]`);
  console.log(`To User: ${newNotif.userId} | Type: ${type}`);
  console.log(`Title: ${title}`);
  console.log(`Body: ${message}`);
  console.log(`Status: Sent via LocalHub Courier SMS/Email Gateway\n`);

  res.status(201).json(newNotif);
});

// 3. MARK AS READ
app.put('/api/notifications/:id/read', (req, res) => {
  const notif = notificationsDb.find(n => n.id === req.params.id);
  if (!notif) {
    return res.status(404).json({ error: 'Notification introuvable' });
  }

  notif.isRead = true;
  notificationsCollection.save();
  res.json(notif);
});

app.listen(PORT, () => {
  console.log(`[Notification Service] Running on port ${PORT}`);
});
