import mongoose from "mongoose";

/**
 * Connect to MongoDB Atlas (or configured MONGO_URI) with explicit validation.
 * @param {string} mongoUri
 * @returns {Promise<typeof mongoose>}
 */
export async function connectDB(mongoUri) {
  if (!mongoUri) {
    throw new Error(
      "MONGO_URI environment variable is missing. Configure backend/.env before starting the server."
    );
  }

  mongoose.set("strictQuery", true);

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${conn.connection.host} (db: ${conn.connection.name})`);
  return conn;
}
