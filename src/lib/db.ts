import clientPromise from './mongodb';
import { Paste } from './types';
import { nanoid } from 'nanoid';

const DB_NAME = 'pastebin';
const COLLECTION_NAME = 'pastes';

export async function createPaste(content: string, ttl_seconds?: number, max_views?: number, currentTime?: number): Promise<string> {
  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const collection = db.collection<Paste>(COLLECTION_NAME);

  // Ensure TTL index exists (idempotent)
  await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await collection.createIndex({ id: 1 }, { unique: true });

  const id = nanoid(8);
  const now = currentTime ? new Date(currentTime) : new Date();
  
  const paste: Paste = {
    id,
    content,
    createdAt: now,
    viewCount: 0,
  };

  if (ttl_seconds && ttl_seconds > 0) {
    paste.expiresAt = new Date(now.getTime() + ttl_seconds * 1000);
  }

  if (max_views && max_views > 0) {
    paste.maxViews = max_views;
  }

  await collection.insertOne(paste);
  return id;
}

export async function getPaste(id: string): Promise<Paste | null> {
  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const collection = db.collection<Paste>(COLLECTION_NAME);

  return collection.findOne({ id });
}

export async function incrementViewCount(id: string): Promise<void> {
  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const collection = db.collection<Paste>(COLLECTION_NAME);

  await collection.updateOne(
    { id },
    { $inc: { viewCount: 1 } }
  );
}

export async function getAndIncrementPaste(id: string, currentTime: number): Promise<Paste | null> {
  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const collection = db.collection<Paste>(COLLECTION_NAME);
  
  const now = new Date(currentTime);

  // Atomic find and update to ensure view limits and expiry are respected
  // We strictly filter by expiry and view count in the query
  const result = await collection.findOneAndUpdate(
    {
      id,
      $and: [
        // Expiry check: either no expiry set OR expiry is in future
        { $or: [ { expiresAt: { $exists: false } }, { expiresAt: { $gt: now } } ] },
        // View limit check: either no limit OR viewCount < maxViews
        { $or: [ { maxViews: { $exists: false } }, { $expr: { $lt: ["$viewCount", "$maxViews"] } } ] }
      ]
    },
    { $inc: { viewCount: 1 } },
    { returnDocument: 'after' }
  );

  return result as unknown as Paste | null;
}
