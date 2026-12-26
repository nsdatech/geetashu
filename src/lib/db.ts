import mongoose from "mongoose";

/** Read lazily: the site must build and run with no .env.local. */
export function isDatabaseConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

const store = globalThis as typeof globalThis & {
  mongoosePromise?: Promise<typeof mongoose>;
};

/** One shared connection per server instance. */
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  store.mongoosePromise ??= mongoose
    .connect(uri, { serverSelectionTimeoutMS: 8000 })
    .catch((error: unknown) => {
      store.mongoosePromise = undefined; // let the next request try again
      throw error;
    });
  return store.mongoosePromise;
}
