import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light Classic Academia theme' : 'Switch to dark Black Academia theme'}
      title={isDark ? 'Classic Academia (Light)' : 'Black Academia (Dark)'}
      className="group relative inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] text-[var(--text-primary)] text-xs font-medium cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -25, opacity: 0, scale: 0.85 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="inline-flex items-center justify-center text-[var(--accent-highlight)]"
      >
        {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </motion.span>
      <span className="hidden sm:inline text-xs">
        {isDark ? 'Light' : 'Dark'}
      </span>
    </motion.button>
  );
}
