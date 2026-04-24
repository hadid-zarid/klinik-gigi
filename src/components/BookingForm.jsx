import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format, isBefore, startOfToday, parse, addMinutes } from 'date-fns';
import id from 'date-fns/locale/id';
import { services } from '../data/services';
import { doctors } from '../data/doctors';
import { useBooking } from '../hooks/useBooking';
import { CheckCircle, Calendar, Clock, User, ChevronRight, ChevronLeft, UploadCloud } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingForm = () => {
  const { step, setStep, formData, updateData, nextStep, prevStep } = useBooking();
  const [selectedTime, setSelectedTime] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Available times for step 2
  const generateTimeSlots = () => {
    const slots = [];
    let currentTime = parse('08:00', 'HH:mm', new Date());
    const endTime = parse('17:00', 'HH:mm', new Date());
    
    while (isBefore(currentTime, endTime)) {
      slots.push(format(currentTime, 'HH:mm'));
      currentTime = addMinutes(currentTime, 30);
    }
    return slots;
  };
  
  const timeSlots = generateTimeSlots();

  // Disable past dates and Sundays (day 0)
  const disabledDays = [
    { before: startOfToday() },
    { dayOfWeek: [0] }
  ];

  const handleServiceSelect = (id) => updateData({ serviceId: id });
  const handleDoctorSelect = (e) => updateData({ doctorId: parseInt(e.target.value) });
  
  const handleDateSelect = (date) => {
    updateData({ date });
    updateData({ time: null }); // reset time when date changes
    setSelectedTime(null);
  };
  
  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    updateData({ time });
  };
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    updateData({ [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Booking Berhasil!');
    }, 2000);
  };

  const renderStepIcon = (num, label) => {
    const isActive = step >= num;
    return (
      <div className="flex flex-col items-center relative z-10 w-1/3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors duration-300 ${
          isActive ? 'bg-accent text-white shadow-[0_0_15px_rgba(0,201,167,0.4)]' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
        }`}>
          {step > num ? <CheckCircle className="w-5 h-5" /> : num}
        </div>
        <span className={`text-xs font-semibold text-center ${isActive ? 'text-primary dark:text-white' : 'text-gray-400'}`}>
          {label}
        </span>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-darkCard rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-none border border-gray-100 dark:border-gray-800 p-6 md:p-10">
      
      {/* Progress Bar */}
      {!isSuccess && (
        <div className="relative mb-12 flex justify-between">
          <div className="absolute top-5 left-[16.5%] right-[16.5%] h-1 bg-gray-200 dark:bg-gray-700 -z-0">
            <motion.div 
              className="h-full bg-accent"
              initial={{ width: '0%' }}
              animate={{ width: `${(step - 1) * 50}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {renderStepIcon(1, "Layanan & Dokter")}
          {renderStepIcon(2, "Tanggal & Waktu")}
          {renderStepIcon(3, "Data Pasien")}
        </div>
      )}

      {/* Main Form Area */}
      <div className="relative">
        <AnimatePresence mode="wait">
          
          {/* STEP 1 */}
          {step === 1 && !isSuccess && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-heading font-bold text-primary dark:text-white mb-4">Pilih Layanan</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {services.map(srv => (
                    <div 
                      key={srv.id}
                      onClick={() => handleServiceSelect(srv.id)}
                      className={`cursor-pointer border rounded-2xl p-4 transition-all ${
                        formData.serviceId === srv.id 
                          ? 'border-accent bg-accent/5 ring-2 ring-accent/20' 
                          : 'border-gray-200 dark:border-gray-700 hover:border-accent/50 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <h4 className={`font-bold ${formData.serviceId === srv.id ? 'text-accent' : 'text-primary dark:text-white'}`}>{srv.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">{srv.priceNote}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-primary dark:text-white mb-4">Pilih Dokter (Opsional)</h3>
                <select 
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  value={formData.doctorId || ''}
                  onChange={handleDoctorSelect}
                >
                  <option value="">Pilih Dokter Tersedia...</option>
                  {doctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name} - {doc.specialty}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={nextStep}
                  disabled={!formData.serviceId}
                  className="bg-accent disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  Lanjut <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 2 && !isSuccess && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-heading font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-accent" /> Pilih Tanggal
                  </h3>
                  <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 flex justify-center custom-daypicker">
                    <DayPicker 
                      mode="single"
                      selected={formData.date}
                      onSelect={handleDateSelect}
                      disabled={disabledDays}
                      className="!m-0"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-heading font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-accent" /> Pilih Waktu Pagi/Sore
                  </h3>
                  {formData.date ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-3 gap-3">
                      {timeSlots.map((time, idx) => {
                        const isRandomDisabled = idx === 3 || idx === 8; // dummy disabled logic
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            key={time}
                            disabled={isRandomDisabled}
                            onClick={() => handleTimeSelect(time)}
                            className={`py-2 rounded-lg text-sm font-medium transition-all ${
                              isRandomDisabled 
                                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 line-through cursor-not-allowed border outline-none border-transparent'
                                : isSelected
                                ? 'bg-accent text-white shadow-md'
                                : 'bg-white dark:bg-darkCard border border-gray-200 dark:border-gray-700 text-primary dark:text-white hover:border-accent hover:text-accent'
                            }`}
                          >
                            {time}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="h-full min-h-[250px] flex items-center justify-center bg-gray-50 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl text-gray-400">
                      Pilih tanggal terlebih dahulu
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button 
                  onClick={prevStep}
                  className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" /> Kembali
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!formData.date || !formData.time}
                  className="bg-accent disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  Lanjut <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 3 && !isSuccess && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-heading font-bold text-primary dark:text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-accent" /> Data Pasien
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nama Lengkap *</label>
                  <input required name="patientName" value={formData.patientName} onChange={handleInputChange} type="text" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nomor HP/WhatsApp *</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="081234567890" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Utama *</label>
                  <input required name="email" value={formData.email} onChange={handleInputChange} type="email" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="john.doe@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tanggal Lahir *</label>
                  <input required name="dob" value={formData.dob} onChange={handleInputChange} type="date" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2 mt-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Keluhan / Catatan</label>
                <textarea name="note" value={formData.note} onChange={handleInputChange} rows="3" className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-primary dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all" placeholder="Ceritakan keluhan Anda secara singkat..."></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload Foto Gigi (Opsional)</label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-6 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                  <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">Klik / Drag and drop foto disini</p>
                  <span className="text-xs text-gray-400">JPG, PNG maksimal 5MB</span>
                </div>
              </div>

              <div className="flex items-start gap-3 mt-6">
                <input required type="checkbox" name="consent" checked={formData.consent} onChange={handleInputChange} id="consent" className="mt-1 w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent" />
                <label htmlFor="consent" className="text-sm text-gray-600 dark:text-gray-400">
                  Saya menyetujui data pribadi diproses untuk keperluan pendaftaran klinik, dan akan hadir di jadwal yang telah ditentukan.
                </label>
              </div>

              {/* Summary Card before submit */}
              <div className="bg-primary/5 dark:bg-primary/20 border border-primary/10 dark:border-primary/30 p-5 rounded-2xl mt-6">
                 <h4 className="font-bold text-primary dark:text-white mb-2">Ringkasan Booking</h4>
                 <div className="grid grid-cols-2 gap-2 text-sm">
                   <div className="text-gray-600 dark:text-gray-400">Layanan:</div>
                   <div className="font-semibold text-primary dark:text-white text-right">{services.find(s=>s.id === formData.serviceId)?.title}</div>
                   {formData.doctorId && (
                      <>
                        <div className="text-gray-600 dark:text-gray-400">Dokter:</div>
                        <div className="font-semibold text-primary dark:text-white text-right">{doctors.find(d=>d.id === formData.doctorId)?.name}</div>
                      </>
                   )}
                   <div className="text-gray-600 dark:text-gray-400">Jadwal:</div>
                   <div className="font-semibold text-primary dark:text-white text-right">{formData.date && format(formData.date, 'dd MMM yyyy')} - {formData.time} WIB</div>
                 </div>
              </div>

              <div className="flex justify-between pt-4">
                <button 
                  type="button"
                  onClick={prevStep}
                  className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" /> Kembali
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={!formData.patientName || !formData.phone || !formData.email || !formData.dob || !formData.consent || isSubmitting}
                  className="bg-accent disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90 text-white px-8 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all min-w-[200px]"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>Konfirmasi Booking <CheckCircle className="w-5 h-5" /></>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* SUCCESS MODAL / STEP */}
          {isSuccess && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="mx-auto w-24 h-24 bg-success/10 text-success rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-heading font-bold text-primary dark:text-white mb-4">Booking Berhasil!</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-8">
                Terima kasih {formData.patientName}. Reservasi Anda untuk layanan {services.find(s=>s.id === formData.serviceId)?.title} pada tanggal {formData.date && format(formData.date, 'dd MMM yyyy')} pukul {formData.time} WIB telah kami catat. Tim kamu akan menghubungi via WhatsApp untuk konfirmasi H-1.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" /> Tambah ke Google Calendar
                </button>
                <button onClick={() => window.location.href='/'} className="w-full sm:w-auto bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white px-6 py-3 rounded-xl font-medium transition-colors">
                  Kembali ke Beranda
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <style>{`
        .custom-daypicker {
           --rdp-cell-size: 40px;
           --rdp-accent-color: #00C9A7;
           --rdp-background-color: rgba(0, 201, 167, 0.1);
        }
        .dark .custom-daypicker {
           color: #E6EDF3;
        }
        .dark .rdp-day_selected {
           color: white !important;
        }
      `}</style>
    </div>
  );
};

export default BookingForm;
