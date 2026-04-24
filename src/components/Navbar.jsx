import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, Smile } from 'lucide-react';
import { useDarkMode } from '../hooks/useDarkMode';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useDarkMode();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}`;
      
      setScrollProgress(scroll);
      setIsScrolled(totalScroll > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Layanan', path: '/layanan' },
    { name: 'Dokter', path: '/dokter' },
    { name: 'Promo', path: '/promo' },
    { name: 'Blog', path: '/blog' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <>
      <div 
        className="fixed top-0 left-0 h-1 bg-accent z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-accent p-2 rounded-lg text-white group-hover:scale-105 transition-transform">
                <Smile className="w-6 h-6" />
              </div>
              <span className={`font-heading font-bold text-2xl ${isScrolled ? 'text-white' : 'text-primary dark:text-white'}`}>
                Lyfe Care
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium hover:text-accent transition-colors ${
                    isScrolled ? 'text-gray-200' : 'text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full hover:bg-gray-200/20 transition-colors ${
                  isScrolled ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                }`}
                aria-label="Toggle Dark Mode"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <Link
                to="/booking"
                className="bg-accent hover:bg-accent/90 text-white px-6 py-2.5 rounded-full font-medium transition-all hover:scale-105 shadow-lg shadow-accent/30"
              >
                Booking Sekarang
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full ${isScrolled ? 'text-white' : 'text-gray-800 dark:text-white'}`}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 focus:outline-none ${isScrolled ? 'text-white' : 'text-gray-800 dark:text-white'}`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-64 bg-white dark:bg-darkCard shadow-2xl z-50 flex flex-col p-6"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-gray-800 dark:text-gray-200" />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-accent"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-8">
                <Link
                  to="/booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-accent hover:bg-accent/90 text-white text-center px-6 py-3 rounded-full font-medium"
                >
                  Booking Sekarang
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
