import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.API_GATEWAY_PORT || 8080;

app.use(cors());
app.use(express.json());

// Target microservice base URLs
const SERVICES = {
  auth: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
  store: process.env.STORE_SERVICE_URL || 'http://localhost:3002',
  product: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3003',
  order: process.env.ORDER_SERVICE_URL || 'http://localhost:3004',
  stock: process.env.STOCK_SERVICE_URL || 'http://localhost:3005',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3006'
};

// Generic Forwarding Handler with Circuit Breaker / Fault-Tolerance
async function forwardRequest(targetBaseUrl, req, res) {
  const targetUrl = `${targetBaseUrl}${req.originalUrl}`;
  const options = {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      ...(req.headers['authorization'] ? { 'Authorization': req.headers['authorization'] } : {})
    }
  };

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object') {
      if (Array.isArray(req.body) ? req.body.length > 0 : Object.keys(req.body).length > 0) {
        options.body = JSON.stringify(req.body);
      }
    } else {
      options.body = JSON.stringify(req.body);
    }
  }

  try {
    const upstreamRes = await fetch(targetUrl, options);
    const contentType = upstreamRes.headers.get('content-type') || '';
    
    if (contentType.includes('application/json')) {
      const data = await upstreamRes.json();
      res.status(upstreamRes.status).json(data);
    } else {
      const text = await upstreamRes.text();
      res.status(upstreamRes.status).send(text);
    }
  } catch (error) {
    console.error(`[API Gateway Error] Failed to reach service at ${targetUrl}:`, error.message);
    res.status(503).json({
      error: 'Service Indisponible Temporairement (Passerelle API)',
      targetService: targetBaseUrl,
      path: req.originalUrl,
      reason: error.message,
      suggestion: 'Vérifiez que le microservice correspondant est démarré.'
    });
  }
}

// 1. ROUTING TABLES
app.use('/api/auth', (req, res) => forwardRequest(SERVICES.auth, req, res));
app.use('/api/stores', (req, res) => forwardRequest(SERVICES.store, req, res));
app.use('/api/products', (req, res) => forwardRequest(SERVICES.product, req, res));
app.use('/api/categories', (req, res) => forwardRequest(SERVICES.product, req, res));
app.use('/api/orders', (req, res) => forwardRequest(SERVICES.order, req, res));
app.use('/api/stock', (req, res) => forwardRequest(SERVICES.stock, req, res));
app.use('/api/notifications', (req, res) => forwardRequest(SERVICES.notification, req, res));

// 2. AGGREGATED SYSTEM HEALTH CHECK (Distributed Architecture Monitoring)
app.get('/health', async (req, res) => {
  const checks = await Promise.allSettled(
    Object.entries(SERVICES).map(async ([name, url]) => {
      try {
        const start = Date.now();
        const r = await fetch(`${url}/health`, { signal: AbortSignal.timeout(1500) });
        const data = await r.json();
        return { name, url, status: 'UP', latencyMs: Date.now() - start, details: data };
      } catch (err) {
        return { name, url, status: 'DOWN', error: err.message };
      }
    })
  );

  const results = checks.map(c => c.value || c.reason);
  const allUp = results.every(r => r.status === 'UP');

  res.json({
    gateway: 'API Gateway',
    status: allUp ? 'ALL_SERVICES_OPERATIONAL' : 'DEGRADED',
    port: PORT,
    timestamp: new Date().toISOString(),
    services: results
  });
});

app.listen(PORT, () => {
  console.log(`[API Gateway] Running on port ${PORT}`);
  console.log('Registered Service Routes:', SERVICES);
});
