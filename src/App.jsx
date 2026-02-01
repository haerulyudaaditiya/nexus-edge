import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ValueVisualizer from './components/ValueVisualizer';
import ProductCard from './components/ProductCard';
import SpecsDeepDive from './components/SpecsDeepDive';
import SocialProof from './components/SocialProof';
import CTASection from './components/CTASection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import Background3D from './components/Background3D';
import { useProducts } from './hooks/useContentful';
import { Loader2 } from 'lucide-react';

import Preloader from './components/Preloader';

function App() {
  const { products, loading, error } = useProducts();
  const containerRef = useRef(null);

  if (loading) {
    return (
        <div className="h-screen w-full bg-[#0a0a0a] flex items-center justify-center text-white">
            <Loader2 className="animate-spin" size={48} />
        </div>
    );
  }

  if (error) {
    return (
        <div className="h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center text-red-500">
            <h2 className="text-2xl font-bold mb-2">Connection Error</h2>
            <p>Could not load Nexus Edge products.</p>
        </div>
    );
  }

  return (
    <main className="text-white overflow-x-hidden relative">
      <Preloader />
      <Background3D />
      <Navbar />
      
      {/* Scroll Snap Container */}
      <div ref={containerRef} className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar relative">
        <div id="home">
            <HeroSection />
        </div>
        
        <div id="vision">
            <ValueVisualizer />
        </div>

        <div id="products">
            {products.map((product) => (
                <ProductCard 
                    key={product.id || product.slug} 
                    product={product} 
                    containerRef={containerRef}
                />
            ))}
        </div>

        <SpecsDeepDive />
        <SocialProof />
        <FAQSection />
        <CTASection />
        
        <div className="snap-start">
            <Footer />
        </div>
      </div>
    </main>
  );
}

export default App;
