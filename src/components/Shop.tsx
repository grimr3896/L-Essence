import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Eye } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { Product } from '../types';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-pink-vibrant font-medium tracking-widest uppercase text-xs mb-4 block">
              Our Collection
            </span>
            <h2 className="text-4xl md:text-5xl text-navy mb-6">
              Shop Premium <span className="italic font-light">Scents</span>
            </h2>
            <p className="text-navy/60 max-w-2xl mx-auto font-light">
              Carefully curated fragrances for every moment. From morning dew to midnight mystery, find your signature essence.
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2 rounded-full text-xs tracking-widest uppercase font-medium transition-all duration-300 ${
                activeCategory === cat 
                ? 'bg-pink-vibrant text-navy luxury-shadow' 
                : 'bg-cream text-navy/60 hover:bg-pink-soft/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product, key?: string }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <div className="bg-cream p-4 luxury-shadow hover:luxury-shadow-hover transition-all duration-500 rounded-sm overflow-hidden relative">
        {/* Image Container */}
        <div className="aspect-[1/1.2] overflow-hidden mb-6 relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <button className="bg-cream text-navy p-3 rounded-full hover:bg-pink-vibrant transition-colors">
              <ShoppingBag size={20} />
            </button>
            <button className="bg-cream text-navy p-3 rounded-full hover:bg-pink-vibrant transition-colors">
              <Eye size={20} />
            </button>
          </div>

          {/* Category Badge */}
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-navy text-[10px] tracking-widest uppercase px-3 py-1 font-bold">
            {product.category}
          </span>
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-xl text-navy mb-1 font-serif">{product.name}</h3>
          <p className="text-navy/50 text-xs mb-3 font-light italic">{product.notes}</p>
          <p className="text-pink-vibrant font-serif text-lg mb-4">${product.price}</p>
          
          <button className="w-full py-3 bg-navy text-cream text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-pink-vibrant hover:text-navy transition-all duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
