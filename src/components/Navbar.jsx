import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false); // Close menu on click
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-black/50 border-b border-white/10 supports-[backdrop-filter]:bg-black/20">
          {/* Brand */}
          <div 
              className="text-2xl font-bold tracking-tighter text-white cursor-pointer hover:text-indigo-400 transition-colors z-50"
              onClick={() => scrollToSection('home')}
          >
              NEXUS EDGE
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
              <button onClick={() => scrollToSection('vision')} className="hover:text-white hover:text-glow transition-all uppercase tracking-widest">
                  Vision
              </button>
              <button onClick={() => scrollToSection('products')} className="hover:text-white hover:text-glow transition-all uppercase tracking-widest">
                  Products
              </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-6 text-white z-50">
              <a 
                  href="https://wa.me/6281123412343?text=Hello, I need support with Nexus Edge." 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-wider hidden md:block"
              >
                  Support
              </a>
              <button 
                className="hover:text-indigo-400 transition-colors md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
          </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center space-y-8"
            >
                <button onClick={() => scrollToSection('home')} className="text-3xl font-bold text-white hover:text-indigo-400 transition-colors">Home</button>
                <button onClick={() => scrollToSection('vision')} className="text-3xl font-bold text-white hover:text-indigo-400 transition-colors">Vision</button>
                <button onClick={() => scrollToSection('products')} className="text-3xl font-bold text-white hover:text-indigo-400 transition-colors">Products</button>
                <a href="https://wa.me/6281123412343?text=Hello, I need support." className="text-xl text-gray-400 mt-8">Support</a>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
