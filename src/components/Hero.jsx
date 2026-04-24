import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown, Star, Users, Award, Calendar } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/assets/images/hero-bg.png" alt="Luxury Dental Clinic" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent/80"></div>
      </div>
      
      {/* Floating Dots Background */}
      <div className="floating-dots opacity-20 z-0"></div>

      <div className="container mx-auto px-4 z-10 pt-20 relative">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight"
          >
            Senyum Sehat, <br />
            <span className="text-accent bg-clip-text text-transparent bg-gradient-to-r from-accent to-white">
              Hidup Lebih Lyfe
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-body"
          >
            Lyfe Care Dental Clinic — perawatan gigi premium dengan dokter spesialis terpercaya.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              to="/booking"
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full font-medium transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,201,167,0.4)]"
            >
              Booking Sekarang
            </Link>
            <Link
              to="/layanan"
              className="w-full sm:w-auto bg-transparent border-2 border-white/70 hover:border-white text-white px-8 py-4 rounded-full font-medium transition-all hover:bg-white/10"
            >
              Lihat Layanan
            </Link>
          </motion.div>

          {/* Floating Stats Card */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl max-w-4xl mx-auto"
          >
            <div className="flex justify-center items-center gap-2 flex-col">
              <div className="flex items-center text-accent mb-1">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-bold text-white text-xl ml-2">4.9</span>
              </div>
              <span className="text-gray-300 text-sm">Rating</span>
            </div>
            
            <div className="flex justify-center items-center gap-2 flex-col border-l border-white/10 md:border-r-0">
              <div className="flex items-center text-accent mb-1">
                <Users className="w-5 h-5" />
                <span className="font-bold text-white text-xl ml-2">2.000+</span>
              </div>
              <span className="text-gray-300 text-sm">Pasien</span>
            </div>

            <div className="flex justify-center items-center gap-2 flex-col md:border-l border-white/10 border-t md:border-t-0 pt-4 md:pt-0">
              <div className="flex items-center text-accent mb-1">
                <Award className="w-5 h-5" />
                <span className="font-bold text-white text-xl ml-2">10+</span>
              </div>
              <span className="text-gray-300 text-sm">Dokter Spesialis</span>
            </div>

            <div className="flex justify-center items-center gap-2 flex-col border-l border-white/10 border-t md:border-t-0 pt-4 md:pt-0">
              <div className="flex items-center text-accent mb-1">
                <Calendar className="w-5 h-5" />
                <span className="font-bold text-white text-xl ml-2">15</span>
              </div>
              <span className="text-gray-300 text-sm">Tahun Pengalaman</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Arrow */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <ChevronDown className="w-10 h-10 text-white/70" />
      </motion.div>
    </section>
  );
};

export default Hero;
