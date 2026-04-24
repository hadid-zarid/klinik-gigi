import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { promos } from '../data/promos';
import { Tag, Clock, ArrowRight, Ticket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PromoPage = () => {
  const navigate = useNavigate();
  // Timer state for countdown
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = {};
      promos.forEach(promo => {
        const difference = +new Date(promo.endDate) - +new Date();
        if (difference > 0) {
          newTimeLeft[promo.id] = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60)
          };
        }
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-darkBg pt-24 pb-20">
       {/* Hero Promo */}
       <div className="bg-accent/10 dark:bg-accent/5 py-16 mb-12">
          <div className="container mx-auto px-4 text-center max-w-3xl">
             <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/40">
                <Ticket className="w-8 h-8" />
             </div>
             <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-heading font-bold text-primary dark:text-white mb-4"
             >
                Promo Spesial Bulan Ini
             </motion.h1>
             <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-600 dark:text-gray-400 text-lg"
             >
                Dapatkan penawaran terbaik untuk senyum sehat Anda dan keluarga. Klaim vouchernya sekarang sebelum kehabisan!
             </motion.p>
          </div>
       </div>

       <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {promos.map((promo, idx) => (
               <motion.div
                 key={promo.id}
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 className="bg-white dark:bg-darkCard rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 flex flex-col group relative"
               >
                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md z-10">
                    {promo.badge}
                  </div>

                  {/* Top Color Accent */}
                  <div className="h-3 w-full bg-accent"></div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                     <div className="flex items-center gap-2 mb-4 text-accent">
                        <Tag className="w-5 h-5" />
                        <span className="font-semibold text-sm uppercase tracking-wider">{promo.type}</span>
                     </div>
                     
                     <h3 className="text-2xl font-bold font-heading text-primary dark:text-white mb-2">{promo.title}</h3>
                     <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">{promo.description}</p>
                     
                     <div className="flex flex-col mb-6">
                        <span className="text-gray-400 dark:text-gray-500 line-through text-sm">{promo.priceNormal}</span>
                        <span className="text-3xl font-bold text-accent font-heading">{promo.pricePromo}</span>
                     </div>
                     
                     {/* Countdown Timer */}
                     <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-6 border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                          <Clock className="w-4 h-4" /> Berakhir dalam:
                        </div>
                        {timeLeft[promo.id] ? (
                          <div className="flex gap-2 text-center text-primary dark:text-white">
                             <div className="bg-white dark:bg-gray-700 rounded-lg px-2 py-1 shadow-sm flex-1 font-bold">
                               {timeLeft[promo.id].days}<span className="block text-[10px] font-normal text-gray-400">Hari</span>
                             </div>
                             <div className="bg-white dark:bg-gray-700 rounded-lg px-2 py-1 shadow-sm flex-1 font-bold">
                               {timeLeft[promo.id].hours}<span className="block text-[10px] font-normal text-gray-400">Jam</span>
                             </div>
                             <div className="bg-white dark:bg-gray-700 rounded-lg px-2 py-1 shadow-sm flex-1 font-bold">
                               {timeLeft[promo.id].minutes}<span className="block text-[10px] font-normal text-gray-400">Mnt</span>
                             </div>
                             <div className="bg-white dark:bg-gray-700 rounded-lg px-2 py-1 shadow-sm flex-1 font-bold">
                               {timeLeft[promo.id].seconds}<span className="block text-[10px] font-normal text-gray-400">Dtk</span>
                             </div>
                          </div>
                        ) : (
                          <div className="text-red-500 font-bold text-center py-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                            Promo Berakhir
                          </div>
                        )}
                     </div>

                     <button 
                       onClick={() => navigate(`/booking?promo=${promo.id}`)}
                       className="w-full border-2 border-accent text-accent hover:bg-accent hover:text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 group-hover:bg-accent group-hover:text-white"
                     >
                        Klaim Sekarang <ArrowRight className="w-4 h-4" />
                     </button>
                  </div>
               </motion.div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default PromoPage;
