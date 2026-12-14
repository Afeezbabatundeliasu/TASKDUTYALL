import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../services/authApi';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react';
import axios from 'axios';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    // Clear any stale auth token before the public reset request
    delete axios.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');

    try {
      await forgotPassword(email);
      setMessage('Password reset link sent! Check your email.');
      setEmail('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 py-10">
      
      {/* Ultra-light Background Brand Watermark (matches Login/Cover) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
        <div className="flex items-center gap-8 scale-[0.4] sm:scale-[0.65] lg:scale-100">
          <div className="w-64 h-64 rounded-[48px] border-[10px] border-[#E9D8FD] flex items-center justify-center">
            <span className="font-[Poppins] font-bold text-[180px] leading-none text-[#E9D8FD]">
              T
            </span>
          </div>
          <span className="font-[Poppins] font-bold text-[140px] leading-none text-[#E9D8FD] tracking-tight">
            TaskDuty
          </span>
        </div>
      </div>

      {/* Barely-there soft glow */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#974FD0]/[0.03] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#974FD0]/[0.03] blur-3xl" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] w-full max-w-md"
      >
        {/* Close X to Home */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          type="button"
          onClick={() => navigate('/')}
          aria-label="Close and go back to home"
          className="absolute top-4 right-4 p-2 rounded-full text-[#737171] hover:text-[#974FD0] hover:bg-[#F5EEFC] transition-colors"
        >
          <X className="w-5 h-5" />
        </motion.button>

        {/* Icon Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F5EEFC] border border-[#E9D8FD] flex items-center justify-center"
        >
          <ShieldCheck className="w-7 h-7 text-[#974FD0]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="font-[Poppins] text-2xl sm:text-3xl font-bold text-center text-[#292929] mb-2"
        >
          Reset Password
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-[Poppins] text-sm text-center text-[#737171] mb-6"
        >
          Enter your email address and we'll send you a link to reset your password.
        </motion.p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
          >
            <label className="block text-sm font-[Poppins] font-medium text-[#292929] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#974FD0] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className={`w-full pl-10 pr-4 py-2.5 border-2 rounded-xl bg-[#FAF7FE] text-[#292929] focus:outline-none focus:ring-2 transition ${
                  error
                    ? 'border-red-500 placeholder-red-400'
                    : 'border-[#E9D8FD] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
                }`}
                required
              />
            </div>
          </motion.div>

          {/* Success Message */}
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-sm font-[Poppins]"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {message}
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl text-sm font-[Poppins]"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02, boxShadow: '0px 8px 20px rgba(151, 79, 208, 0.35)' }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-[Poppins] font-medium py-2.5 rounded-xl transition duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Reset Link
              </>
            )}
          </motion.button>
        </form>

        <p className="text-center text-sm font-[Poppins] text-[#737171] mt-5">
          Remember your password?{' '}
          <Link to="/login" className="text-[#974FD0] font-medium hover:underline hover:text-[#843eb8]">
            Back to Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;