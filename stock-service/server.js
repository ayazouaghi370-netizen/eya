import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createCollection } from '../database/storage.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.STOCK_SERVICE_PORT || 3005;

app.use(cors());
app.use(express.json());

// In-Memory Inventory by Product ID
const initialStock = {
  'p-1': { quantity: 24, lowStockThreshold: 5 },
  'p-2': { quantity: 30, lowStockThreshold: 5 },
  'p-3': { quantity: 15, lowStockThreshold: 3 },
  'p-4': { quantity: 18, lowStockThreshold: 4 },
  'p-5': { quantity: 22, lowStockThreshold: 5 },
  'p-6': { quantity: 14, lowStockThreshold: 3 },
  'p-7': { quantity: 40, lowStockThreshold: 8 },
  'p-8': { quantity: 16, lowStockThreshold: 3 }
};

const stockCollection = createCollection('stock', initialStock);
let stockDb = stockCollection.raw;

// Health Check
app.get('/health', (req, res) => {
  res.json({
    service: 'stock-service',
    status: 'UP',
    port: PORT,
    trackedProducts: Object.keys(stockDb).length
  });
});

// 1. GET STOCK BY PRODUCT ID
app.get('/api/stock/:productId', (req, res) => {
  const { productId } = req.params;
  const item = stockDb[productId] || { quantity: 10, lowStockThreshold: 3 };

  res.json({
    productId,
    quantity: item.quantity,
    inStock: item.quantity > 0,
    isLowStock: item.quantity <= item.lowStockThreshold
  });
});

// 2. CHECK AVAILABILITY FOR BATCH ITEMS (called by Cart or Checkout)
app.post('/api/stock/check', (req, res) => {
  const { items = [] } = req.body;

  let allAvailable = true;
  const statusDetails = items.map(item => {
    const current = stockDb[item.productId || item.id] || { quantity: 10 };
    const available = current.quantity >= (item.quantity || 1);
    if (!available) allAvailable = false;

    return {
      productId: item.productId || item.id,
      requested: item.quantity || 1,
      availableStock: current.quantity,
      isAvailable: available
    };
  });

  res.json({
    available: allAvailable,
    details: statusDetails
  });
});

// 3. RESERVE & DECREMENT STOCK (Atomic Step for Order Service)
app.post('/api/stock/reserve', (req, res) => {
  const { orderId, items = [] } = req.body;

  // First pass: Verify all items can be fulfilled
  for (const item of items) {
    const pId = item.productId || item.id;
    const current = stockDb[pId] || { quantity: 10 };
    const needed = item.quantity || 1;

    if (current.quantity < needed) {
      return res.status(400).json({
        error: `Rupture de stock pour l'article ${item.title || pId}`,
        productId: pId,
        available: current.quantity,
        requested: needed
      });
    }
  }

  // Second pass: Deduct stock
  const reserved = [];
  for (const item of items) {
    const pId = item.productId || item.id;
    if (!stockDb[pId]) {
      stockDb[pId] = { quantity: 10, lowStockThreshold: 3 };
    }
    const needed = item.quantity || 1;
    stockDb[pId].quantity -= needed;

    reserved.push({
      productId: pId,
      deducted: needed,
      remaining: stockDb[pId].quantity
    });
  }

  console.log(`[Stock Service] Reserved stock for order ${orderId}:`, reserved);
  stockCollection.save();
  res.json({
    success: true,
    orderId,
    reservedItems: reserved
  });
});

// 4. RELEASE STOCK (Compensating action / Fault-Tolerance rollback)
app.post('/api/stock/release', (req, res) => {
  const { orderId, items = [] } = req.body;

  for (const item of items) {
    const pId = item.productId || item.id;
    const count = item.quantity || 1;
    if (stockDb[pId]) {
      stockDb[pId].quantity += count;
    }
  }

  stockCollection.save();
  console.log(`[Stock Service] Rolled back stock for order ${orderId}`);
  res.json({ success: true, message: 'Stock restauré avec succès' });
});

// 5. UPDATE STOCK (Seller / Admin manual adjustment)
app.put('/api/stock/:productId', (req, res) => {
  const { productId } = req.params;
  const { quantity, lowStockThreshold } = req.body;

  stockDb[productId] = {
    quantity: parseInt(quantity) || 0,
    lowStockThreshold: parseInt(lowStockThreshold) || 3
  };
  stockCollection.save();

  res.json({
    productId,
    quantity: stockDb[productId].quantity,
    lowStockThreshold: stockDb[productId].lowStockThreshold
  });
});

app.listen(PORT, () => {
  console.log(`[Stock Service] Running on port ${PORT}`);
});
