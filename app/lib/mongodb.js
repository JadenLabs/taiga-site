import mongoose from "mongoose";

// The bot connects to "main" in production (see src/database/database.py).
// The site is read-only and targets the same database.
const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.MONGO_DB_NAME || "main";

if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is not set");
}

// Cache the connection across hot reloads in dev and across lambda invocations
// on Vercel - the standard serverless Mongoose pattern.
let cached = global._mongoose;
if (!cached) {
    cached = global._mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(MONGO_URI, {
                dbName: DB_NAME,
                bufferCommands: false,
                serverSelectionTimeoutMS: 8000,
            })
            .then((m) => m);
    }

    try {
        cached.conn = await cached.promise;
    } catch (err) {
        cached.promise = null;
        throw err;
    }

    return cached.conn;
}
