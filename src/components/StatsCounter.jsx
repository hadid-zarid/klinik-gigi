import React, { useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCounter } from '../hooks/useCounter';
import { Users, Award, Calendar, ThumbsUp } from 'lucide-react';

const CountUp = ({ end, suffix = '', duration = 2000, startOnVisible = false }) => {
  const ref = useRef(null);
  const isVisible = useScrollAnimation(ref, { threshold: 0.5 });
  const count = useCounter(isVisible || !startOnVisible ? end : 0, duration);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
      {count}{suffix}
    </div>
  );
};

const StatsCounter = () => {
  return (
    <section className="py-20 relative bg-primary dark:bg-[#060a10] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
           
           <div className="flex flex-col items-center text-center px-4">
             <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6">
               <Users className="w-6 h-6 text-accent" />
             </div>
             <CountUp end={2000} suffix="+" startOnVisible={true} />
             <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Pasien Puas</p>
           </div>

           <div className="flex flex-col items-center text-center px-4">
             <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6">
               <Award className="w-6 h-6 text-accent" />
             </div>
             <CountUp end={10} startOnVisible={true} />
             <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Dokter Spesialis</p>
           </div>

           <div className="flex flex-col items-center text-center px-4">
             <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6">
               <Calendar className="w-6 h-6 text-accent" />
             </div>
             <CountUp end={15} startOnVisible={true} />
             <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Tahun Pengalaman</p>
           </div>

           <div className="flex flex-col items-center text-center px-4">
             <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6">
               <ThumbsUp className="w-6 h-6 text-accent" />
             </div>
             <CountUp end={98} suffix="%" startOnVisible={true} />
             <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Tingkat Kepuasan</p>
           </div>

         </div>
      </div>
    </section>
  );
};

export default StatsCounter;
