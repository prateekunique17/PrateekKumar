import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-strong)] bg-[var(--bg-card)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-serif-editorial text-lg font-medium text-[var(--text-primary)]">
            {personal.name}
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            &copy; {currentYear} {personal.name}. Designed &amp; built in {personal.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
            <span>GitHub</span>
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${personal.email}?subject=Hello%20Prateek`}
            aria-label="Send email"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
            <span>Email</span>
          </a>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-main)] hover:border-[var(--accent-highlight)] text-xs font-medium text-[var(--text-primary)] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
