import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doctors } from '../data/doctors';
import { Star, Calendar, Clock, ArrowRight, X, GraduationCap, FileText } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link, useNavigate } from 'react-router-dom';

const Doctors = () => {
  const sectionRef = useRef(null);
  const isVisible = useScrollAnimation(sectionRef);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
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
    <section ref={sectionRef} id="dokter" className="py-24 bg-white dark:bg-[#090d13] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16 relative z-10">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={isVisible ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 0.6 }}
             className="text-sm font-bold text-accent tracking-widest uppercase mb-2"
          >
            Tim Dokter Spesialis
          </motion.h2>
          <motion.h3
             initial={{ opacity: 0, y: 20 }}
             animate={isVisible ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white"
          >
            Temui Para Ahli Kami
          </motion.h3>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {doctors.map((doc) => (
            <motion.div 
              key={doc.id}
              variants={itemVariants}
              className="group relative w-full h-[400px] perspective-1000 cursor-pointer"
              onClick={() => setSelectedDoctor(doc)}
            >
              {/* Flip Card Inner */}
              <div className="w-full h-full relative transition-transform duration-700 preserve-3d group-hover:rotate-y-180">
                
                {/* Front Side */}
                <div className="absolute w-full h-full backface-hidden bg-gray-50 dark:bg-darkCard rounded-3xl border border-gray-100 dark:border-gray-800 p-6 flex flex-col items-center justify-center shadow-lg">
                  <div className="w-32 h-32 rounded-full mb-6 bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-bold text-white shadow-xl overflow-hidden border-4 border-white dark:border-gray-700">
                    {doc.image ? (
                      <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                    ) : (
                      doc.initials
                    )}
                  </div>
                  <h4 className="text-xl font-heading font-bold text-primary dark:text-white mb-2 text-center">
                    {doc.name}
                  </h4>
                  <span className="px-4 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
                    {doc.specialty}
                  </span>
                  
                  <div className="flex items-center gap-6 mt-2">
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-gray-500 uppercase">Pengalaman</span>
                      <span className="font-bold text-primary dark:text-white">{doc.experience}</span>
                    </div>
                    <div className="w-px h-8 bg-gray-200 dark:bg-gray-700"></div>
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-gray-500 uppercase">Rating</span>
                      <div className="flex items-center gap-1 text-yellow-400 font-bold">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-primary dark:text-white">{doc.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-primary dark:bg-darkCard rounded-3xl border border-primary dark:border-gray-800 p-8 flex flex-col shadow-xl text-white">
                  <h4 className="text-xl font-heading font-bold mb-6 border-b border-white/10 pb-4">
                    Jadwal Praktek
                  </h4>
                  
                  <ul className="space-y-4 mb-auto">
                    <li className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-accent" />
                      <div>
                        <span className="block text-sm font-medium">Senin - Sabtu</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-accent" />
                      <div>
                        <span className="block text-sm font-medium">08.00 - 17.00 WIB</span>
                        <span className="block text-xs text-gray-400">Slot 30 Menit</span>
                      </div>
                    </li>
                  </ul>
                  
                  <div className="w-full mt-auto bg-white/10 text-white py-3 rounded-xl font-medium mb-3 text-center text-sm italic">
                    Tap/Klik Card untuk Profil Lengkap
                  </div>

                  <Link 
                    to={`/booking?doctor=${doc.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-accent hover:bg-accent/90 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 group/btn"
                  >
                    Booking Jadwal
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal Profile Dokter */}
      <AnimatePresence>
        {selectedDoctor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-darkCard rounded-3xl p-6 md:p-8 max-w-2xl w-full relative shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                 <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-bold text-white shadow-xl overflow-hidden">
                    {selectedDoctor.image ? (
                      <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-full h-full object-cover" />
                    ) : (
                      selectedDoctor.initials
                    )}
                 </div>
                 <div>
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                      {selectedDoctor.specialty}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary dark:text-white mb-2">{selectedDoctor.name}</h3>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center gap-1 text-yellow-400 font-bold">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-gray-700 dark:text-gray-300">{selectedDoctor.rating} Rating</span>
                      </div>
                      <div className="w-1 h-1 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
                      <span>Pengalaman: {selectedDoctor.experience}</span>
                    </div>
                 </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 font-bold text-primary dark:text-white mb-2">
                    <FileText className="w-5 h-5 text-accent" /> Biografi
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {selectedDoctor.bio || 'Profil lengkap belum tersedia.'}
                  </p>
                </div>
                
                <div>
                  <h4 className="flex items-center gap-2 font-bold text-primary dark:text-white mb-2">
                    <GraduationCap className="w-5 h-5 text-accent" /> Riwayat Pendidikan
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {selectedDoctor.education || '-'}
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                  <h4 className="font-bold text-primary dark:text-white mb-3 text-sm">Jadwal Praktek</h4>
                  <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                     <span>Senin - Sabtu</span>
                     <span className="font-semibold">08.00 - 17.00 WIB</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 mt-8">
                <button 
                   onClick={() => setSelectedDoctor(null)}
                   className="w-1/3 py-3 rounded-xl border border-gray-200 dark:border-gray-700 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Tutup
                </button>
                <button 
                  onClick={() => navigate(`/booking?doctor=${selectedDoctor.id}`)}
                  className="w-2/3 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white bg-accent hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20 border border-accent"
                >
                  Booking Dokter Ini <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Required CSS for Flip Card effect */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </section>
  );
};

export default Doctors;
