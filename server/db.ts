import mongoose from 'mongoose';

let isConnected = false;
let lastError: string | null = null;

export async function connectDatabase(): Promise<boolean> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    lastError = 'MONGODB_URI environment variable is missing';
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
    lastError = null;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.name}`);
    return true;
  } catch (err) {
    isConnected = false;
    lastError = err instanceof Error ? err.message : 'Connection failed';
    console.error('[DB] MongoDB connection error:', lastError);
    return false;
  }
}

export function getDatabaseStatus(): {
  connected: boolean;
  readyState: number;
  database: string | null;
  hasUri: boolean;
  error: string | null;
} {
  const state = mongoose.connection.readyState;
  return {
    connected: state === 1,
    readyState: state,
    database: state === 1 ? mongoose.connection.name : null,
    hasUri: Boolean(process.env.MONGODB_URI),
    error: state === 1 ? null : lastError,
  };
}
