import { Request, Response } from 'express';
import User from '../model/User';
import { generateToken } from '../utils/jwt';
import { AuthRequest } from '../middleWare/auth';
import crypto from 'crypto';
import { sendEmail } from '../services/emailService';
import { passwordResetEmailTemplate, verificationEmailTemplate } from '../utils/emailTemplates';

const normaliseEmail = (email: unknown) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

export const register = async (req: Request, res: Response) => {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = normaliseEmail(req.body?.email);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already in use' });

    // TEMPORARY: email verification is bypassed, so new users are verified straight away.
    // To turn it back on: generate a token with user.generateVerificationToken(), email it,
    // and leave isVerified false. One save instead of three.
    const user = new User({ name, email, password, isVerified: true });
    await user.save();

    const token = generateToken(user._id.toString());

    res.status(201).json({
      message: 'Registration successful. You can now log in.',
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Could not create your account. Please try again.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const email = normaliseEmail(req.body?.email);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Older accounts may have been saved with capital letters, so match either way
    const user = (await User.findOne({ email })) ?? (await User.findOne({ email: req.body.email }));
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user._id.toString());
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Could not log you in. Please try again.' });
  }
};

export const verifyEmail = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.params;
    const tokenString = Array.isArray(token) ? token[0] : token;
    if (!tokenString) {
      res.status(400).json({ error: 'Invalid token' });
      return;
    }
    const hashedToken = crypto.createHash('sha256').update(tokenString).digest('hex');
    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationExpires: { $gt: new Date() },
    });
    if (!user) {
      res.status(400).json({ error: 'Invalid or expired verification token' });
      return;
    }
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationExpires = undefined;
    await user.save();
    res.json({ message: 'Email verified successfully. You can now log in.' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user._id;
    const { name, currentPassword, newPassword } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    if (name) {
      user.name = name;
    }

    if (newPassword) {
      if (!currentPassword) {
        res.status(400).json({ error: 'Current password is required to change password' });
        return;
      }
      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch) {
        res.status(401).json({ error: 'Current password is incorrect' });
        return;
      }
      user.password = newPassword;
    }

    await user.save();

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const email = normaliseEmail(req.body?.email);
    const user = email ? await User.findOne({ email }) : null;

    // Same reply whether or not the account exists, so nobody can check who is registered
    if (!user) {
      res.json({ message: 'If that email has an account, a reset link is on its way.' });
      return;
    }

    // Generate reset token
    const resetToken = user.generatePasswordResetToken();
    await user.save();

    // Create reset URL
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

    // Send the email. If it fails, remove the unused token and tell the user plainly
    // (the exact Brevo reason is printed in the server terminal / Vercel logs).
    const emailContent = passwordResetEmailTemplate(user.name, resetUrl);
    try {
      await sendEmail(user.email, emailContent.subject, emailContent.html);
    } catch {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();
      res.status(502).json({ error: "We couldn't send the reset email right now. Please try again in a few minutes." });
      return;
    }

    res.json({ message: 'Password reset link sent to your email' });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    
    const tokenString = Array.isArray(token) ? token[0] : token;
    if (!tokenString) {
      res.status(400).json({ error: 'Invalid reset token' });
      return;
    }

    // Hash the token to compare with stored hash
    const hashedToken = crypto.createHash('sha256').update(tokenString).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) {
      res.status(400).json({ error: 'Invalid or expired reset token' });
      return;
    }

    // Set new password
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};