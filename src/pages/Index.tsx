import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

const Index = () => {
  const location = useLocation();

  // Handle scroll-to-section when navigating back from work detail pages
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (state?.scrollTo) {
      // Small delay to let the page render first
      setTimeout(() => {
        const el = document.getElementById(state.scrollTo!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      // Clear the state so it doesn't re-scroll on future renders
      window.history.replaceState({}, '');
    }
  }, [location]);

  return (
    <SmoothScrollProvider>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
};

export default Index;
