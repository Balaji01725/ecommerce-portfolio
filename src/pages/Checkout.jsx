import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, MessageCircle, Mail, ArrowLeft, Loader } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getCart, clearCart } from '../utils/localStorage';
import { sendWhatsAppOrder } from '../utils/whatsapp';
import { sendOrderEmail } from '../utils/email';

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [errors, setErrors] = useState({});
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.phone.trim() || form.phone.length < 10) errs.phone = 'Valid phone number required';
    if (!form.address.trim()) errs.address = 'Address is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setEmailError('');

    try {
      const ordNum = sendWhatsAppOrder(form, cart, total);
      setOrderNumber(ordNum);

      const emailResult = await sendOrderEmail(form, cart, total, ordNum);
      if (!emailResult.success) {
        setEmailError('⚠️ Order placed via WhatsApp, but email failed. Check browser console (F12) for details.');
      }

      clearCart();
      window.dispatchEvent(new Event('cartUpdated'));
      setSuccess(true);
    } catch (err) {
      console.error('Checkout error:', err);
      setEmailError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, label, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">{label}</label>
      <input
        type={type}
        className={`input-field ${errors[key] ? 'border-red-400' : ''}`}
        placeholder={placeholder}
        value={form[key]}
        onChange={e => {
          setForm({ ...form, [key]: e.target.value });
          if (errors[key]) setErrors({ ...errors, [key]: '' });
        }}
      />
      {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
    </div>
  );

  if (success) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="text-center px-6 max-w-md"
          >
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-accent" />
            </div>
            <h1 className="font-display text-3xl font-bold text-primary mb-3">Order Placed!</h1>
            <p className="text-slate-500 font-body mb-2">
              Your order <span className="font-mono text-primary font-semibold">#{orderNumber}</span> has been placed.
            </p>
            <p className="text-sm text-slate-400 mb-8">
              We've opened WhatsApp with your order details and sent a confirmation email to <strong>{form.email}</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="page-container py-10">
          <Link to="/cart" className="flex items-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors mb-6 font-body">
            <ArrowLeft size={16} /> Back to Cart
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div>
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">Step 2 of 2</p>
              <h1 className="font-display text-3xl font-bold text-primary">Checkout</h1>
            </div>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-400 mb-4">Your cart is empty.</p>
              <Link to="/products" className="btn-primary">Shop Now</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Form */}
              <div>
                <h2 className="font-display text-lg font-semibold text-primary mb-5">Delivery Details</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {field('name', 'Full Name', 'text', 'John Doe')}
                  {field('email', 'Email Address', 'email', 'john@example.com')}
                  {field('phone', 'Phone Number', 'tel', '+91 98765 43210')}
                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Delivery Address</label>
                    <textarea
                      rows={3}
                      className={`input-field resize-none ${errors.address ? 'border-red-400' : ''}`}
                      placeholder="123 Main Street, City, State - PIN"
                      value={form.address}
                      onChange={e => {
                        setForm({ ...form, address: e.target.value });
                        if (errors.address) setErrors({ ...errors, address: '' });
                      }}
                    />
                    {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                  </div>

                  <div className="bg-slate-50 border border-slate-200 p-4 space-y-2">
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">On Submit:</p>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <MessageCircle size={15} className="text-accent" />
                      WhatsApp order sent to +91 93610 85876
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail size={15} className="text-accent" />
                      Email confirmation sent to your inbox
                    </div>
                  </div>

                  {emailError && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-700 text-xs px-4 py-3 rounded-sm">
                      {emailError}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-accent flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <><Loader size={16} className="animate-spin" /> Processing...</>
                    ) : (
                      <>Place Order — ₹{total.toLocaleString('en-IN')}</>
                    )}
                  </motion.button>
                </form>
              </div>

              {/* Order Summary */}
              <div>
                <h2 className="font-display text-lg font-semibold text-primary mb-5">Order Review</h2>
                <div className="card p-5 space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover bg-slate-50 flex-shrink-0"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100&h=100&fit=crop'; }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-medium text-sm text-primary truncate">{item.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Qty: {item.quantity || 1}</p>
                        <p className="font-mono font-semibold text-sm text-primary mt-1">
                          ₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                    <span className="font-body font-semibold text-primary">Total</span>
                    <span className="font-mono text-xl font-bold text-primary">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
