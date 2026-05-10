import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Shield, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getCartCount, setLoggedIn, isAdmin, getCurrentUser } from '../utils/localStorage';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [adminUser, setAdminUser] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const update = () => setCartCount(getCartCount());
    update();
    window.addEventListener('storage', update);
    window.addEventListener('cartUpdated', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('cartUpdated', update);
    };
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setAdminUser(isAdmin());
    const user = getCurrentUser();
    setUserEmail(user?.email || '');
  }, [location]);

  const handleLogout = () => {
    setLoggedIn(false);
    navigate('/');
  };

  // Base links for everyone
  const baseLinks = [
    { to: '/products', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
  ];

  // Admin-only link
  const adminLink = { to: '/admin', label: 'Admin', icon: <Shield size={14} /> };
  const links = adminUser ? [...baseLinks, adminLink] : baseLinks;

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-white border-b border-slate-100'}`}>
      <div className="page-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/products" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-primary tracking-tight">BM<span className="text-accent">.</span></span>
            <span className="hidden sm:block text-xs font-mono text-slate-400 tracking-widest uppercase">Store</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-sm
                  ${isActive(link.to)
                    ? 'text-primary bg-slate-50 border-b-2 border-accent'
                    : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                  }`}
              >
                {link.icon && link.icon}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* User badge */}
            {userEmail && (
              <div className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-sm
                ${adminUser ? 'bg-accent/10 text-accent border border-accent/20' : 'bg-slate-100 text-slate-500'}`}>
                {adminUser ? <Shield size={11} /> : null}
                {adminUser ? 'Admin' : userEmail.split('@')[0]}
              </div>
            )}

            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-primary transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-mono font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              onClick={handleLogout}
              className="hidden md:flex items-center gap-1.5 text-sm text-slate-400 hover:text-red-500 transition-colors px-3 py-2"
            >
              <LogOut size={15} />
              Logout
            </button>

            <button className="md:hidden p-2 text-slate-600" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="page-container py-3 flex flex-col gap-1">
              {links.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-sm transition-colors
                    ${isActive(link.to) ? 'text-primary bg-slate-50' : 'text-slate-600 hover:text-primary'}`}
                >
                  {link.icon && link.icon}
                  {link.label}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-3 text-sm text-red-500 font-medium"
              >
                <LogOut size={15} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
