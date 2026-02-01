import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Zap } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center snap-start relative overflow-hidden px-6 py-24">
      
      {/* The Singular Glow (Event Horizon) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-600/30 to-purple-600/30 rounded-full blur-[150px] animate-pulse -z-10" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="z-10 text-center relative"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold tracking-widest uppercase mb-8">
            Limited Availability
        </span>

        <h2 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter mb-8 glow-text">
            OWN THE<br />FUTURE
        </h2>
        
        <p className="text-gray-400 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            The era of compromise ends now. <br/>
            Step into the <span className="text-white font-medium">Nexus</span>.
        </p>
        
        <motion.a 
            href="https://wa.me/6281123412343?text=Hi, I am ready to upgrade to Nexus Edge."
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-4 px-16 py-6 bg-white text-black rounded-full font-bold text-xl md:text-2xl overflow-hidden hover:shadow-[0_0_50px_rgba(255,255,255,0.6)] transition-all duration-300"
        >
            <span className="relative z-10 flex items-center gap-2">
                Secure Yours <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </span>
            
            {/* Sliding Shine Effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
        </motion.a>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Zap size={16} className="text-amber-400" />
            <span>High Demand: Initial batch selling fast</span>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
