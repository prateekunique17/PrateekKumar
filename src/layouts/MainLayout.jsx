import { MotionConfig } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout({
  children,
  theme,
  onToggleTheme,
  activeSection,
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-body)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--button-primary-bg)] focus:text-[var(--button-primary-text)] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={onToggleTheme}
          activeSection={activeSection}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
