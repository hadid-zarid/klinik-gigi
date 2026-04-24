import React from 'react';
import BookingForm from '../components/BookingForm';
import { motion } from 'framer-motion';

const BookingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-darkBg pt-24 pb-16">
       <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h1 className="text-4xl font-heading font-bold text-primary dark:text-white mb-4">Reservasi Jadwal Secara Online</h1>
            <p className="text-gray-600 dark:text-gray-400">Pilih layanan, tentukan dokter, dan atur waktu kedatangan senyaman Anda tanpa perlu mengantri.</p>
          </motion.div>
          
          <BookingForm />
       </div>
    </div>
  );
};

export default BookingPage;
