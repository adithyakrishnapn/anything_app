import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Services from '../components/Services';
import TemplateShowcase from '../components/TemplateShowcase';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CTA from '../components/CTA';
import Clients from '../components/Clients';
import { siteUrl } from '../helper/SiteHelper';


const Home = () => {

  return (
    <main>
      <Helmet>
        <title>anythingventures | Web Development Studio for High-Performing Websites</title>
        <meta
          name="description"
          content="anythingventures builds fast, conversion-focused websites, apps, and digital experiences for ambitious businesses worldwide."
        />
        <meta
          name="keywords"
          content="web development studio, website design, UI UX, React development, custom websites, SEO services, digital marketing, India web agency, high-performance websites"
        />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:title" content="anythingventures | Web Development Studio" />
        <meta
          property="og:description"
          content="High-performing websites, apps, and marketing that drive growth."
        />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="anythingventures" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="anythingventures | Web Development Studio" />
        <meta
          name="twitter:description"
          content="High-performing websites, apps, and marketing that drive growth."
        />
      </Helmet>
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
