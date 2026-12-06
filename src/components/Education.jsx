import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-b border-[var(--border-color)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Studies"
          title="Education"
          subtitle="Where I am studying computer science and machine learning, along with my schooling."
        />

        <div className="divide-y divide-[var(--border-color)] -mt-6">
          {portfolioData.education.map((edu, idx) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-60px' }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-7 pl-6 border-l-2 border-[var(--accent-highlight)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 mb-2">
                    <GraduationCap className="w-4 h-4 text-[var(--accent-highlight)]" />
                    <span className="font-serif-editorial italic text-sm text-[var(--accent-highlight)]">
                      {edu.level}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[var(--text-primary)] mb-1.5">
                    {edu.institution}
                  </h3>

                  {edu.stream && (
                    <p className="font-serif-editorial italic text-base text-[var(--accent-highlight)] mb-0.5">
                      {edu.stream}
                    </p>
                  )}

                  <p className="text-base sm:text-lg font-medium text-[var(--text-body)]">
                    {edu.degree}
                  </p>
                  {edu.specialization && (
                    <p className="font-serif-editorial italic text-base sm:text-lg text-[var(--text-secondary)] mt-0.5">
                      Specializing in {edu.specialization}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-4 lg:text-right flex flex-col lg:items-end gap-2 pt-3 lg:pt-0">
                  <span className="font-handwritten text-2xl text-[var(--accent-highlight)]">
                    {edu.period}
                  </span>

                  {edu.location && (
                    <span className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
                      <span>{edu.location}</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
