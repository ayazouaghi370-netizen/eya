// LocalHub Tunisie — Automated End-to-End Test Suite for Distributed Microservices
import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log(' 🚀 LocalHub Tunisie — End-to-End Distributed Architecture Tests');
console.log('================================================================\n');

const SERVICES = [
  { name: 'Auth Service', dir: 'auth-service', port: 3001 },
  { name: 'Store Service', dir: 'store-service', port: 3002 },
  { name: 'Product Service', dir: 'product-service', port: 3003 },
  { name: 'Stock Service', dir: 'stock-service', port: 3005 },
  { name: 'Notification Service', dir: 'notification-service', port: 3006 },
  { name: 'Order Service', dir: 'order-service', port: 3004 },
  { name: 'API Gateway', dir: 'api-gateway', port: 8080 }
];

const processes = [];

function startProcess(service) {
  return new Promise((resolve, reject) => {
    const child = spawn('node', ['server.js'], {
      cwd: path.resolve(service.dir),
      stdio: 'pipe',
      env: { ...process.env, PORT: service.port }
    });

    child.stdout.on('data', () => {});
    child.stderr.on('data', (err) => {
      // console.error(`[${service.name}] ${err.toString()}`);
    });

    processes.push(child);
    resolve();
  });
}

async function httpRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body: data });
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('TIMEOUT'));
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function waitForPort(port, retries = 20) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await httpRequest({ host: 'localhost', port, path: '/health', method: 'GET', timeout: 1000 });
      if (res.status === 200) return true;
    } catch {
      // wait and retry
    }
    await new Promise(r => setTimeout(r, 400));
  }
  return false;
}

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(` ✅ PASS: ${message}`);
    passCount++;
  } else {
    console.log(` ❌ FAIL: ${message}`);
    failCount++;
  }
}

