import { useState } from 'react';

export function useBooking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceId: null,
    doctorId: null,
    date: null,
    time: null,
    patientName: '',
    phone: '',
    email: '',
    dob: '',
    note: '',
    consent: false
  });

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));
  
  const updateData = (data) => setFormData((prev) => ({ ...prev, ...data }));

  return { step, setStep, formData, updateData, nextStep, prevStep };
}
