import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Phone, ChevronRight, Gift, Clock, CreditCard } from 'lucide-react';

const LoyaltyPoints = () => {
  const [phoneInput, setPhoneInput] = useState('');
  const [loyaltyData, setLoyaltyData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!phoneInput) return;
    
    setLoading(true);
    // Simulate finding patient data locally
    setTimeout(() => {
      setLoading(false);
      // Dummy response based on what they typed
      if (phoneInput.includes('88')) {
        setLoyaltyData({ name: 'Andi Wijaya', points: 1250, level: 'Silver', nextLevelPoints: 1500 });
      } else if (phoneInput.includes('99')) {
        setLoyaltyData({ name: 'Rina Amelia', points: 2100, level: 'Gold', nextLevelPoints: 5000 });
      } else {
        setLoyaltyData({ name: 'Budi Santoso', points: 350, level: 'Bronze', nextLevelPoints: 500 });
      }
    }, 1500);
  };

  const getLevelColor = (level) => {
    switch(level) {
      case 'Gold': return 'from-yellow-400 to-yellow-600';
      case 'Silver': return 'from-gray-300 to-gray-500';
      default: return 'from-amber-600 to-amber-800'; // Bronze
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-[#0d1117]">
      <div className="container mx-auto px-4 max-w-5xl">
         
         <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left side: Information */}
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Member Benefit</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white mb-6">Lyfe Care Loyalty Points</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Setiap kunjungan berarti untuk senyum Anda dan hadiah eksklusif dari kami. Kumpulkan poin layanan dan tukarkan dengan diskon perawatan khusus serta berbagai keuntungan member lainnya.
              </p>

              <div className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                      <Gift className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary dark:text-white text-lg">Tukar Diskon</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Diskon 10% untuk setiap penukaran kelipatan 500 Poin.</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary dark:text-white text-lg">Prioritas Jadwal</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Reschedule gratis tanpa syarat untuk member Gold & Silver.</p>
                    </div>
                 </div>
              </div>
            </motion.div>

            {/* Right side: Check Points Card */}
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-gray-50 dark:bg-darkCard p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl"
            >
               {!loyaltyData ? (
                 <form onSubmit={handleCheck}>
                    <div className="mb-8 flex justify-center">
                      <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md">
                        <Award className="w-10 h-10 text-accent" />
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold text-center text-primary dark:text-white mb-2">Cek Poin Anda</h4>
                    <p className="text-center text-gray-500 text-sm mb-8">Masukkan nomor HP yang terdaftar untuk melihat total poin member Lyfe Care Anda.</p>
                    
                    <div className="space-y-4">
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                          type="tel" 
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value)}
                          placeholder="Contoh: 08123456789" 
                          className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-primary dark:text-white focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                          required
                        />
                      </div>
                      <button 
                        disabled={loading}
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-70 disabled:cursor-wait flex items-center justify-center gap-2"
                      >
                        {loading ? <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div> : 'Cek Sekarang'}
                      </button>
                    </div>
                 </form>
               ) : (
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative"
                 >
                    {/* Digital Card */}
                    <div className={`relative overflow-hidden rounded-2xl p-6 mb-6 text-white shadow-xl bg-gradient-to-br ${getLevelColor(loyaltyData.level)}`}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                        <div className="flex justify-between items-start mb-10 relative z-10">
                          <div>
                            <span className="text-white/80 text-sm tracking-wider uppercase">Level Member</span>
                            <h5 className="font-bold text-xl uppercase tracking-widest">{loyaltyData.level}</h5>
                          </div>
                          <CreditCard className="w-8 h-8 opacity-70" />
                        </div>
                        <div className="relative z-10">
                          <p className="text-white/80 text-sm uppercase tracking-wider mb-1">{loyaltyData.name}</p>
                          <div className="flex items-end gap-2">
                            <span className="text-4xl font-bold font-heading">{loyaltyData.points.toLocaleString('id-ID')}</span>
                            <span className="text-white/80 mb-1">Poin</span>
                          </div>
                        </div>
                        {/* Shimmer effect overlay */}
                        <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
                    </div>

                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">Progres ke {loyaltyData.level === 'Bronze' ? 'Silver' : 'Gold'}</span>
                        <span className="font-bold text-primary dark:text-white">{loyaltyData.points} / {loyaltyData.nextLevelPoints}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                           className="h-full bg-accent transition-all duration-1000" 
                           style={{ width: `${Math.min((loyaltyData.points / loyaltyData.nextLevelPoints) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                       <button onClick={() => setLoyaltyData(null)} className="flex-1 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 py-3 rounded-xl font-medium transition-colors">
                         Kembali
                       </button>
                       <button className="flex-1 bg-accent text-white py-3 rounded-xl font-medium shadow-lg shadow-accent/20 hover:bg-accent/90 transition-colors">
                         Tukar Poin
                       </button>
                    </div>
                 </motion.div>
               )}
            </motion.div>
         </div>
      </div>
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default LoyaltyPoints;
