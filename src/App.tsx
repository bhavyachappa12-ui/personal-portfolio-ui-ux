import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionToNavMap: Array<{ id: string; navId: string }> = [
      { id: 'hero', navId: 'hero' },
      { id: 'about', navId: 'about' },
      { id: 'education', navId: 'about' },
      { id: 'experience', navId: 'experience' },
      { id: 'skills', navId: 'skills' },
      { id: 'services', navId: 'services' },
      { id: 'projects', navId: 'projects' },
      { id: 'process', navId: 'projects' },
      { id: 'contact', navId: 'contact' },
    ];

    const updateActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 80) {
        setActiveSection('contact');
        return;
      }

      const probeY = window.scrollY + 180;
      let current = 'hero';

      for (const { id, navId } of sectionToNavMap) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= probeY) {
          current = navId;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717] selection:bg-[#7C3AED]/20 selection:text-[#7C3AED] relative antialiased">
      <Navbar activeSection={activeSection} />
      
      <main className="relative">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
