import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle, ShoppingBag, ShieldCheck, User } from 'lucide-react';
import { setLoggedIn } from '../utils/localStorage';

// Admin has a hardcoded password.
// Any OTHER email can log in with any password (4+ chars) as a regular user.
const ADMIN_EMAIL = 'balajimaharajan017@gmail.com';
const ADMIN_PASSWORD = 'admin123';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    const emailLower = form.email.trim().toLowerCase();

    if (emailLower === ADMIN_EMAIL) {
      // Admin must use the correct password
      if (form.password === ADMIN_PASSWORD) {
        setLoggedIn(true, 'admin', form.email.trim());
        navigate('/products');
      } else {
        setError('Incorrect admin password.');
      }
    } else {
      // Any other email — just needs 4+ char password
      if (form.password.length < 4) {
        setError('Password must be at least 4 characters.');
      } else {
        setLoggedIn(true, 'user', form.email.trim());
        navigate('/products');
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Left Panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex flex-1 bg-primary items-center justify-center relative overflow-hidden"
      >
        <div className="absolute top-20 left-20 w-40 h-40 rounded-full border border-slate-700 opacity-30" />
        <div className="absolute bottom-32 right-10 w-64 h-64 rounded-full border border-slate-700 opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-slate-700 opacity-10" />

        <div className="relative z-10 text-center px-12">
          <div className="w-16 h-16 bg-accent/10 border border-accent/30 rounded-sm flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={32} className="text-accent" />
          </div>
          <h1 className="font-display text-4xl font-bold text-white mb-4">BM Store</h1>
          <p className="text-slate-400 font-body text-sm leading-relaxed max-w-xs mx-auto">
            Sign in with your own email to shop, or use the admin account to manage products.
          </p>
          <div className="mt-8 space-y-3 text-left">
            <div className="bg-slate-800/60 border border-slate-700 rounded-sm p-3 flex items-start gap-3">
              <User size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-300 mb-0.5">Customer Login</p>
                <p className="text-xs text-slate-500">Any email + any password (4+ chars)</p>
              </div>
            </div>
            <div className="bg-slate-800/60 border border-accent/30 rounded-sm p-3 flex items-start gap-3">
              <ShieldCheck size={14} className="text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-mono text-accent mb-0.5">Admin Login</p>
                <p className="text-xs text-slate-500">Unlocks product management panel</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Panel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-primary">BM<span className="text-accent">.</span></h1>
          </div>

          <h2 className="font-display text-2xl font-bold text-primary mb-1">Welcome</h2>
          <p className="text-sm text-slate-500 font-body mb-8">Sign in to access the store</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="input-field pr-12"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3"
              >
                <AlertCircle size={16} />
                {error}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : 'Sign In'}
            </motion.button>
          </form>

          <div className="mt-6 space-y-2">
            <div className="p-3 bg-slate-50 border border-slate-200 flex items-start gap-2">
              <User size={13} className="text-slate-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-400">Use your own email + any password (4+ chars) to shop as a customer</p>
            </div>
            <div className="p-3 bg-green-50 border border-accent/30 flex items-start gap-2">
              <ShieldCheck size={13} className="text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-mono text-accent mb-0.5">Admin</p>
                <p className="text-xs text-slate-500">balajimaharajan017@gmail.com / admin123</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
