import mongoose from 'mongoose';

let isConnected = false;

export async function connectDatabase(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[DB] MONGODB_URI is not set in environment.');
    return false;
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    isConnected = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.name}`);
    return true;
  } catch (err) {
    isConnected = false;
    console.error('[DB] MongoDB connection error:', err instanceof Error ? err.message : err);
    return false;
  }
}

export function getDatabaseStatus(): {
  connected: boolean;
  readyState: number;
  database: string | null;
} {
  const state = mongoose.connection.readyState;
  return {
    connected: state === 1,
    readyState: state,
    database: state === 1 ? mongoose.connection.name : null,
  };
}
