import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import TemplateShowcase from '../components/TemplateShowcase';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <main>
      <Hero />
      <Services />
      <TemplateShowcase />
      <WhyChooseUs />
      <Process />
      <CTA />
    </main>
  );
};

export default Home;
