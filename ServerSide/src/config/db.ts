import mongoose from 'mongoose';

// One shared connection promise. On Vercel, a warm function reuses it,
// and parallel requests wait for the same connection instead of opening several.
let connection: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) return; // already connected

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not defined in the environment');
  }

  if (!connection) {
    connection = mongoose.connect(uri, {
      // Fail in 8s (not 30s) so the error reaches the user before Vercel's function timeout
      serverSelectionTimeoutMS: 8000,
    });
  }

  try {
    await connection;
    console.log('MongoDB connected');
  } catch (error) {
    connection = null; // let the next request try again
    console.error('MongoDB connection error:', error);
    // Don't call process.exit(1): it kills the Vercel function
    throw error;
  }
};

export default connectDB;
