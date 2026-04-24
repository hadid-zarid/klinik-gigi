import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Smile, ArrowUp, Mail, MapPin, Phone, Globe } from 'lucide-react';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
       if (window.scrollY > 300) {
         setShowScrollTop(true);
       } else {
         setShowScrollTop(false);
       }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary dark:bg-[#060a10] text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-blue-500 to-accent"></div>
      
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1 */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg text-accent">
                <Smile className="w-6 h-6" />
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Lyfe Care
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Klinik perawatan gigi spesialis modern, menghadirkan estetika dan fungsionalitas terbaik untuk senyum sehat keluarga Indonesia.
            </p>
            <div className="flex items-center gap-3">
              {[1, 2, 3, 4].map((idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-accent hover:-translate-y-1 flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300"><Globe className="w-5 h-5" /></a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Menu Cepat</h4>
            <ul className="space-y-3">
              <li><Link to="/layanan" className="text-gray-400 hover:text-accent transition-colors">Layanan Kami</Link></li>
              <li><Link to="/dokter" className="text-gray-400 hover:text-accent transition-colors">Tim Dokter</Link></li>
              <li><Link to="/promo" className="text-gray-400 hover:text-accent transition-colors">Promo Spesial</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-accent transition-colors">Blog & Artikel</Link></li>
              <li><Link to="/estimasi" className="text-gray-400 hover:text-accent transition-colors">Estimasi Biaya</Link></li>
              <li><Link to="/loyalty" className="text-gray-400 hover:text-accent transition-colors">Cek Loyalty Poin</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Layanan Utama</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Veneer & Whitening</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Kawat Gigi / Behel</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Implan Gigi Premium</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Scaling & Polishing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Perawatan Gigi Anak</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Informasi Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5" />
                <span className="text-gray-400 text-sm">Jl. Sudirman No. 88,<br/>Jakarta Selatan 12190</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-gray-400 text-sm">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-gray-400 text-sm">hello@lyfecare.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Lyfe Care Dental Clinic. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
             <a href="#" className="hover:text-accent transition-colors">Kebijakan Privasi</a>
             <a href="#" className="hover:text-accent transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-6 left-6 z-50 w-12 h-12 bg-primary dark:bg-gray-800 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 border border-white/10 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
