import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import Technologies from './componetesPortafoleo/Technologies';
import Navbar from './componetesPortafoleo/Navbar';
import Hero from './componetesPortafoleo/Hero';
import About from './componetesPortafoleo/About';
import Projects from './componetesPortafoleo/Projects';
import Contact from './componetesPortafoleo/Contact';
import Footer from './componetesPortafoleo/Footer';
// import SistemaSolar from './Avatar3D';

type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

const Portfolio = () => {
  const { theme: _currentTheme } = useTheme(); // Obtener el tema para forzar re-renders
  const sectionRefs: Record<SectionId, React.MutableRefObject<HTMLElement | null>> = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    contact: useRef(null),
  };

  const [activeSection, setActiveSection] = useState<SectionId>('home');

  const handleNavigate = (id: SectionId) => {
    const section = sectionRefs[id].current;
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      // Al llegar al final de la página (incluido el footer, que no tiene ref propio),
      // forzamos "Contacto" como sección activa.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      Object.entries(sectionRefs).forEach(([id, ref]) => {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(id as SectionId);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-ink)] transition-colors duration-150">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <section ref={sectionRefs.home}>
        <Hero onNavigate={handleNavigate} />
      </section>

      <section ref={sectionRefs.projects}>
        <Projects />
      </section>

      <section ref={sectionRefs.about}>
        <About />
      </section>

      <section ref={sectionRefs.skills}>
        <Technologies />
      </section>

      <section ref={sectionRefs.contact}>
        <Contact />
      </section>

      {/* <section className="mt-8">
        <SistemaSolar/>
       </section> */}

      <Footer />
    </div>
  );
};

export default Portfolio;
