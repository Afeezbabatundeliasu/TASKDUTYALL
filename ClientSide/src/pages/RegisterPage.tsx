import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: false });
    setServerError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    let hasError = false;
    const newErrors = { name: false, email: false, password: false, confirmPassword: false };

    if (!form.name.trim() || form.name.length < 2) {
      newErrors.name = true;
      hasError = true;
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      newErrors.email = true;
      hasError = true;
    }
    if (!form.password.trim() || form.password.length < 8) {
      newErrors.password = true;
      hasError = true;
    }
    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = true;
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/my-tasks');
    } catch (err: any) {
      setServerError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden min-h-screen bg-[#FCFAFF] flex">
      
      {/* Left Brand Panel — Unique Split Layout (different from Login/Cover) */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#974FD0] via-[#7E3BB8] to-[#4F1D78] flex-col justify-between p-10 xl:p-12 text-white overflow-hidden"
      >
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 25, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 -right-16 w-96 h-96 rounded-full bg-[#E9D8FD]/20 blur-3xl"
        />

        {/* Brand */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center font-[Poppins] font-bold text-xl">
            T
          </div>
          <span className="font-[Poppins] font-bold text-2xl tracking-tight">TaskDuty</span>
        </div>

        {/* Middle text */}
        <div className="relative z-10 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-sm mb-5"
          >
            <Sparkles className="w-4 h-4" />
            Start organizing smarter
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-[Poppins] text-4xl font-bold leading-tight mb-4"
          >
            Create your workspace and take control of every task.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-white/80 text-base leading-relaxed"
          >
            Join TaskDuty to plan, prioritize, and complete your daily goals with clarity and calm.
          </motion.p>
        </div>

        {/* Perks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="relative z-10 flex flex-col gap-3 text-sm text-white/85"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#E9D8FD]" />
            Unlimited personal tasks
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#E9D8FD]" />
            Deadline tracking & progress
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#E9D8FD]" />
            Clean, distraction-free interface
          </div>
        </motion.div>
      </motion.div>

      {/* Right Form Panel */}
      <div className="relative w-full lg:w-1/2 flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#974FD0]/[0.05] blur-3xl" />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA]"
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

          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="font-[Poppins] text-2xl sm:text-3xl font-bold text-[#292929] mb-6"
          >
            Create Account
          </motion.h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
            >
              <label className="block text-sm font-medium text-[#292929] mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
                  errors.name
                    ? 'border-red-500 placeholder-red-500'
                    : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
                }`}
              />
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm mt-1"
                >
                  {!form.name.trim() ? 'Name cannot be left blank' : 'Name must be at least 2 characters'}
                </motion.p>
              )}
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.28, duration: 0.35 }}
            >
              <label className="block text-sm font-medium text-[#292929] mb-1">Email Address</label>
              <input
                type="text"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
                  errors.email
                    ? 'border-red-500 placeholder-red-500'
                    : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
                }`}
              />
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm mt-1"
                >
                  {!form.email.trim() ? 'Email cannot be left blank' : 'Please enter a valid email address'}
                </motion.p>
              )}
            </motion.div>

            {/* Password */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.36, duration: 0.35 }}
              className="relative"
            >
              <label className="block text-sm font-medium text-[#292929] mb-1">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
                  errors.password
                    ? 'border-red-500 placeholder-red-500'
                    : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10.5 transform -translate-y-1/2 text-[#737171] hover:text-[#974FD0] focus:outline-none transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm mt-1"
                >
                  {!form.password.trim() ? 'Password cannot be left blank' : 'Password must be at least 8 characters'}
                </motion.p>
              )}
            </motion.div>

            {/* Confirm Password */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.44, duration: 0.35 }}
              className="relative"
            >
              <label className="block text-sm font-medium text-[#292929] mb-1">Confirm Password</label>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-2 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 transition ${
                  errors.confirmPassword
                    ? 'border-red-500 placeholder-red-500'
                    : 'border-[#E9D8FD] bg-[#FAF7FE] focus:border-[#974FD0] focus:ring-[#974FD0]/25'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-10.5 transform -translate-y-1/2 text-[#737171] hover:text-[#974FD0] focus:outline-none transition-colors"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              {errors.confirmPassword && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm mt-1"
                >
                  Passwords do not match
                </motion.p>
              )}
            </motion.div>

            {/* Server error */}
            {serverError && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm"
              >
                {serverError}
              </motion.p>
            )}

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
                  Registering...
                </>
              ) : (
                'Register'
              )}
            </motion.button>
          </form>

          <p className="text-center text-sm text-[#737171] mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-[#974FD0] font-medium hover:underline hover:text-[#843eb8]">
              Login
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;