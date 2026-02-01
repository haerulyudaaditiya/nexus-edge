import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, Zap } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, desc, delay }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8 }}
        className="flex flex-col items-center text-center p-8 border border-white/5 bg-black/40 backdrop-blur-sm rounded-2xl hover:bg-white/5 hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(79,70,229,0.2)] transition-all duration-500 group"
    >
        <div className="mb-6 p-4 bg-white/5 rounded-full text-indigo-400 group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            <Icon size={32} />
        </div>
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{desc}</p>
    </motion.div>
);

const ValueVisualizer = () => {
  return (
    <section className="h-screen w-full flex flex-col justify-center items-center snap-start relative px-6 py-20">
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 w-full">
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
        >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Why Choose <span className="text-indigo-400">NEXUS</span>?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                We don't just build electronics. We engineer ecosystems that adapt to your life.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureItem 
                icon={Cpu} 
                title="Neural Processing" 
                desc="Powered by the N-1 chip, our devices learn your habits and optimize performance in real-time."
                delay={0.2}
            />
            <FeatureItem 
                icon={Zap} 
                title="Instant Sync" 
                desc="Zero-latency connection between all your Nexus Edge devices. It feels like magic."
                delay={0.4}
            />
            <FeatureItem 
                icon={Shield} 
                title="Military-Grade Privacy" 
                desc="Your data stays on your device. Encrypted, secure, and purely yours."
                delay={0.6}
            />
        </div>
      </div>
    </section>
  );
};

export default ValueVisualizer;
