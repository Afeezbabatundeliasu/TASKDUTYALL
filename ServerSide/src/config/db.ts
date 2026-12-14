import mongoose from 'mongoose';

// One shared connection promise. On Vercel, a warm function reuses it,
// and parallel requests wait for the same connection instead of opening several.
let connection: Promise<typeof mongoose> | null = null;

// Plain-English reason for the most common connection errors
const explain = (message: string): string => {
  if (/bad auth|authentication failed/i.test(message))
    return 'Wrong username or password in MONGODB_URI. If the password has special characters (@ # / : ?), URL-encode them.';
  if (/querySrv|ENOTFOUND|EAI_AGAIN/i.test(message))
    return 'Could not look up the cluster address. Check the cluster name in MONGODB_URI and your internet connection.';
  if (/whitelist|IP address|Server selection timed out|could not connect to any servers/i.test(message))
    return "Atlas is blocking this computer. Atlas → Network Access → add your current IP (or 0.0.0.0/0 for Vercel).";
  return 'Check MONGODB_URI in ServerSide/.env.';
};

const connectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) return; // already connected

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.error('❌ MongoDB: MONGODB_URI is missing from ServerSide/.env');
    throw new Error('MONGODB_URI is not defined in the environment');
  }

  if (!connection) {
    connection = mongoose.connect(uri, {
      // Fail in 8s (not 30s) so errors show quickly and beat Vercel's function timeout
      serverSelectionTimeoutMS: 8000,
    });
  }

  try {
    await connection;
    const { host, name } = mongoose.connection;
    console.log(`✅ MongoDB connected (${host}/${name})`);
  } catch (error) {
    connection = null; // let the next attempt try again
    const message = (error as Error).message;
    console.error(`❌ MongoDB connection error: ${message}`);
    console.error(`   → ${explain(message)}`);
    // Don't call process.exit here: on Vercel it would kill the function
    throw error;
  }
};

export default connectDB;
