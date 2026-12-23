import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_LINK } from '@/lib/constants';

const navItems = [
  { label: 'Case studies', href: '#case-studies', section: 'case-studies' },
  { label: 'Experience', href: '#experience', section: 'experience' },
  { label: 'Skills', href: '#skills', section: 'skills' },
  { label: 'Projects', href: '#projects', section: 'projects' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Contact', href: '#contact', section: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (window.scrollY < 300) {
        setActiveSection('');
        return;
      }

      const sections = ['contact', 'about', 'projects', 'skills', 'experience', 'case-studies'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (mobileOpen) {
      const close = () => setMobileOpen(false);
      window.addEventListener('scroll', close, { passive: true, once: true });
      return () => window.removeEventListener('scroll', close);
    }
  }, [mobileOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('');
    setMobileOpen(false);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-[hsl(20,10%,4%)]/80 backdrop-blur-md border-b border-white/[0.04]'
          : 'bg-[hsl(20,10%,4%)]/40 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
        <a
          href="#"
          onClick={handleLogoClick}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-full border border-white/[0.12] flex items-center justify-center text-[hsl(var(--color-text))] text-xs font-medium tracking-wider group-hover:border-[hsl(var(--color-accent))]/40 transition-colors duration-300">
            NS
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-4 lg:gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.section;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`font-mono text-[11px] lg:text-[12px] tracking-[1px] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'text-[hsl(var(--color-accent))]'
                    : 'text-[hsl(var(--color-text-secondary))] hover:text-[hsl(var(--color-text))]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] lg:text-[12px] tracking-[1px] uppercase text-[hsl(var(--color-taupe))] hover:text-[hsl(var(--color-accent))] transition-colors duration-300 pl-4 border-l border-white/[0.06]"
          >
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-[hsl(var(--color-text-secondary))]"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <>
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="17" y2="6" />
                <line x1="3" y1="14" x2="17" y2="14" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[hsl(20,10%,4%)]/95 backdrop-blur-md border-b border-white/[0.04]"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className={`font-mono text-[13px] tracking-[1.5px] uppercase transition-colors duration-300 ${
                    activeSection === item.section
                      ? 'text-[hsl(var(--color-accent))]'
                      : 'text-[hsl(var(--color-text-secondary))]'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="pt-2 border-t border-white/[0.06]"
              >
                <a
                  href={RESUME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="font-mono text-[13px] tracking-[1.5px] uppercase text-[hsl(var(--color-taupe))] hover:text-[hsl(var(--color-accent))] transition-colors"
                >
                  Resume
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
