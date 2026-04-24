import React, { useState, useEffect } from 'react';
import { services } from '../data/services';
import { Calculator, ShieldPlus, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CostCalculator = () => {
  const [selectedService, setSelectedService] = useState('');
  const [sessions, setSessions] = useState(1);
  const [hasInsurance, setHasInsurance] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [result, setResult] = useState({ normal: 0, discount: 0, total: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedService) {
      setResult({ normal: 0, discount: 0, total: 0 });
      return;
    }
    
    const service = services.find(s => s.id === parseInt(selectedService));
    if (!service) return;

    const basePrice = service.price;
    const normalTotal = basePrice * sessions;
    const discountAmount = hasInsurance ? (normalTotal * (discountPercent / 100)) : 0;
    const finalTotal = normalTotal - discountAmount;

    setResult({
      normal: normalTotal,
      discount: discountAmount,
      total: finalTotal
    });
  }, [selectedService, sessions, hasInsurance, discountPercent]);

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0a0f18] relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-2">Transparansi Biaya</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary dark:text-white">Kalkulator Estimasi Biaya</h3>
        </div>

        <div className="bg-white dark:bg-darkCard rounded-3xl p-6 md:p-10 shadow-xl border border-gray-100 dark:border-gray-800 grid md:grid-cols-5 gap-8">
          
          <div className="md:col-span-3 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pilih Layanan</label>
              <select 
                value={selectedService} 
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none"
              >
                <option value="">-- Pilih Layanan --</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Estimasi Jumlah Sesi/Kunjungan</label>
               <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="1" max="10" 
                    value={sessions} 
                    onChange={(e) => setSessions(parseInt(e.target.value))}
                    className="flex-grow accent-accent"
                  />
                  <span className="bg-gray-100 dark:bg-gray-800 w-12 h-12 flex items-center justify-center rounded-xl font-bold font-heading text-xl text-primary dark:text-white">{sessions}</span>
               </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2">
                   <ShieldPlus className="w-5 h-5 text-accent" />
                   <span className="font-medium text-gray-800 dark:text-gray-200">Gunakan Asuransi?</span>
                 </div>
                 <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={hasInsurance} onChange={(e) => setHasInsurance(e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                 </label>
               </div>
               
               {hasInsurance && (
                 <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4">
                   <span className="text-sm text-gray-600 dark:text-gray-400">Plafon/Diskon (%)</span>
                   <select 
                     value={discountPercent} 
                     onChange={(e) => setDiscountPercent(parseInt(e.target.value))}
                     className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-1 outline-none focus:ring-1 focus:ring-accent"
                   >
                     <option value="10">10%</option>
                     <option value="20">20%</option>
                     <option value="50">50%</option>
                     <option value="80">80%</option>
                     <option value="100">100% (Full Cover)</option>
                   </select>
                 </div>
               )}
            </div>
          </div>

          <div className="md:col-span-2 bg-primary dark:bg-gray-900 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-white border border-primary/20 shadow-lg relative overflow-hidden">
            <Calculator className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 text-white" />
            <div className="relative z-10 w-full">
              <h4 className="text-white/80 text-sm font-medium uppercase tracking-widest mb-6">Estimasi Total</h4>
              
              <div className="space-y-3 w-full text-left mb-8 border-b border-white/20 pb-6">
                <div className="flex justify-between text-sm">
                   <span className="text-white/70">Normal ({sessions}x)</span>
                   <span>Rp {result.normal.toLocaleString('id-ID')}</span>
                </div>
                {hasInsurance && (
                  <div className="flex justify-between text-sm">
                     <span className="text-accent text-xs">Potongan Asuransi</span>
                     <span className="text-accent">- Rp {result.discount.toLocaleString('id-ID')}</span>
                  </div>
                )}
              </div>
              
              <div className="mb-8">
                <span className="text-sm text-white/70 mb-1 block text-left">Total Biaya</span>
                <div className="text-3xl font-bold text-accent font-heading text-left">
                  Rp {result.total.toLocaleString('id-ID')}
                </div>
              </div>

              <button 
                onClick={() => navigate('/booking')}
                className="w-full bg-accent hover:bg-accent/90 text-white py-3 rounded-xl font-medium transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
              >
                Booking Sekarang <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostCalculator;
