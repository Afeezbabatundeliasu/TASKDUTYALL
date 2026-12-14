import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, X } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState({ email: false, password: false });
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError({ ...error, [name]: false });
    setLoginError('');
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    let hasError = false;
    const newError = { email: false, password: false };

    if (!form.email.trim() || !form.email.includes('@')) {
      newError.email = true;
      hasError = true;
    }
    if (!form.password.trim() || form.password.length < 8) {
      newError.password = true;
      hasError = true;
    }

    if (hasError) {
      setError(newError);
      return;
    }

    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/my-tasks');
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Login failed. Please check your credentials.';
      setLoginError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 py-10">
      
      {/* Ultra-light Background Brand Watermark (matches CoverComp) */}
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

      {/* Login Card */}
      <motion.form
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] w-full max-w-md"
      >
        {/* Close X Button */}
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

        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="font-[Poppins] text-2xl sm:text-3xl font-bold text-center text-[#292929] mb-6"
        >
          Login
        </motion.h2>

        {/* Login Error Message */}
        {loginError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl"
          >
            <p className="text-red-600 text-sm text-center">{loginError}</p>
          </motion.div>
        )}

        {/* Email */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-4"
        >
          <label className="block text-sm font-medium text-[#292929] mb-1">Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
              error.email
                ? 'border-red-500 placeholder-red-500'
                : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
            }`}
          />
          {error.email && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm mt-1"
            >
              {!form.email.trim()
                ? 'Email cannot be left blank'
                : 'Please enter a valid email address'}
            </motion.p>
          )}
        </motion.div>

        {/* Password with Eye Toggle */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="relative mb-3"
        >
          <label className="block text-sm font-medium text-[#292929] mb-1">Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter your password (min 8 chars)"
            value={form.password}
            onChange={handleChange}
            className={`w-full px-4 py-2 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
              error.password
                ? 'border-red-500 placeholder-red-500'
                : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
            }`}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-10.75 transform -translate-y-1/2 text-[#737171] hover:text-[#974FD0] focus:outline-none transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
          {error.password && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm mt-1"
            >
              {!form.password.trim()
                ? 'Password cannot be left blank'
                : 'Password must be at least 8 characters'}
            </motion.p>
          )}
        </motion.div>

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <Link
            to="/forgot-password"
            className="text-sm text-[#974FD0] font-medium hover:underline hover:text-[#843eb8]"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: '0px 8px 20px rgba(151, 79, 208, 0.35)' }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-medium py-2.5 rounded-xl transition duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Logging in...
            </>
          ) : (
            'Login'
          )}
        </motion.button>

        <p className="text-center text-sm text-[#737171] mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#974FD0] font-medium hover:underline hover:text-[#843eb8]">
            Register
          </Link>
        </p>
      </motion.form>
    </div>
  );
};

export default LoginPage;