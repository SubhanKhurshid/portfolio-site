import mongoose from "mongoose";

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
const g = globalThis as unknown as { mongoose?: Cache };
const cached: Cache = (g.mongoose ??= { conn: null, promise: null }); // survives hot reloads and warm lambdas

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing");
  cached.promise ??= mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB ?? "portfolio-subhan",
    bufferCommands: false,
    serverSelectionTimeoutMS: 8000, // fail fast to the error page instead of hanging 30 s
  });
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null; // retry on the next request instead of failing forever
    throw e;
  }
  return cached.conn;
}
