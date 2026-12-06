import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Image as ImageIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const categories = [
  'Certifications & Bootcamps',
  'Internships',
  'Hackathons & Competitions',
];

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const items = portfolioData.certificates.filter(
    (cert) => cert.category === activeCategory
  );

  return (
    <section
      id="certificates"
      className="py-20 sm:py-28 border-b border-[var(--border-color)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Verified records"
          title="Certificates"
          subtitle="Official certifications, internship letters, and hackathon certificates — click any entry to open and view it directly."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category;
            const count = portfolioData.certificates.filter(
              (c) => c.category === category
            ).length;

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 border text-xs font-medium cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)] ${
                  isSelected
                    ? 'border-[var(--accent-highlight)] bg-[var(--button-primary-bg)] text-[var(--button-primary-text)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Clean Editorial Certificate Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((cert, idx) => {
            const href = `/certificates/${encodeURIComponent(cert.file)}`;
            const isImage = cert.format === 'PNG';

            return (
              <motion.a
                key={cert.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-40px' }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="mt-0.5 w-8 h-8 shrink-0 border border-[var(--border-color)] bg-[var(--bg-main)] flex items-center justify-center text-[var(--accent-highlight)] group-hover:border-[var(--accent-highlight)] transition-colors">
                    {isImage ? (
                      <ImageIcon className="w-4 h-4" />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-serif-editorial text-lg font-medium text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent-highlight)] transition-colors truncate">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ''} · {cert.format}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 shrink-0 text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                  <span className="hidden sm:inline">Open</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-highlight)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
