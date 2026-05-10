import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Package, AlertTriangle, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getAdminProducts, saveAdminProducts } from '../utils/localStorage';
import { initialProducts } from '../data/products';

const emptyForm = { name: '', price: '', image: '', category: '', description: '' };

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProducts(getAdminProducts());
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Product name required';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0) errs.price = 'Valid price required';
    if (!form.image.trim()) errs.image = 'Image URL required';
    return errs;
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const newProduct = {
      ...form,
      id: Date.now(),
      price: Number(form.price),
      source: 'admin',
    };
    const updated = [...products, newProduct];
    setProducts(updated);
    saveAdminProducts(updated);
    setForm(emptyForm);
    setErrors({});
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = (id) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    saveAdminProducts(updated);
  };

  const inputField = (key, label, type = 'text', placeholder = '') => (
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="bg-primary text-white py-10">
          <div className="page-container">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 border border-accent/30 rounded-sm flex items-center justify-center">
                <ShieldCheck size={20} className="text-accent" />
              </div>
              <div>
                <p className="font-mono text-xs text-accent uppercase tracking-widest">Dashboard</p>
                <h1 className="font-display text-2xl font-bold text-white">Admin Panel</h1>
              </div>
            </div>
          </div>
        </div>

        <div className="page-container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Add Product Form */}
            <div>
              <h2 className="font-display text-xl font-semibold text-primary mb-5">Add New Product</h2>
              <form onSubmit={handleAdd} className="card p-6 space-y-4">
                {inputField('name', 'Product Name', 'text', 'Premium Widget')}
                {inputField('price', 'Price (₹)', 'number', '1999')}
                {inputField('image', 'Image URL', 'url', 'https://images.unsplash.com/...')}
                {inputField('category', 'Category', 'text', 'Electronics')}
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Description (optional)</label>
                  <textarea
                    rows={2}
                    className="input-field resize-none"
                    placeholder="Short product description..."
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                {/* Preview */}
                {form.image && (
                  <div className="border border-slate-100 p-3 flex gap-3 items-center bg-slate-50">
                    <img
                      src={form.image}
                      alt="Preview"
                      className="w-14 h-14 object-cover bg-slate-200"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                    <div>
                      <p className="text-sm font-medium text-primary">{form.name || 'Product name'}</p>
                      <p className="font-mono text-sm text-accent">₹{form.price || '0'}</p>
                    </div>
                  </div>
                )}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className={`w-full flex items-center justify-center gap-2 py-3 font-medium text-sm transition-all duration-300
                    ${saved ? 'bg-accent text-white' : 'btn-primary'}`}
                >
                  {saved ? '✓ Product Added!' : <><Plus size={16} /> Add Product</>}
                </motion.button>
              </form>

              {/* Warning */}
              <div className="mt-4 flex items-start gap-2 text-xs text-slate-400 bg-amber-50 border border-amber-200 p-3">
                <AlertTriangle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
                Admin products are stored in localStorage and will be lost if the browser data is cleared.
              </div>
            </div>

            {/* Product List */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl font-semibold text-primary">Managed Products</h2>
                <span className="font-mono text-xs text-slate-400 uppercase">{products.length} added</span>
              </div>

              {products.length === 0 ? (
                <div className="card p-12 text-center">
                  <Package size={36} className="text-slate-200 mx-auto mb-3" />
                  <p className="text-slate-400 text-sm">No products added via admin yet.</p>
                  <p className="text-slate-300 text-xs mt-1">Use the form to add your first product.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {products.map(product => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="card flex gap-3 p-4 items-center"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-14 h-14 object-cover bg-slate-100 flex-shrink-0"
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=100&h=100&fit=crop'; }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-body font-medium text-sm text-primary truncate">{product.name}</p>
                          {product.category && (
                            <p className="font-mono text-xs text-slate-400 uppercase">{product.category}</p>
                          )}
                          <p className="font-mono text-sm font-semibold text-accent mt-0.5">₹{product.price.toLocaleString('en-IN')}</p>
                        </div>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {/* Base products count */}
              <div className="mt-5 p-4 bg-slate-50 border border-slate-100">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wide mb-2">Base Products (from data file)</p>
                <p className="text-sm text-slate-500">{initialProducts.length} products already in the store</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
