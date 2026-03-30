import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_ITEMS } from '../constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy py-3 luxury-shadow' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className={`text-2xl font-serif tracking-widest ${scrolled ? 'text-cream' : 'text-cream'}`}>
            L'ESSENCE
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm font-medium text-cream/90 hover:text-pink-vibrant transition-colors tracking-widest uppercase"
            >
              {item.label}
            </a>
          ))}
          <button className="text-cream hover:text-pink-vibrant transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-pink-vibrant text-navy text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button className="text-cream relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-pink-vibrant text-navy text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-cream"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 md:hidden bg-navy pt-24 px-6"
          >
            <nav className="flex flex-col gap-8">
              {NAV_ITEMS.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-serif text-cream hover:text-pink-vibrant transition-colors tracking-widest"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            
            <div className="absolute bottom-12 left-6 right-6">
              <div className="h-px bg-pink-soft/20 mb-8" />
              <p className="text-pink-soft/60 text-xs tracking-widest uppercase mb-4">Follow Us</p>
              <div className="flex gap-6">
                <a href="#" className="text-cream hover:text-pink-vibrant transition-colors">Instagram</a>
                <a href="#" className="text-cream hover:text-pink-vibrant transition-colors">Pinterest</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
