import { MongoClient, type Collection, type Document } from "mongodb";

const uri = process.env.MONGODB_URI?.trim() || "";
const dbName = process.env.MONGODB_DB?.trim() || "durai-brothers";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  return Boolean(uri);
}

async function getMongoClient(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalThis._mongoClientPromise) {
      const client = new MongoClient(uri);
      globalThis._mongoClientPromise = client.connect();
    }
    return globalThis._mongoClientPromise;
  }

  const client = new MongoClient(uri);
  return client.connect();
}

export async function getBookingsCollection<
  T extends Document = Document,
>(): Promise<Collection<T>> {
  const client = await getMongoClient();
  return client.db(dbName).collection<T>("bookings");
}
