import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import CaseStudies from '@/components/sections/CaseStudies';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

const Index = () => {
  return (
    <SmoothScrollProvider>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      <Navbar />

      <main className="relative">
        <Hero />
        <CaseStudies />
        <Experience />
        <Skills />
        <Projects />
        <About />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
};

export default Index;
