import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Group from '../../assets/Group 1.png';
import Ellipse from '../../assets/Ellipse 1.png';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the phone menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const loadAvatar = () => {
      const saved = localStorage.getItem('profilePicture');
      setAvatar(saved);
    };
    loadAvatar();
    window.addEventListener('storage', loadAvatar);
    return () => window.removeEventListener('storage', loadAvatar);
  }, [user]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative font-[Poppins] font-medium text-[16px] leading-none tracking-normal cursor-pointer transition-colors px-3 py-2 rounded-lg ${
      isActive
        ? 'text-[#974FD0] bg-[#F5EEFC]'
        : 'text-[#292929] hover:text-[#974FD0] hover:bg-[#F5EEFC]/60'
    }`;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 overflow-hidden bg-gradient-to-r from-white via-[#FAF7FE] to-[#F3EAFC] backdrop-blur-xl border-b border-[#E9D8FD]/70 shadow-sm shadow-[#974FD0]/5">
      
      {/* Decorative background layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft floating orbs */}
        <div className="absolute -top-16 -left-10 w-40 h-40 rounded-full bg-[#974FD0]/[0.07] blur-3xl" />
        <div className="absolute -bottom-20 right-20 w-52 h-52 rounded-full bg-[#E9D8FD]/50 blur-3xl" />
        <div className="absolute top-0 left-1/3 w-24 h-24 rounded-full bg-[#974FD0]/[0.05] blur-2xl" />

        {/* Faint brand letter watermark */}
        <span className="absolute -top-6 left-4 font-[Poppins] font-bold text-[110px] leading-none text-[#974FD0]/[0.03] select-none">
          T
        </span>
        <span className="absolute -bottom-10 right-40 font-[Poppins] font-bold text-[90px] leading-none text-[#974FD0]/[0.025] select-none">
          TaskDuty
        </span>
      </div>

      {/* Gradient bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#974FD0] via-[#B27AE8] to-transparent" />

      {/* Content */}
      <div className="container mx-auto w-11/12 relative z-10">
        <div className="flex flex-row justify-between items-center py-3">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.img
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-9 h-9 sm:w-10 sm:h-10"
              src={Group}
              alt="TaskDuty logo"
            />
            <span className="font-[Poppins] font-bold text-[22px] sm:text-[26px] leading-none max-[359px]:hidden tracking-tight bg-gradient-to-r from-[#2D0050] via-[#974FD0] to-[#2D0050] bg-clip-text text-transparent">
              TaskDuty
            </span>
          </Link>

          {/* Right side */}
          <nav aria-label="Main" className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <>
                <NavLink to="/new-task" className={(a) => `${linkClass(a)} hidden md:inline-block`}>
                  {({ isActive }) => (
                    <>
                      Create
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#974FD0] rounded-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>

                <NavLink to="/my-tasks" className={(a) => `${linkClass(a)} hidden md:inline-block`}>
                  {({ isActive }) => (
                    <>
                      Workspace
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#974FD0] rounded-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>

                <NavLink to="/bin" className={(a) => `${linkClass(a)} hidden md:inline-block`}>
                  {({ isActive }) => (
                    <>
                      Archive
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#974FD0] rounded-full"
                        />
                      )}
                    </>
                  )}
                </NavLink>

                {/* User profile pill */}
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 p-0.5 lg:pl-3 lg:pr-1 lg:py-1 rounded-full border border-[#E9D8FD] bg-white/70 hover:border-[#974FD0] hover:bg-[#F5EEFC] transition-all"
                  >
                    <span className="font-[Poppins] text-[#292929] text-[14px] font-medium hidden lg:block max-w-[140px] truncate">
                      {user.name}
                    </span>

                    <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#974FD0] bg-[#F5EEFC] flex items-center justify-center shrink-0">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt="User avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={Ellipse}
                          alt="User avatar"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </Link>
                </motion.div>

                {/* Logout (desktop; on phones it's in the menu) */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="hidden md:inline-flex items-center gap-1.5 font-[Poppins] text-sm text-[#737171] hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden lg:inline">Logout</span>
                </motion.button>

                {/* Phone menu button */}
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                  className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#292929] hover:bg-[#F5EEFC] hover:text-[#974FD0] transition-colors"
                >
                  {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="font-[Poppins] font-medium text-[15px] sm:text-[16px] text-white bg-[#974FD0] hover:bg-[#843eb8] px-4 sm:px-5 py-2 rounded-lg transition-colors shadow-md shadow-[#974FD0]/25"
                >
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>

        {/* Phone menu panel */}
        <AnimatePresence initial={false}>
          {user && menuOpen && (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 pb-4 pt-1 border-t border-[#E9D8FD]/70">
                {[
                  { to: '/new-task', label: 'Create task' },
                  { to: '/my-tasks', label: 'Workspace' },
                  { to: '/bin', label: 'Archive' },
                  { to: '/profile', label: 'Profile' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `font-[Poppins] font-medium text-[16px] px-3 py-3 rounded-lg transition-colors ${
                        isActive ? 'text-[#974FD0] bg-[#F5EEFC]' : 'text-[#292929] hover:bg-[#F5EEFC]/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 font-[Poppins] font-medium text-[16px] text-left px-3 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default NavBar;