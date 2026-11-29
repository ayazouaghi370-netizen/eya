// LocalHub Tunisie — Distributed Persistence & Storage Layer (JSON & MongoDB Hybrid)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDb, isMongoConnected, connectMongo } from './mongodb.js';

// Auto-connect to MongoDB in background if available
connectMongo().catch(() => {});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function createCollection(collectionName, defaultData = []) {
  const filePath = path.join(DATA_DIR, `${collectionName}.json`);

  let data = [];
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      data = JSON.parse(content);
    } else {
      data = Array.isArray(defaultData) ? [...defaultData] : { ...defaultData };
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    }
  } catch (err) {
    console.warn(`[Storage] Failed to read ${filePath}, using defaults:`, err.message);
    data = Array.isArray(defaultData) ? [...defaultData] : { ...defaultData };
  }

  const persist = () => {
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error(`[Storage Error] Cannot persist ${collectionName}:`, err.message);
    }

    // Sync seamlessly to MongoDB if connected
    try {
      const db = getDb();
      if (db && isMongoConnected()) {
        const col = db.collection(collectionName);
        if (Array.isArray(data)) {
          col.deleteMany({}).then(() => {
            if (data.length > 0) {
              const cleanDocs = data.map(d => {
                const { _id, ...rest } = d;
                return rest;
              });
              col.insertMany(cleanDocs).catch(() => {});
            }
          }).catch(() => {});
        } else if (typeof data === 'object') {
          const docArray = Object.entries(data).map(([key, val]) => ({
            productId: key,
            ...val
          }));
          col.deleteMany({}).then(() => {
            if (docArray.length > 0) {
              col.insertMany(docArray).catch(() => {});
            }
          }).catch(() => {});
        }
      }
    } catch {}
  };

  return {
    get raw() {
      return data;
    },
    set raw(val) {
      data = val;
      persist();
    },
    getAll() {
      return Array.isArray(data) ? [...data] : { ...data };
    },
    find(predicate) {
      return Array.isArray(data) ? data.find(predicate) : null;
    },
    filter(predicate) {
      return Array.isArray(data) ? data.filter(predicate) : [];
    },
    findById(id) {
      return Array.isArray(data) ? data.find(item => item.id === id) : data[id];
    },
    insert(item) {
      if (Array.isArray(data)) {
        data.unshift(item);
      } else {
        Object.assign(data, item);
      }
      persist();
      return item;
    },
    update(id, updates) {
      if (Array.isArray(data)) {
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
          data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
          persist();
          return data[index];
        }
      } else if (data[id]) {
        data[id] = { ...data[id], ...updates };
        persist();
        return data[id];
      }
      return null;
    },
    remove(id) {
      if (Array.isArray(data)) {
        const initialLen = data.length;
        data = data.filter(item => item.id !== id);
        if (data.length !== initialLen) {
          persist();
          return true;
        }
      } else if (data[id]) {
        delete data[id];
        persist();
        return true;
      }
      return false;
    },
    save() {
      persist();
    }
  };
}
