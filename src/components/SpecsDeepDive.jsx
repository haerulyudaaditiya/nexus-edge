import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Battery, Layers, Wifi, Zap, Globe } from 'lucide-react';

const SpecCard = ({ icon: Icon, title, value, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.6 }}
    className="bg-indigo-950/20 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-white/5 hover:border-indigo-400/30 transition-all group"
  >
    <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all">
            <Icon size={24} />
        </div>
        <h3 className="text-gray-400 font-medium uppercase tracking-wider">{title}</h3>
    </div>
    <div className="text-3xl font-bold text-white mb-2 text-glow">{value}</div>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

const SpecsDeepDive = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center snap-start relative px-6 py-24 md:py-12">
      
      <div className="max-w-6xl mx-auto w-full z-10">
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 md:mb-16"
        >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Engineered for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Dominance</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
                Beneath the elegant chassis lies the pulse of a beast. Unrivaled specifications for the discerning user.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <SpecCard 
                icon={Cpu} 
                title="Processor" 
                value="Quantum N-1" 
                desc="8-core neural engine capable of 15 trillion operations per second."
                delay={0.1}
            />
            <SpecCard 
                icon={Battery} 
                title="Battery Life" 
                value="48 Hours" 
                desc="Graphene-enhanced cells provide multi-day power on a single charge."
                delay={0.2}
            />
            <SpecCard 
                icon={Layers} 
                title="Build Material" 
                value="Aerospace Grade" 
                desc="Forged from T-1000 Titanium alloy for maximum durability and zero weight."
                delay={0.3}
            />
            <SpecCard 
                icon={Wifi} 
                title="Connectivity" 
                value="Hyper-Link 6G" 
                desc="Always-on global satellite uplink ensures you are never offline."
                delay={0.4}
            />
             <SpecCard 
                icon={Zap} 
                title="Charging" 
                value="Zero-Point" 
                desc="Wireless charging from up to 5 meters away. Forget cables forever."
                delay={0.5}
            />
             <SpecCard 
                icon={Globe} 
                title="Ecosystem" 
                value="Universal" 
                desc="Seamlessly integrates with all legacy and future Nexus protocols."
                delay={0.6}
            />
        </div>
      </div>
    </section>
  );
};

export default SpecsDeepDive;
