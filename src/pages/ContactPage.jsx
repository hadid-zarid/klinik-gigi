import React from 'react';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';

const ContactPage = () => {
  return (
    <div className="pt-20">
      <Contact />
      <div className="bg-gray-50 dark:bg-darkBg">
        <FAQ />
      </div>
    </div>
  );
};

export default ContactPage;
