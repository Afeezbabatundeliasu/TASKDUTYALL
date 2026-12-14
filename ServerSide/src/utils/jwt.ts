import jwt from 'jsonwebtoken';
import crypto from 'crypto';

// Read the secret when it's needed, not when the file loads.
// Before: a missing JWT_SECRET crashed the whole server on startup (every route failed).
// Now: only login/register/protected routes fail, with a clear message in the Vercel logs.
const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return secret;
};

// GENERATE JWT — used after login. Sent to the frontend and stored in localStorage.
export const generateToken = (userId: string): string => {
  return (jwt.sign as any)({ userId }, getSecret(), { expiresIn: process.env.JWT_EXPIRE || '7d' });
};

export const verifyToken = (token: string): { userId: string } => {
  return jwt.verify(token, getSecret()) as { userId: string };
};

// GENERATE RANDOM TOKEN — used for email verify & password reset.
// The raw token goes in the email link; the hashed token is stored in the database.
export const generateRandomToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};

// HASH TOKEN — before storing in the database
export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};
