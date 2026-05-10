import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { initialProducts } from '../data/products';
import { getAdminProducts } from '../utils/localStorage';

export default function Products() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const allProducts = useMemo(() => {
    const adminProds = getAdminProducts();
    return [...initialProducts, ...adminProds];
  }, []);

  const categories = useMemo(() => {
    const cats = [...new Set(allProducts.map(p => p.category).filter(Boolean))];
    return ['All', ...cats];
  }, [allProducts]);

  const filtered = useMemo(() => {
    return allProducts.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'All' || p.category === category;
      return matchesSearch && matchesCat;
    });
  }, [allProducts, search, category]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <div className="bg-primary text-white py-16">
          <div className="page-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Collection 2024</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                Curated Products
              </h1>
              <p className="text-slate-400 font-body max-w-md">
                Handpicked essentials designed for the modern lifestyle. Quality over quantity.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Filters */}
        <div className="border-b border-slate-100 bg-white sticky top-16 z-30">
          <div className="page-container py-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Search */}
              <div className="relative w-full sm:w-72">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 focus:outline-none focus:border-primary bg-slate-50"
                />
              </div>
              {/* Categories */}
              <div className="flex items-center gap-2 flex-wrap">
                <SlidersHorizontal size={14} className="text-slate-400" />
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-mono transition-all duration-200 uppercase tracking-wide
                      ${category === cat
                        ? 'bg-primary text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="page-container py-10">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-2xl text-slate-300 mb-2">No products found</p>
              <p className="text-sm text-slate-400">Try adjusting your search or category filter</p>
            </div>
          ) : (
            <>
              <p className="text-xs font-mono text-slate-400 mb-6 uppercase tracking-wider">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
