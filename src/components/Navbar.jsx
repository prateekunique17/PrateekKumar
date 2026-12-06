import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-[var(--nav-bg)] border-[var(--border-strong)]'
          : 'bg-[var(--nav-bg)] border-[var(--border-color)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
        >
          <span className="font-serif-editorial text-lg font-medium tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-highlight)] transition-colors">
            {portfolioData.personal.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`group relative py-1 text-[13.5px] transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                {!isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[var(--accent-highlight)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-250" />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--accent-highlight)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <motion.a
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            href={portfolioData.personal.resumePath}
            download={portfolioData.personal.resumeFilename}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] hover:bg-[var(--button-primary-hover)] text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </motion.a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-card)]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1"
            >
              {portfolioData.navigation.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between py-2.5 px-3 border-l-2 text-sm transition-colors ${
                      isActive
                        ? 'border-[var(--accent-highlight)] bg-[var(--bg-secondary)] text-[var(--text-primary)] font-semibold'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-serif-editorial italic text-xs text-[var(--accent-highlight)]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[var(--border-color)]">
                <a
                  href={portfolioData.personal.resumePath}
                  download={portfolioData.personal.resumeFilename}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] text-xs font-medium tracking-wide"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
