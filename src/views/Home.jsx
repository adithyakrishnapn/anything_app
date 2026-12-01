import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import TemplateShowcase from '../components/TemplateShowcase';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CTA from '../components/CTA';
import Clients from '../components/Clients';


const Home = () => {

  return (
    <main>
      <Hero />
      <Services />
      <TemplateShowcase />
      <Clients />
      <WhyChooseUs />
      <Process />
      <CTA />
    </main>
  );
};

export default Home;
