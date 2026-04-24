import React, { useState, useEffect } from 'react';
import { testimonials } from '../data/testimonials';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : typeof window !== 'undefined' && window.innerWidth >= 768 ? 2 : 1;

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-darkBg dark:to-[#0a0f18] relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Testimoni</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white mb-4">
            Apa Kata Pasien Kami?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Kepuasan Anda adalah prioritas kami. Kami bangga telah mengembalikan senyum lebih dari 2.000+ pasien di seluruh Indonesia.
          </p>
        </div>

        <div 
          className="relative px-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Controls */}
          <button onClick={handlePrev} className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center text-gray-500 hover:text-accent shadow-md z-10 transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={handleNext} className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center text-gray-500 hover:text-accent shadow-md z-10 transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel Viewport */}
          <div className="overflow-hidden py-4">
            <motion.div 
               className="flex gap-6 relative"
               animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
               transition={{ type: 'tween', duration: 0.5, ease: 'easeInOut' }}
            >
               {testimonials.map((testi, idx) => (
                 <div key={idx} className="min-w-full md:min-w-[calc(50%-12px)] lg:min-w-[calc(33.333%-16px)]">
                    <div className="bg-white dark:bg-darkCard p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-lg relative h-full flex flex-col transition-transform hover:-translate-y-2">
                       <Quote className="absolute top-6 right-6 w-10 h-10 text-gray-100 dark:text-gray-800" />
                       <div className="flex items-center gap-1 mb-6 text-yellow-400">
                         {[...Array(5)].map((_, i) => (
                           <Star key={i} className={`w-4 h-4 ${i < testi.rating ? 'fill-current' : 'text-gray-300 dark:text-gray-700'}`} />
                         ))}
                       </div>
                       <p className="text-gray-700 dark:text-gray-300 mb-8 italic flex-grow">
                         "{testi.quote}"
                       </p>
                       <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
                         <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent to-blue-400 flex items-center justify-center text-white font-bold text-lg font-heading shadow-md overflow-hidden">
                           {testi.image ? (
                             <img src={testi.image} alt={testi.name} className="w-full h-full object-cover" />
                           ) : (
                             testi.initials
                           )}
                         </div>
                         <div>
                           <h5 className="font-bold text-primary dark:text-white text-sm">{testi.name}</h5>
                           <div className="flex items-center gap-2 text-xs text-gray-500">
                             <span>{testi.city}</span>
                             <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                             <span className="text-accent">{testi.service}</span>
                           </div>
                         </div>
                       </div>
                    </div>
                 </div>
               ))}
            </motion.div>
          </div>
          
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.slice(0, testimonials.length - (itemsPerPage - 1)).map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${currentIndex === idx ? 'w-8 bg-accent' : 'w-2 bg-gray-300 dark:bg-gray-700'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