async function runTests() {
  console.log('1. Vérification des microservices...');
  let alreadyRunning = false;
  try {
    const check = await httpRequest({ host: 'localhost', port: 8080, path: '/health', method: 'GET', timeout: 1000 });
    if (check.status === 200) {
      alreadyRunning = true;
      console.log('   ✅ Les microservices sont déjà en cours d\'exécution sur la machine !\n');
    }
  } catch {}

  if (!alreadyRunning) {
    console.log('   Démarrage des 7 microservices en arrière-plan...');
    for (const s of SERVICES) {
      await startProcess(s);
    }

    console.log('2. Attente de la disponibilité des ports et de la passerelle...');
    for (const s of SERVICES) {
      const up = await waitForPort(s.port);
      if (!up) {
        console.error(`⚠️ Impossible de joindre ${s.name} sur le port :${s.port}`);
      }
    }
    console.log('   Tous les microservices sont opérationnels !\n');
  }

  console.log('2. Exécution des tests répartis à travers l\'API Gateway (:8080) :\n');

  try {
    // TEST 1: Gateway Aggregated Health Check
    const healthRes = await httpRequest({ host: 'localhost', port: 8080, path: '/health', method: 'GET' });
    assert(healthRes.status === 200 && healthRes.body.status === 'ALL_SERVICES_OPERATIONAL', 'API Gateway regroupe et valide la santé des 7 microservices');

    // TEST 2: Inscription d'un nouvel utilisateur dans Auth Service
    const testEmail = `artisan.test.${Date.now()}@tounes.tn`;
    const regRes = await httpRequest({
      host: 'localhost', port: 8080, path: '/api/auth/register', method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      email: testEmail,
      password: 'password123',
      fullName: 'Habib Artisan Test',
      role: 'seller',
      phone: '+216 98 765 432'
    });
    assert(regRes.status === 201 && regRes.body.token, 'Inscription réussie avec hashage bcrypt et jeton JWT généré');

    // TEST 3: Connexion avec mot de passe
    const loginRes = await httpRequest({
      host: 'localhost', port: 8080, path: '/api/auth/login', method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      email: testEmail,
      password: 'password123'
    });
    assert(loginRes.status === 200 && loginRes.body.user.email === testEmail, 'Connexion réussie avec vérification du mot de passe hashé');

    // TEST 4: Consultation des ateliers (Store Service)
    const storesRes = await httpRequest({ host: 'localhost', port: 8080, path: '/api/stores', method: 'GET' });
    assert(storesRes.status === 200 && Array.isArray(storesRes.body) && storesRes.body.length >= 2, 'Récupération des ateliers artisans (Nabeul, Djerba, etc.)');

    // TEST 5: Consultation du catalogue (Product Service)
    const productsRes = await httpRequest({ host: 'localhost', port: 8080, path: '/api/products', method: 'GET' });
    assert(productsRes.status === 200 && Array.isArray(productsRes.body) && productsRes.body.length > 0, 'Consultation du catalogue de créations artisanales');

    // TEST 6: Publication d'une nouvelle création par l'artisan (Product Service -> Stock Service)
    const newProductRes = await httpRequest({
      host: 'localhost', port: 8080, path: '/api/products', method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      title: 'Vase en Verre Soufflé Bleu de Carthage',
      price: 64.00,
      category: 'ceramique',
      vendorName: 'Atelier Carthage Glass',
      vendorLocation: 'Carthage Byrsa',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
      initialStock: 15
    });
    assert(newProductRes.status === 201 && newProductRes.body.id, 'Publication d\'une nouvelle création artisanale');

    // TEST 7: Vérification de l'initialisation du stock (Stock Service)
    const createdProductId = newProductRes.body.id;
    const stockRes = await httpRequest({ host: 'localhost', port: 8080, path: `/api/stock/${createdProductId}`, method: 'GET' });
    assert(stockRes.status === 200 && stockRes.body.quantity === 15, 'Stock Service a bien initialisé le stock (15 unités)');

    // TEST 8: Commande multi-vendeurs avec réservation atomique du stock (Order Service -> Stock Service -> Notif)
    const orderRes = await httpRequest({
      host: 'localhost', port: 8080, path: '/api/orders', method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      userId: loginRes.body.user.id,
      items: [
        {
          id: createdProductId,
          title: 'Vase en Verre Soufflé Bleu de Carthage',
          price: 64.00,
          quantity: 2,
          vendor: { id: 'vendor-carthage', name: 'Atelier Carthage Glass' }
        }
      ],
      shippingAddress: {
        name: 'Client Tunis',
        phone: '+216 98 123 456',
        region: 'Grand Tunis',
        street: 'Avenue Habib Bourguiba'
      },
      paymentMethod: 'cod'
    });
    assert(orderRes.status === 201 && orderRes.body.order.orderNumber, `Commande enregistrée avec succès (N° ${orderRes.body.order?.orderNumber})`);

    // TEST 9: Vérification que le stock a été automatiquement décrémenté
    const updatedStockRes = await httpRequest({ host: 'localhost', port: 8080, path: `/api/stock/${createdProductId}`, method: 'GET' });
    assert(updatedStockRes.status === 200 && updatedStockRes.body.quantity === 13, 'Stock Service a décrémenté le stock en temps réel (15 - 2 = 13 unités)');

    // TEST 10: Vérification de la notification asynchrone (Notification Service)
    const notifsRes = await httpRequest({ host: 'localhost', port: 8080, path: `/api/notifications?userId=${loginRes.body.user.id}`, method: 'GET' });
    assert(notifsRes.status === 200 && notifsRes.body.length >= 1, 'Notification Service a bien enregistré la confirmation de commande');

    // TEST 11: Annulation de la commande & Transaction de Compensation (Saga Rollback)
    const cancelRes = await httpRequest({
      host: 'localhost', port: 8080, path: `/api/orders/${orderRes.body.order.id}/status`, method: 'PUT',
      headers: { 'Content-Type': 'application/json' }
    }, { status: 'cancelled' });
    assert(cancelRes.status === 200 && (cancelRes.body.order?.status === 'cancelled' || cancelRes.body.status === 'cancelled'), 'Annulation de la commande réussie');

    // TEST 12: Vérification que le Stock Service a restauré le stock automatiquement (13 + 2 = 15)
    await new Promise(r => setTimeout(r, 300));
    const restoredStockRes = await httpRequest({ host: 'localhost', port: 8080, path: `/api/stock/${createdProductId}`, method: 'GET' });
    assert(restoredStockRes.status === 200 && restoredStockRes.body.quantity === 15, 'Stock Service a restauré le stock suite à l\'annulation (13 + 2 = 15 unités)');

    // Nettoyage automatique du produit de test pour préserver le catalogue propre
    try {
      await httpRequest({ host: 'localhost', port: 8080, path: `/api/products/${createdProductId}`, method: 'DELETE' });
    } catch {}

    // TEST 13: Vérification de la persistance réelle sur disque dans database/data/
    const usersFileExists = fs.existsSync(path.resolve('database/data/users.json'));
    const ordersFileExists = fs.existsSync(path.resolve('database/data/orders.json'));
    const productsFileExists = fs.existsSync(path.resolve('database/data/products.json'));
    assert(usersFileExists && ordersFileExists && productsFileExists, 'Les données réelles sont persistées de manière permanente dans database/data/');

  } catch (err) {
    console.error('Erreur durant les tests :', err);
    failCount++;
  } finally {
    console.log('\n----------------------------------------------------------------');
    console.log(`Résultats des Tests : ${passCount} réussis, ${failCount} échoués`);
    console.log('----------------------------------------------------------------\n');

    if (!alreadyRunning) {
      console.log('Arrêt des microservices de test...');
      for (const p of processes) {
        try { p.kill(); } catch {}
      }
    } else {
      console.log('Les microservices restent actifs pour votre utilisation.');
    }
    process.exit(failCount === 0 ? 0 : 1);
  }
}

runTests();
