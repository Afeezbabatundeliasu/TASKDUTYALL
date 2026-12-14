import dotenv from 'dotenv';
dotenv.config(); // MUST be first

import dns from 'dns';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import connectDB from './config/db';
import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';

const isVercel = Boolean(process.env.VERCEL);

// Only needed on some local networks whose DNS can't resolve MongoDB "mongodb+srv" addresses.
// Never on Vercel: overriding DNS there can break the database connection.
if (!isVercel) {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}

const app = express();

// Allowed frontends. Add more (e.g. a custom domain) in the CLIENT_URLS env var, comma-separated.
const allowedOrigins = [
  'https://taskduty-tan.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
  ...(process.env.CLIENT_URLS ?? '').split(',').map((s) => s.trim()).filter(Boolean),
];

// cors() also answers the browser's preflight (OPTIONS) requests, so no extra app.options() is needed.
// (Express 5 crashes on app.options('*', ...): '*' is no longer a valid path.)
app.use(
  cors({
    origin: (origin, callback) => {
      // No origin = curl/Postman/server-to-server. Unknown origins get no CORS headers (browser blocks them)
      // instead of an error that turns into a 500.
      callback(null, !origin || allowedOrigins.includes(origin));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Health check: open https://<your-api>.vercel.app/ in a browser to see if the server is up.
app.get('/', (_req, res) => {
  res.json({ ok: true, service: 'TaskDuty API' });
});

// Connect to MongoDB per request (reuses the connection on warm Vercel functions)
app.use(async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes); // taskRoutes applies `protect` itself

// Unknown routes → JSON 404 (instead of Express's HTML page)
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Any error → JSON, so the client can show a message
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err);
  const dbDown = /mongo|ECONNREFUSED|querySrv|ENOTFOUND|timed out/i.test(err.message);
  res.status(dbDown ? 503 : 500).json({
    error: dbDown ? 'Database unavailable. Please try again shortly.' : 'Something went wrong. Please try again.',
  });
});

// Local dev only: connect to MongoDB FIRST, then start listening.
// If the database can't be reached, the server doesn't start, so you know straight away.
// (On Vercel there is no app.listen: the exported app handles each request and connects on demand.)
if (!isVercel) {
  const PORT = Number(process.env.PORT) || 5000;

  const start = async () => {
    console.log('⏳ Connecting to MongoDB...');
    try {
      await connectDB();
    } catch {
      console.error('\n❌ Server NOT started: MongoDB is not connected (see the reason above).\n');
      process.exit(1); // ts-node-dev waits for you to fix .env or code, then retries
    }
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  };

  start();
}

export default app;
