import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';
import PromoPage from './pages/PromoPage';
import BlogPage from './pages/BlogPage';
import BlogDetail from './pages/BlogDetail';
import LoyaltyPage from './pages/LoyaltyPage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-body">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/layanan" element={<ServicesPage />} />
            <Route path="/dokter" element={<DoctorsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/promo" element={<PromoPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/loyalty" element={<LoyaltyPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="/estimasi" element={<ServicesPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-center" />
      </div>
    </Router>
  );
}

export default App;
