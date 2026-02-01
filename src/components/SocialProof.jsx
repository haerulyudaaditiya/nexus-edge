import React from 'react';
import { motion } from 'framer-motion';
import { Star, User } from 'lucide-react';

const TestimonialCard = ({ name, role, quote, delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.8 }}
    className="bg-black/40 backdrop-blur-xl border border-white/5 p-8 rounded-2xl relative"
  >
    <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} fill="#fbbf24" className="text-amber-400" />
        ))}
    </div>
    <p className="text-gray-300 italic mb-6 text-lg">"{quote}"</p>
    <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-indigo-400">
            <User size={24} />
        </div>
        <div>
            <h4 className="text-white font-bold">{name}</h4>
            <p className="text-indigo-400 text-xs uppercase tracking-wide">{role}</p>
        </div>
    </div>
  </motion.div>
);

const SocialProof = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center snap-start relative px-6 py-24">
      <div className="max-w-7xl mx-auto w-full z-10">
        
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-20 w-full overflow-hidden"
        >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-12">
                Trusted by Visionaries
            </h2>
            
            {/* Infinite Marquee */}
            <div className="flex gap-24 items-center whitespace-nowrap animate-marquee">
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex gap-24 text-2xl font-bold text-gray-500/50">
                       <span className="font-serif hover:text-white transition-colors">VOGUE</span>
                       <span className="font-mono hover:text-white transition-colors">WIRED</span>
                       <span className="font-sans hover:text-white transition-colors">THE VERGE</span>
                       <span className="tracking-tighter hover:text-white transition-colors">TECHCRUNCH</span>
                       <span className="font-serif hover:text-white transition-colors">FORBES</span>
                       <span className="font-mono hover:text-white transition-colors">FUTURISM</span>
                    </div>
                ))}
            </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
                name="Sarah Jenkins" 
                role="Creative Director" 
                quote="The Nexus Edge isn't just a device. It's an extension of my creative mind. Absolutely stunning."
                delay={0.2}
            />
            <TestimonialCard 
                name="Marcus Chen" 
                role="Architect" 
                quote="The build quality is unlike anything I've held. Titanium and glass have never felt this organic."
                delay={0.4}
            />
            <TestimonialCard 
                name="Elena Rodriguez" 
                role="Tech Reviewer" 
                quote="Finally, a product that lives up to the hype. The battery life actually lasts all weekend."
                delay={0.6}
            />
        </div>

      </div>
    </section>
  );
};

export default SocialProof;
