import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '../data/faqs';
import { Plus, Minus, MessageCircleQuestion } from 'lucide-react';

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-darkBg relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
             <MessageCircleQuestion className="w-8 h-8" />
          </div>
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Pusat Bantuan</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white mb-4">
            Pertanyaan yang Sering Diajukan
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Temukan jawaban atas pertanyaan umum seputar layanan klinik gigi kami.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id} 
                className={`bg-white dark:bg-darkCard border transition-all duration-300 rounded-2xl overflow-hidden ${
                  isOpen ? 'border-accent shadow-md' : 'border-gray-200 dark:border-gray-800'
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className={`font-semibold transition-colors ${isOpen ? 'text-accent' : 'text-primary dark:text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-accent/10 text-accent' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 mt-2 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-accent/5 rounded-3xl p-8 border border-accent/10">
          <h4 className="text-xl font-bold font-heading text-primary dark:text-white mb-2">Punya pertanyaan lain?</h4>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 max-w-md mx-auto">Tim customer service kami siap membantu menjawab pertanyaan spesifik Anda seputar perawatan.</p>
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition-colors">
            Hubungi via WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
