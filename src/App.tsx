import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Shop from './components/Shop';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-pink-soft selection:text-navy">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-pink-vibrant z-[60] origin-left" 
        style={{ scaleX }} 
      />

      <Header />
      
      <main>
        <Hero />
        
        {/* Trust Badges Bar */}
        <section className="bg-navy py-12 border-y border-pink-soft/10">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-pink-vibrant text-[10px] tracking-[0.3em] uppercase font-bold mb-2">Free Shipping</p>
                <p className="text-cream/60 text-[9px] tracking-widest uppercase">On orders over $150</p>
              </div>
              <div>
                <p className="text-pink-vibrant text-[10px] tracking-[0.3em] uppercase font-bold mb-2">Authentic</p>
                <p className="text-cream/60 text-[9px] tracking-widest uppercase">100% Original Scents</p>
              </div>
              <div>
                <p className="text-pink-vibrant text-[10px] tracking-[0.3em] uppercase font-bold mb-2">Secure</p>
                <p className="text-cream/60 text-[9px] tracking-widest uppercase">Encrypted Payments</p>
              </div>
              <div>
                <p className="text-pink-vibrant text-[10px] tracking-[0.3em] uppercase font-bold mb-2">Support</p>
                <p className="text-cream/60 text-[9px] tracking-widest uppercase">24/7 Luxury Service</p>
              </div>
            </div>
          </div>
        </section>

        <About />
        
        {/* Quote Section */}
        <section className="py-24 bg-white overflow-hidden relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[20rem] font-serif text-pink-soft/10 pointer-events-none select-none">
            "
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className="text-3xl md:text-5xl text-navy font-serif italic font-light leading-tight max-w-4xl mx-auto">
                "Perfume is the indispensable complement to the personality of women, the finishing touch on a dress."
              </h3>
              <p className="mt-8 text-pink-vibrant tracking-[0.4em] uppercase text-xs font-bold">— Christian Dior</p>
            </motion.div>
          </div>
        </section>

        <Shop />

        {/* Newsletter Banner */}
        <section className="py-20 bg-pink-soft/20">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl text-navy mb-6">Join the <span className="italic font-light">Inner Circle</span></h2>
              <p className="text-navy/60 mb-10 font-light">Be the first to experience our seasonal releases and receive invitations to private sensory events.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white px-6 py-4 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-pink-vibrant w-full sm:w-80 luxury-shadow"
                />
                <button className="bg-navy text-cream px-10 py-4 rounded-sm tracking-widest uppercase text-xs font-bold hover:bg-pink-vibrant hover:text-navy transition-all luxury-shadow">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
