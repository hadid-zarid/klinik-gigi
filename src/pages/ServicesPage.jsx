import React from 'react';
import Services from '../components/Services';
import CostCalculator from '../components/CostCalculator';
import BeforeAfter from '../components/BeforeAfter';

const ServicesPage = () => {
  return (
    <div className="pt-20">
      <Services />
      <BeforeAfter />
      <CostCalculator />
    </div>
  );
};

export default ServicesPage;
