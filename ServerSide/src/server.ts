import dotenv from 'dotenv';
dotenv.config(); // MUST be the very first thing that executes

import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express';
import cors from 'cors';
import connectDB from './config/db';
import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';
import { protect } from './middleWare/auth';

connectDB();

const app = express();

// CORS configuration - must be before routes
const allowedOrigins = [
  'https://taskduty-tan.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl) or listed origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Handle preflight OPTIONS requests explicitly
app.options('*', cors());

app.use(express.json());

// Auth routes FIRST (public - no protection needed)
app.use('/api/auth', authRoutes);

// Task routes (protected)
app.use('/api/tasks', protect, taskRoutes);

// Local development server only (Vercel ignores this in production)
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;