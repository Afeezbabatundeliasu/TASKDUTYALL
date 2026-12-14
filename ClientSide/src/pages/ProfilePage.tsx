import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, fetchTasks, fetchTrashedTasks } from '../services/api';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ClipboardList,
  Trash2,
  Sparkles,
  Save,
  Camera,
  X,
} from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Profile picture state (stored in localStorage)
  const [avatar, setAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Live task stats
  const [stats, setStats] = useState({ total: 0, completed: 0, inBin: 0 });

  useEffect(() => {
    const savedAvatar = localStorage.getItem('profilePicture');
    if (savedAvatar) setAvatar(savedAvatar);

    const loadStats = async () => {
      try {
        const [active, trashed] = await Promise.all([
          fetchTasks(),
          fetchTrashedTasks(),
        ]);
        setStats({
          total: active.length + trashed.length,
          completed: active.filter((t: any) => t.completed).length,
          inBin: trashed.length,
        });
      } catch (err) {
        console.error('Stats load failed', err);
      }
    };
    loadStats();
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please choose a valid image file');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be under 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setAvatar(base64);
      localStorage.setItem('profilePicture', base64);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const removeAvatar = () => {
    setAvatar(null);
    localStorage.removeItem('profilePicture');
  };

  // Password strength
  const getStrength = (pwd: string) => {
    if (!pwd) return { label: '', pct: 0, color: 'bg-gray-200' };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) return { label: 'Weak', pct: 25, color: 'bg-red-500' };
    if (score === 2) return { label: 'Fair', pct: 55, color: 'bg-amber-500' };
    if (score === 3) return { label: 'Good', pct: 80, color: 'bg-[#974FD0]' };
    return { label: 'Strong', pct: 100, color: 'bg-emerald-500' };
  };
  const strength = getStrength(newPassword);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const updatedUser = await updateProfile({
        name: name !== user?.name ? name : undefined,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined,
      });

      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      const newUser = { ...storedUser, name: updatedUser.name };
      localStorage.setItem('user', JSON.stringify(newUser));

      setMessage('Profile updated successfully!');
      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const initial = (user?.name || name || 'U').charAt(0).toUpperCase();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FCFAFF] via-white to-[#F9F5FF] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Decorative glows */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-24 left-10 w-56 h-56 rounded-full bg-[#974FD0]/[0.06] blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-16 right-10 w-72 h-72 rounded-full bg-[#E9D8FD]/40 blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-[Poppins] font-bold text-[#292929] flex items-center gap-2">
            Profile
            <Sparkles className="w-6 h-6 text-[#974FD0]" />
          </h1>
          <p className="text-[#737171] font-[Poppins] text-sm mt-1">
            Manage your personal information and account security.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* LEFT: Identity + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-2 space-y-5 lg:sticky lg:top-8"
          >
            {/* Identity Card */}
            <div className="relative bg-white rounded-3xl p-6 shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] overflow-hidden text-center">
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-r from-[#974FD0] via-[#B27AE8] to-[#E9D8FD]" />

              <div className="relative pt-6">
                {/* Avatar with upload button */}
                <div className="relative w-28 h-28 mx-auto">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="w-28 h-28 rounded-full bg-[#F5EEFC] border-4 border-white shadow-lg overflow-hidden flex items-center justify-center"
                  >
                    {avatar ? (
                      <img
                        src={avatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-[Poppins] font-bold text-[#974FD0]">
                        {initial}
                      </span>
                    )}
                  </motion.div>

                  {/* Camera button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Upload profile picture"
                    className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#974FD0] text-white flex items-center justify-center shadow-lg border-2 border-white hover:bg-[#843eb8] transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                  </motion.button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </div>

                {/* Remove photo link */}
                {avatar && (
                  <button
                    type="button"
                    onClick={removeAvatar}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-[Poppins] text-red-500 hover:text-red-600 hover:underline"
                  >
                    <X className="w-3.5 h-3.5" />
                    Remove photo
                  </button>
                )}

                <h2 className="font-[Poppins] font-bold text-xl text-[#292929] mt-4">
                  {user?.name || name || 'Your Name'}
                </h2>
                <p className="font-[Poppins] text-sm text-[#737171] flex items-center justify-center gap-1.5 mt-1">
                  <Mail className="w-4 h-4 text-[#974FD0]" />
                  {user?.email || 'email@example.com'}
                </p>
                <span className="inline-block mt-3 text-xs font-[Poppins] font-medium bg-[#F5EEFC] text-[#974FD0] px-3 py-1 rounded-full">
                  TaskDuty Member
                </span>
              </div>
            </div>

            {/* Live Stats Card */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md shadow-[#974FD0]/5 border border-[#F0E4FA] grid grid-cols-3 gap-2 sm:gap-3">
              <div className="text-center">
                <ClipboardList className="w-5 h-5 text-[#974FD0] mx-auto mb-1" />
                <p className="text-xl font-bold text-[#292929] font-[Poppins]">{stats.total}</p>
                <p className="text-xs text-[#737171] font-[Poppins]">Total</p>
              </div>
              <div className="text-center border-x border-[#F0E4FA]">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-[#292929] font-[Poppins]">{stats.completed}</p>
                <p className="text-xs text-[#737171] font-[Poppins]">Done</p>
              </div>
              <div className="text-center">
                <Trash2 className="w-5 h-5 text-[#974FD0] mx-auto mb-1" />
                <p className="text-xl font-bold text-[#292929] font-[Poppins]">{stats.inBin}</p>
                <p className="text-xs text-[#737171] font-[Poppins]">In Bin</p>
              </div>
            </div>

            {/* Security Tip */}
            <div className="bg-[#F5EEFC]/60 border border-[#E9D8FD] rounded-2xl p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#974FD0] shrink-0 mt-0.5" />
              <div>
                <p className="font-[Poppins] font-semibold text-sm text-[#292929]">
                  Password Tip
                </p>
                <p className="font-[Poppins] text-xs text-[#737171] mt-1 leading-relaxed">
                  Leave the new password blank if you only want to update your name. To change it, enter your current password first.
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Edit Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            onSubmit={handleUpdate}
            className="lg:col-span-3 bg-white p-5 sm:p-8 rounded-3xl shadow-xl shadow-[#974FD0]/10 border border-[#F0E4FA] space-y-6"
          >
            <h2 className="font-[Poppins] text-xl font-semibold text-[#292929]">
              Account Settings
            </h2>

            {/* Name */}
            <div>
              <label className="block text-sm font-[Poppins] font-semibold text-[#292929] mb-2">
                Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#974FD0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition"
                />
              </div>
            </div>

            {/* Current Password */}
            <div>
              <label className="block text-sm font-[Poppins] font-semibold text-[#292929] mb-2">
                Current Password{' '}
                <span className="text-xs font-normal text-[#737171]">
                  (required to change password)
                </span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#974FD0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737171] hover:text-[#974FD0] transition-colors"
                >
                  {showCurrent ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-[Poppins] font-semibold text-[#292929] mb-2">
                New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#974FD0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showNew ? 'text' : 'password'}
                  placeholder="Leave blank to keep current"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2.5 border-2 border-[#E9D8FD] bg-[#FAF7FE] rounded-xl text-[#292929] focus:outline-none focus:border-[#974FD0] focus:ring-2 focus:ring-[#974FD0]/25 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737171] hover:text-[#974FD0] transition-colors"
                >
                  {showNew ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {newPassword && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5"
                >
                  <div className="flex justify-between text-xs font-[Poppins] mb-1">
                    <span className="text-[#737171]">Password strength</span>
                    <span className="font-semibold text-[#292929]">{strength.label}</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#F0E4FA] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${strength.pct}%` }}
                      transition={{ duration: 0.4 }}
                      className={`h-full ${strength.color}`}
                    />
                  </div>
                </motion.div>
              )}
            </div>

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
              whileHover={{ scale: 1.02, boxShadow: '0px 10px 24px rgba(151, 79, 208, 0.35)' }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-[#974FD0] hover:bg-[#843eb8] text-[#FAF9FB] font-[Poppins] font-semibold py-3 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Update Profile
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;