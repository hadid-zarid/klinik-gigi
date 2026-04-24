import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Doctors from '../components/Doctors';
import Testimonials from '../components/Testimonials';
import StatsCounter from '../components/StatsCounter';
import BeforeAfter from '../components/BeforeAfter';
import CostCalculator from '../components/CostCalculator';

const Home = () => {
  return (
    <div>
      <Hero />
      <StatsCounter />
      <Services />
      <BeforeAfter />
      <Doctors />
      <CostCalculator />
      <Testimonials />
    </div>
  );
};

export default Home;
