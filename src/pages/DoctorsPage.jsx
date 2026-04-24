import React from 'react';
import Doctors from '../components/Doctors';
import Testimonials from '../components/Testimonials';

const DoctorsPage = () => {
  return (
    <div className="pt-20">
      <Doctors />
      <Testimonials />
    </div>
  );
};

export default DoctorsPage;
