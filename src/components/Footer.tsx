import React from 'react';
import { Instagram, Facebook, Twitter, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-navy text-cream pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-serif tracking-widest">L'ESSENCE</h2>
            <p className="text-pink-soft/60 text-sm leading-relaxed font-light">
              Crafting timeless sensory experiences through the art of fine perfumery. Sourced from nature, refined by hand.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-pink-soft/20 flex items-center justify-center hover:bg-pink-vibrant hover:text-navy transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-pink-soft/20 flex items-center justify-center hover:bg-pink-vibrant hover:text-navy transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-pink-soft/20 flex items-center justify-center hover:bg-pink-vibrant hover:text-navy transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-pink-vibrant tracking-widest uppercase text-xs font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Home</a></li>
              <li><a href="#shop" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Collection</a></li>
              <li><a href="#about" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Our Story</a></li>
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-pink-vibrant tracking-widest uppercase text-xs font-bold mb-8">Customer Care</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Shipping Policy</a></li>
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Returns & Exchanges</a></li>
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">FAQ</a></li>
              <li><a href="#" className="text-pink-soft/60 hover:text-pink-vibrant transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-pink-vibrant tracking-widest uppercase text-xs font-bold mb-8">Newsletter</h4>
            <p className="text-pink-soft/60 text-sm mb-6 font-light">Subscribe to receive updates on new collections and exclusive offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-transparent border-b border-pink-soft/20 py-3 pr-10 text-sm focus:outline-none focus:border-pink-vibrant transition-colors"
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-pink-vibrant hover:text-cream transition-colors">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-pink-soft/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-pink-soft/40 text-[10px] tracking-widest uppercase">
            © 2024 L'ESSENCE PERFUMERY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
}
