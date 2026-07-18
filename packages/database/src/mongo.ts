import { MongoClient, Db } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/assetsphere';
const DB_NAME = process.env.MONGODB_DB || 'assetsphere';

let client: MongoClient | null = null;
let db: Db | null = null;

export async function connect() {
  if (db && client) return db;
  client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db(DB_NAME);
  return db;
}

export async function disconnect() {
  if (!client) return;
  await client.close();
  client = null;
  db = null;
}

export default { connect, disconnect };
