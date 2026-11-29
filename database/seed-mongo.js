// LocalHub Tunisie — MongoDB Database Seeder
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/localhub';
const DB_NAME = process.env.MONGODB_DB_NAME || 'localhub';

async function seedMongo() {
  console.log('================================================================');
  console.log(' 🍃 LocalHub Tunisie — Initialisation de la Base MongoDB');
  console.log('================================================================\n');

  let MongoClient;
  try {
    const mongoModule = await import('mongodb');
    MongoClient = mongoModule.MongoClient;
  } catch (err) {
    console.error('❌ Le package "mongodb" n\'est pas encore installé.');
    console.log('👉 Pour l\'utiliser, lancez : npm install mongodb\n');
    process.exit(1);
  }

  const client = new MongoClient(MONGODB_URI);

  try {
    console.log(`Connexion à ${MONGODB_URI}...`);
    await client.connect();
    const db = client.db(DB_NAME);
    console.log(`✅ Connecté à la base "${DB_NAME}".\n`);

    const collections = [
      'users',
      'stores',
      'products',
      'categories',
      'orders',
      'stock',
      'notifications'
    ];

    for (const colName of collections) {
      const filePath = path.join(DATA_DIR, `${colName}.json`);
      if (!fs.existsSync(filePath)) {
        console.warn(`Fichier ${filePath} introuvable, passé.`);
        continue;
      }

      const raw = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(raw);
      const col = db.collection(colName);

      // Reset collection
      await col.deleteMany({});

      if (Array.isArray(data)) {
        if (data.length > 0) {
          // Remove potential existing _id conflict if present
          const cleanDocs = data.map(d => {
            const { _id, ...rest } = d;
            return rest;
          });
          const res = await col.insertMany(cleanDocs);
          console.log(`✅ Collection [${colName.padEnd(14)}] : ${res.insertedCount} documents insérés.`);
        } else {
          console.log(`ℹ️ Collection [${colName.padEnd(14)}] : vide (0 document).`);
        }
      } else if (typeof data === 'object') {
        const docArray = Object.entries(data).map(([key, val]) => ({
          productId: key,
          ...val
        }));
        if (docArray.length > 0) {
          const res = await col.insertMany(docArray);
          console.log(`✅ Collection [${colName.padEnd(14)}] : ${res.insertedCount} documents insérés.`);
        }
      }
    }

    console.log('\n================================================================');
    console.log(' 🎉 Initialisation MongoDB terminée avec succès !');
    console.log('================================================================\n');
  } catch (err) {
    console.error('❌ Erreur lors de l\'initialisation MongoDB :', err.message);
  } finally {
    await client.close();
  }
}

seedMongo();
