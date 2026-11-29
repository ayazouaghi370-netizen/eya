// Test suite for LocalHub Distributed Architecture
import http from 'http';

const services = [
  { name: 'API Gateway', port: 8080, path: '/health' },
  { name: 'Auth Service', port: 3001, path: '/health' },
  { name: 'Store Service', port: 3002, path: '/health' },
  { name: 'Product Service', port: 3003, path: '/health' },
  { name: 'Order Service', port: 3004, path: '/health' },
  { name: 'Stock Service', port: 3005, path: '/health' },
  { name: 'Notification Service', port: 3006, path: '/health' }
];

console.log('----------------------------------------------------');
console.log(' LocalHub Tunisie — Distributed Microservices Health');
console.log('----------------------------------------------------\n');

async function checkService(s) {
  return new Promise((resolve) => {
    const req = http.get({ host: 'localhost', port: s.port, path: s.path, timeout: 1500 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ ...s, online: true, statusCode: res.statusCode, data });
      });
    });

    req.on('error', (err) => {
      resolve({ ...s, online: false, error: err.code });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ ...s, online: false, error: 'TIMEOUT' });
    });
  });
}

async function run() {
  const results = await Promise.all(services.map(checkService));
  let onlineCount = 0;

  for (const res of results) {
    if (res.online) {
      onlineCount++;
      console.log(`[PASS] ${res.name.padEnd(22)} :${res.port} (Status: ${res.statusCode})`);
    } else {
      console.log(`[OFFLINE] ${res.name.padEnd(19)} :${res.port} (Connection: ${res.error})`);
    }
  }

  console.log(`\nServices Status: ${onlineCount}/${services.length} online.`);
  if (onlineCount === 0) {
    console.log('💡 Note: Services are stopped. To launch them, run "docker-compose up" or individual "npm run dev:<service>".');
    console.log('   The frontend runs in resilient hybrid mode with client-side fallback & demo state.');
  }
}

run();
