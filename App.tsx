
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AcademicStages from './components/AcademicStages';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GeminiAssistant from './components/GeminiAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-cairo flex flex-col">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20 bg-white">
          <About />
        </section>

        <section id="features" className="py-20 bg-blue-50">
          <Features />
        </section>

        <section id="stages" className="py-20 bg-white">
          <AcademicStages />
        </section>

        <section id="gallery" className="py-20 bg-gray-50">
          <Gallery />
        </section>

        <section id="contact" className="py-20 bg-white">
          <Contact />
        </section>
      </main>

      <Footer />
      
      {/* AI Assistant FAB */}
      <GeminiAssistant />
    </div>
  );
};

export default App;
