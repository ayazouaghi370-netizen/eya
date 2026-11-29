// LocalHub Tunisie — Distributed Microservices Runner
import { spawn } from 'child_process';
import path from 'path';

console.log('================================================================');
console.log(' 🚀 Démarrage de tous les microservices LocalHub Tunisie');
console.log('================================================================\n');

const SERVICES = [
  { name: 'Auth', dir: 'auth-service', port: 3001, color: '\x1b[36m' },
  { name: 'Store', dir: 'store-service', port: 3002, color: '\x1b[32m' },
  { name: 'Product', dir: 'product-service', port: 3003, color: '\x1b[33m' },
  { name: 'Order', dir: 'order-service', port: 3004, color: '\x1b[35m' },
  { name: 'Stock', dir: 'stock-service', port: 3005, color: '\x1b[34m' },
  { name: 'Notif', dir: 'notification-service', port: 3006, color: '\x1b[90m' },
  { name: 'Gateway', dir: 'api-gateway', port: 8080, color: '\x1b[31m' }
];

const children = [];

for (const s of SERVICES) {
  const child = spawn('node', ['server.js'], {
    cwd: path.resolve(s.dir),
    stdio: 'pipe',
    env: { ...process.env, PORT: s.port }
  });

  child.stdout.on('data', data => {
    const text = data.toString().trim();
    if (text) {
      console.log(`${s.color}[${s.name}:${s.port}]\x1b[0m ${text}`);
    }
  });

  child.stderr.on('data', data => {
    const text = data.toString().trim();
    if (text) {
      console.error(`${s.color}[${s.name}:${s.port} ERROR]\x1b[0m ${text}`);
    }
  });

  children.push(child);
}

console.log('✅ Les 7 microservices sont lancés.');
console.log('👉 Passerelle centrale (API Gateway) active sur : http://localhost:8080');
console.log('👉 Santé du système : http://localhost:8080/health');
console.log('Appuyez sur Ctrl+C pour arrêter tous les services.\n');

process.on('SIGINT', () => {
  console.log('\nArrêt de tous les microservices...');
  for (const c of children) {
    try { c.kill(); } catch {}
  }
  process.exit(0);
});
