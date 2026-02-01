import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center snap-start relative overflow-hidden">
      
      {/* Dynamic Background Element */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3], 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[120px] -z-10" 
      />

      <div className="z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-gray-400 text-xs md:text-base tracking-[0.5em] font-medium mb-6 uppercase text-glow">
              Beyond Intelligence
          </h2>
          <h1 className="text-6xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 tracking-tighter mb-8 pb-4">
              NEXUS EDGE
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg md:text-2xl font-light leading-relaxed px-4">
              Experience the pinnacle of smart living. <br className="hidden md:block"/>
              Designed for those who demand <span className="text-white font-medium">perfection</span>.
          </p>
        </motion.div>
        
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col items-center gap-4"
        >
            <span className="text-xs tracking-widest uppercase text-gray-500">Discover the Future</span>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ArrowDown className="text-white/50" />
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
