import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
      toast.success('Pesan Anda berhasil terkirim! Tim kami akan segera menghubungi Anda.');
    }, 1500);
  };

  return (
    <section id="kontak" className="py-24 bg-white dark:bg-[#0d1117]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Hubungi Kami</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white mb-4">
            Mari Konsultasikan Senyum Anda
          </h3>
          <p className="text-gray-600 dark:text-gray-400">Tim Lyfe Care siap membantu segala kebutuhan informasi dan reservasi perawatan Anda.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
               <div className="bg-gray-50 dark:bg-darkCard p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-primary dark:text-white mb-2">Alamat Klinik</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Jl. Sudirman No. 88,<br/>Jakarta Selatan 12190</p>
               </div>
               
               <div className="bg-gray-50 dark:bg-darkCard p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-primary dark:text-white mb-2">Kontak</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">(021) 1234-5678</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">WA: +62 812-3456-7890</p>
               </div>

               <div className="bg-gray-50 dark:bg-darkCard p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-primary dark:text-white mb-2">Email</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">hello@lyfecare.id</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">support@lyfecare.id</p>
               </div>

               <div className="bg-gray-50 dark:bg-darkCard p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-primary dark:text-white mb-2">Jam Operasional</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">Senin–Jumat : 08.00–20.00</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Sabtu : 08.00–17.00</p>
                  <p className="text-red-500 text-sm font-medium mt-1">Minggu : Tutup</p>
               </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4 pt-2">
              <span className="font-medium text-primary dark:text-white mr-2">Ikuti Kami:</span>
              {[1, 2, 3, 4].map((idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-accent hover:text-white transition-all">
                  <Globe className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Google Map */}
            <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-3xl overflow-hidden shadow-inner">
               {/* Embed Google maps using an iframe - dummy coordinate for Jakarta */}
               <iframe 
                 title="Lyfe Care Map Location"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126934.34110323386!2d106.74108861009139!3d-6.196941459468903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d30079f01%3A0x2e74f2341fff266d!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen="" 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
               ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-darkCard p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl lg:-mt-10 lg:sticky lg:top-32">
            <h3 className="text-2xl font-bold font-heading text-primary dark:text-white mb-6">Kirim Pesan Langsung</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nama Lengkap *</label>
                 <input 
                   required type="text" 
                   value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                   className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-accent outline-none transition-all"
                   placeholder="Contoh: Budi Santoso"
                 />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email *</label>
                 <input 
                   required type="email" 
                   value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                   className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-accent outline-none transition-all"
                   placeholder="budi@email.com"
                 />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nomor Telepon/WA *</label>
                 <input 
                   required type="tel" 
                   value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                   className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-accent outline-none transition-all"
                   placeholder="08123456789"
                 />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pesan/Keluhan *</label>
                 <textarea 
                   required rows="4" 
                   value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                   className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                   placeholder="Tuliskan pertanyaan Anda..."
                 ></textarea>
              </div>
              <button 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-4 font-medium transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-wait"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Kirim Pesan <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
