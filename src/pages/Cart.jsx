import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getCart, removeFromCart, updateQuantity } from '../utils/localStorage';

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleRemove = (id) => {
    const updated = removeFromCart(id);
    setCart(updated);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleQty = (id, qty) => {
    const updated = updateQuantity(id, qty);
    setCart(updated);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="page-container py-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-1">Your</p>
              <h1 className="font-display text-3xl font-bold text-primary">Shopping Cart</h1>
            </div>
            {cart.length > 0 && (
              <span className="font-mono text-sm text-slate-400">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
            )}
          </div>

          {cart.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <ShoppingBag size={48} className="text-slate-200 mx-auto mb-4" />
              <h2 className="font-display text-2xl text-slate-300 mb-3">Your cart is empty</h2>
              <p className="text-sm text-slate-400 mb-6">Add some products to get started</p>
              <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                Browse Products <ArrowRight size={16} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence>
                  {cart.map(item => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="card flex gap-4 p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover flex-shrink-0 bg-slate-50"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=200&h=200&fit=crop'; }}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold text-primary text-sm mb-1 truncate">{item.name}</h3>
                        {item.category && (
                          <span className="text-xs font-mono text-slate-400 uppercase">{item.category}</span>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          {/* Qty */}
                          <div className="flex items-center gap-2 border border-slate-200">
                            <button
                              onClick={() => handleQty(item.id, (item.quantity || 1) - 1)}
                              className="p-2 text-slate-500 hover:text-primary hover:bg-slate-50 transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center font-mono text-sm">{item.quantity || 1}</span>
                            <button
                              onClick={() => handleQty(item.id, (item.quantity || 1) + 1)}
                              className="p-2 text-slate-500 hover:text-primary hover:bg-slate-50 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-mono font-semibold text-primary">
                              ₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}
                            </span>
                            <button
                              onClick={() => handleRemove(item.id)}
                              className="text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Summary */}
              <div>
                <div className="card p-6 sticky top-24">
                  <h2 className="font-display text-lg font-bold text-primary mb-5">Order Summary</h2>
                  <div className="space-y-3 mb-5">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-slate-500 truncate mr-2">{item.name} ×{item.quantity || 1}</span>
                        <span className="font-mono text-primary flex-shrink-0">₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-100 pt-4 mb-5">
                    <div className="flex justify-between font-semibold">
                      <span className="font-body text-primary">Total</span>
                      <span className="font-mono text-lg text-primary">₹{total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <Link to="/checkout" className="btn-accent w-full flex items-center justify-center gap-2">
                    Proceed to Checkout <ArrowRight size={16} />
                  </Link>
                  <Link to="/products" className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors font-body">
                    Continue Shopping
                  </Link>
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
