import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1583523582452-245813855720?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Perfume Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]" />
      </div>

      {/* Animated Particles/Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-vibrant/10 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-pink-soft/5 rounded-full blur-[120px]"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <span className="text-pink-vibrant font-medium tracking-[0.3em] uppercase text-xs mb-6 block">
              The Art of Fragrance
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-cream mb-8 leading-tight">
              Essence of <br />
              <span className="italic font-light">Elegance</span>
            </h1>
            <p className="text-pink-soft/80 max-w-xl mx-auto lg:mx-0 mb-12 text-lg font-light leading-relaxed">
              Discover our curated collection of premium fragrances, crafted for those who appreciate the finer notes in life.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <motion.a
                href="#shop"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-pink-vibrant text-navy px-10 py-4 rounded-sm font-medium tracking-widest uppercase text-sm flex items-center gap-3 hover:bg-pink-soft transition-colors luxury-shadow w-full sm:w-auto justify-center"
              >
                Explore Collection
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#about"
                whileHover={{ opacity: 0.8 }}
                className="text-cream border-b border-cream/30 pb-1 tracking-widest uppercase text-xs font-medium hover:border-pink-vibrant transition-all"
              >
                Our Story
              </motion.a>
            </div>
          </motion.div>

          {/* Floating Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=1000" 
                alt="Signature Perfume Bottle" 
                className="w-full max-w-md mx-auto luxury-shadow rounded-sm"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* Decorative Glow behind bottle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-vibrant/20 rounded-full blur-[80px] z-0" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/30"
      >
        <div className="w-px h-12 bg-gradient-to-b from-cream/30 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
