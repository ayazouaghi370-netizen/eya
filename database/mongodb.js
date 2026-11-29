// LocalHub Tunisie — MongoDB Database Adapter
import dotenv from 'dotenv';
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/localhub';
const DB_NAME = process.env.MONGODB_DB_NAME || 'localhub';

let client = null;
let db = null;
let isConnected = false;

export async function connectMongo() {
  if (isConnected && db) return db;

  try {
    const { MongoClient } = await import('mongodb');
    client = new MongoClient(MONGODB_URI, {
      serverSelectionTimeoutMS: 2500,
      connectTimeoutMS: 2500
    });

    await client.connect();
    db = client.db(DB_NAME);
    isConnected = true;
    console.log(`[MongoDB] ✅ Connecté avec succès à MongoDB sur : ${MONGODB_URI}`);
    return db;
  } catch (err) {
    console.warn(`[MongoDB] ⚠️ Connexion MongoDB indisponible (${err.message}). Utilisation du mode résilient local.`);
    isConnected = false;
    return null;
  }
}

export function getDb() {
  return db;
}

export function isMongoConnected() {
  return isConnected;
}

export async function closeMongo() {
  if (client) {
    await client.close();
    isConnected = false;
  }
}
