import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import { AboutNotebookIllustration } from './Illustrations';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[var(--border-color)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="A little background"
          title="About Me"
          subtitle="Where I am studying, what I have built so far, and how I approach making software."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <blockquote className="pl-5 border-l-2 border-[var(--accent-highlight)] py-1">
              <p className="font-serif-editorial italic text-xl sm:text-2xl leading-snug text-[var(--text-primary)]">
                “{about.leadQuote}”
              </p>
            </blockquote>

            <div className="space-y-4 text-[15.5px] sm:text-base leading-relaxed text-[var(--text-body)]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:font-serif-editorial first-letter:text-4xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[var(--text-primary)]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Sketchbook Illustration + Unboxed Margin Notes */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-7"
          >
            <div className="flex flex-col items-start">
              <AboutNotebookIllustration />
              <span className="font-handwritten text-xl text-[var(--accent-highlight)] mt-1">
                notes from the workbench
              </span>
            </div>

            <div className="divide-y divide-[var(--border-color)] border-t border-[var(--border-color)]">
              {about.notes.map((note) => (
                <div key={note.label} className="py-4">
                  <h3 className="font-serif-editorial italic text-lg font-medium text-[var(--text-primary)] mb-1">
                    {note.label}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {note.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
