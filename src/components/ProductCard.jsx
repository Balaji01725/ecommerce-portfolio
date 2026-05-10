import { motion } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { addToCart } from '../utils/localStorage';

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    window.dispatchEvent(new Event('cartUpdated'));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="card group overflow-hidden"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-slate-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=400&fit=crop'; }}
        />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-all duration-300" />
        {product.category && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-mono text-slate-500 px-2 py-1 tracking-wide uppercase">
            {product.category}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-primary leading-tight mb-1 line-clamp-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-xs text-slate-400 font-body mb-3 line-clamp-2">{product.description}</p>
        )}
        <div className="flex items-center justify-between">
          <p className="font-mono font-semibold text-lg text-primary">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-300
              ${added
                ? 'bg-accent text-white'
                : 'bg-primary text-white hover:bg-slate-800'
              }`}
          >
            {added ? (
              <><Check size={15} /> Added</>
            ) : (
              <><ShoppingCart size={15} /> Add</>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
