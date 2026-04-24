import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/services';
import { Stethoscope, Sparkles, Smile, Sun, Activity, Shield, X, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';

const iconMap = {
  Stethoscope,
  Sparkles,
  Smile,
  Sun,
  Activity,
  Shield
};

const Services = () => {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef);
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section ref={sectionRef} id="layanan" className="py-24 bg-gray-50 dark:bg-darkBg relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={isVisible ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 0.6 }}
             className="text-sm font-bold text-accent tracking-widest uppercase mb-2"
          >
            Layanan Kami
          </motion.h2>
          <motion.h3
             initial={{ opacity: 0, y: 20 }}
             animate={isVisible ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white"
          >
            Solusi Terbaik untuk Senyum Anda
          </motion.h3>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group relative bg-white dark:bg-darkCard rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,201,167,0.15)] flex flex-col items-start h-full"
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-red-500/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full border border-red-500/20">
                    Terpopuler
                  </div>
                )}
                
                <div className="w-14 h-14 bg-accent/10 dark:bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  {IconComponent && <IconComponent className="w-7 h-7" />}
                </div>

                <h4 className="text-xl font-heading font-bold text-primary dark:text-white mb-3">
                  {service.title}
                </h4>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow leading-relaxed">
                  {service.description}
                </p>

                <div className="w-full flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider font-semibold">Harga</span>
                    <span className="text-primary dark:text-white font-bold">{service.priceNote}</span>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedService(service)}
                    className="flex-shrink-0 w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-primary dark:text-white group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-all duration-300"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Modal Detail Layanan */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-darkCard rounded-3xl p-8 max-w-lg w-full relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                 {React.createElement(iconMap[selectedService.icon] || Sparkles, { className: 'w-10 h-10 text-accent' })}
                 <h3 className="text-2xl font-heading font-bold text-primary dark:text-white">{selectedService.title}</h3>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Detail informasi untuk layanan {selectedService.title}. {selectedService.description} Pemeriksaan dilakukan secara profesional oleh dokter spesialis kami menggunakan alat berteknologi tinggi.
              </p>
              
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-8 flex justify-between items-center border border-gray-100 dark:border-gray-700">
                 <span className="font-semibold text-gray-700 dark:text-gray-300">Estimasi Biaya</span>
                 <span className="text-xl font-bold text-accent">{selectedService.priceNote}</span>
              </div>
              
               <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedService(null)}
                  className="flex-1 py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-700 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={() => navigate(`/booking?service=${selectedService.id}`)}
                  className="flex-1 py-3 px-4 rounded-xl font-medium text-white bg-accent hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20 border border-accent">
                  Booking Sekarang
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
