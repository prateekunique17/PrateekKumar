import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const categoryIcons = {
  'Programming Languages': Code2,
  'Frontend Development': Layout,
  'Backend Development': Server,
  'Databases & Vector Stores': Database,
  'AI & Machine Learning': Brain,
  'Developer Tools & Platforms': Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...portfolioData.skills.map((s) => s.category)];

  const visibleGroups =
    activeCategory === 'All'
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-b border-[var(--border-color)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Technical Index"
          title="Skills & Stack"
          subtitle="Languages, frameworks, AI tooling, and data platforms applied across projects and internships."
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 border text-xs font-mono-editorial uppercase tracking-wider cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)] ${
                  isSelected
                    ? 'border-[var(--accent-highlight)] bg-[var(--button-primary-bg)] text-[var(--button-primary-text)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clean Architectural Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGroups.map((group, idx) => {
            const IconComponent = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="border border-[var(--border-color)] bg-[var(--bg-card)] p-6 hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-color)]">
                  <h3 className="font-serif-editorial text-xl font-medium text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                  <IconComponent className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1.5 border border-[var(--border-color)] bg-[var(--bg-main)] text-xs sm:text-[13px] font-medium text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
