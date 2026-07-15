import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Testimonial from './components/Testimonial';
import Faq from './components/Faq';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';

function App() {
  return (
    <Layout>
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <WhyUs />
      <Gallery />
      <Process />
      <Testimonial />
      <Faq />
      <FinalCTA />
      <Contact />
    </Layout>
  );
}

export default App;
