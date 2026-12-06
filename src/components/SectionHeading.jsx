import { motion } from 'framer-motion';
import { SectionSparkle } from './Illustrations';

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12"
    >
      <div className="flex items-center gap-2.5 mb-2.5">
        <SectionSparkle className="w-4 h-4 shrink-0" />
        <span className="font-serif-editorial italic text-sm text-[var(--accent-highlight)]">
          {index} — {eyebrow}
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
        <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.12] text-[var(--text-primary)]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
