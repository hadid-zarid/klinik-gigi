import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const BeforeAfter = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleDrag = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX || (e.touches && e.touches[0].clientX);
    const position = ((x - rect.left) / rect.width) * 100;
    if (position >= 0 && position <= 100) {
      setSliderPos(position);
    }
  };

  const categories = ['Whitening', 'Kawat Gigi', 'Veneer', 'Implan'];
  const [activeTab, setActiveTab] = useState('Whitening');

  return (
    <section className="py-24 bg-white dark:bg-[#090d13] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Galeri Kasus</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white mb-8">
            Hasil Perawatan Nyata (Before & After)
          </h3>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-colors text-sm ${
                  activeTab === cat 
                    ? 'bg-primary text-white dark:bg-white dark:text-primary' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Slider Container */}
          <div 
            ref={containerRef}
            className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-gray-200 dark:border-gray-800 shadow-xl"
            onMouseMove={handleDrag}
            onTouchMove={handleDrag}
          >
            {/* After (Bottom Layer) */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gray-900">
               <img src="/assets/images/teeth-after.png" alt="After treatment" className="w-full h-full object-cover opacity-90" />
               <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 to-darkCard/20 flex items-center justify-center pointer-events-none">
                  {/* <span className="text-3xl font-heading font-bold text-white/40 drop-shadow-md">AFTER {activeTab}</span> */}
               </div>
            </div>

            {/* Before (Top Layer, clipped) */}
            <div 
              className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gray-900" 
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
               <img src="/assets/images/teeth-before.png" alt="Before treatment" className="w-full h-full object-cover opacity-90" />
               <div className="absolute inset-0 bg-gradient-to-r from-gray-900/20 to-gray-800/20 flex items-center justify-center pointer-events-none">
                  {/* <span className="text-3xl font-heading font-bold text-white/40 drop-shadow-md">BEFORE {activeTab}</span> */}
               </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize flex items-center justify-center z-10"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center border border-gray-200 rotate-90 sm:rotate-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M11 5l-7 7 7 7"/><path d="M13 19l7-7-7-7"/></svg>
              </div>
            </div>
            
            <div className="absolute top-4 left-4 bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm z-0">
               Before
            </div>
            <div className="absolute top-4 right-4 bg-accent/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm z-0">
               After
            </div>
          </div>
          
          <div className="mt-4 text-center text-gray-500 dark:text-gray-400 text-sm">
            Tarik garis tengah ke kiri dan kenan untuk melihat perbandingan. (Durasi rata-rata perawatan {activeTab}: 1 - 3 bulan).
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfter;
