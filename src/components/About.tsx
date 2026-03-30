import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden luxury-shadow">
              <img 
                src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=1000" 
                alt="Perfume Craftsmanship" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-pink-vibrant/20 z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-soft/30 rounded-full blur-3xl z-0" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-pink-vibrant font-medium tracking-widest uppercase text-xs mb-4 block">
              Heritage & Craft
            </span>
            <h2 className="text-4xl md:text-5xl text-navy mb-8 leading-tight">
              A Legacy of <br />
              <span className="italic font-light">Sensory Perfection</span>
            </h2>
            <p className="text-navy/70 text-lg leading-relaxed mb-8">
              Founded in the heart of the fragrance capital, L'Essence was born from a desire to capture fleeting moments in timeless glass. Our master perfumers spend years perfecting each blend, sourcing only the rarest botanicals from across the globe.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-px h-12 bg-pink-vibrant mt-1" />
                <div>
                  <h4 className="font-serif text-xl text-navy mb-1">Premium Ingredients</h4>
                  <p className="text-navy/60 text-sm">Sourced ethically from organic gardens and wild landscapes.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-px h-12 bg-pink-vibrant mt-1" />
                <div>
                  <h4 className="font-serif text-xl text-navy mb-1">Artisanal Craft</h4>
                  <p className="text-navy/60 text-sm">Every bottle is hand-finished with meticulous attention to detail.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-px h-12 bg-pink-vibrant mt-1" />
                <div>
                  <h4 className="font-serif text-xl text-navy mb-1">Luxury Crafted</h4>
                  <p className="text-navy/60 text-sm">Designed to be an heirloom, a signature of your personal style.</p>
                </div>
              </div>
            </div>

            <button className="bg-navy text-cream px-8 py-3 rounded-sm tracking-widest uppercase text-xs font-medium hover:bg-pink-vibrant hover:text-navy transition-all luxury-shadow">
              Discover Our Process
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
