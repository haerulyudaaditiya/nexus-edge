import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ProductCard = ({ product, containerRef }) => {
  const { productName, price, description, cosImageUrl } = product;
  const sectionRef = useRef(null);
  
  // Parallax Effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    container: containerRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
        ref={sectionRef}
        className="min-h-screen w-full snap-start flex flex-col md:flex-row items-center justify-center bg-transparent overflow-hidden relative border-t border-white/5 py-24 md:py-0"
    >
      
      {/* Background Glow - Neutral Moonlight */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full blur-[120px] bg-white/5 pointer-events-none"
      />

      {/* Content Container */}
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center relative z-10 gap-12 md:gap-0">
        
        {/* Text Section */}
        <motion.div 
            style={{ opacity }}
            className="w-full md:w-1/2 flex flex-col justify-center items-start space-y-6 md:pr-12 order-2 md:order-1 pt-12 md:pt-0"
        >
            <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-xl text-indigo-400 font-medium tracking-wide uppercase"
            >
                Premium Edition
            </motion.h3>
            
            <div className="flex items-baseline gap-4">
                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none text-glow"
                >
                    {productName}
                </motion.h2>
                <span className="text-2xl text-gray-500 font-light">${price}</span>
            </div>

            <motion.p 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-gray-300 text-lg leading-relaxed max-w-lg border-l-2 border-white/10 pl-6"
            >
                {description}
            </motion.p>

            <motion.a 
                href={`https://wa.me/6281123412343?text=Hi, I am interested in purchasing ${productName} for $${price}.`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="group flex items-center gap-3 mt-8 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
                <span>Reserve Now</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
        </motion.div>

        {/* Image Section with Parallax */}
        {/* Image Section - Floating Levitation */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-full flex items-center justify-center order-1 md:order-2 relative">
            
            {/* The Floating Product */}
            <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                }}
                className="relative w-full max-w-lg aspect-square z-10"
            >
                <img 
                    src={cosImageUrl} 
                    alt={productName} 
                    className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
                    loading="lazy"
                />
            </motion.div>

            {/* Breathing Shadow beneath */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                }}
                className="absolute bottom-1/4 w-32 h-4 bg-black/50 blur-xl rounded-[100%]"
            />
        </div>
      </div>
    </section>
  );
};

export default ProductCard;
