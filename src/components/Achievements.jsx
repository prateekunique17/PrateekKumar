import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (!isInView) {
      if (!prefersReducedMotion) {
        setDisplayValue(0);
      }
      return;
    }
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    let rafId;
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const featuredAwards = portfolioData.achievements.filter((a) => a.featured);
  const finalistNotes = portfolioData.achievements.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 border-b border-[var(--border-color)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Hackathons & recognition"
          title="Achievements"
          subtitle="Weekend sprints and competitions where ideas turned into working prototypes."
        />

        {/* Editorial top-border highlights (varied feel, less boxy) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 mb-12">
          {featuredAwards.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group pt-5 border-t-2 border-[var(--border-strong)] hover:border-[var(--accent-highlight)] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="inline-flex items-center gap-2">
                    <Award className="w-4 h-4 text-[var(--accent-highlight)] transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-serif-editorial italic text-base font-medium text-[var(--accent-highlight)]">
                      {item.award}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl font-medium text-[var(--text-primary)] mb-1">
                  {item.title}
                </h3>

                {item.venue && (
                  <p className="text-xs text-[var(--text-secondary)] mb-2">
                    Hosted at {item.venue}
                  </p>
                )}

                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-body)] mt-2">
                  {item.details}
                </p>
              </div>

              {(item.metrics.length > 0 || item.projectTag) && (
                <div className="flex flex-wrap items-end justify-between gap-4 pt-4 mt-5 border-t border-[var(--border-color)]">
                  {item.metrics.length > 0 ? (
                    <div className="flex flex-wrap gap-6">
                      {item.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="flex items-baseline gap-1.5">
                          <span className="font-serif-editorial text-xl font-medium text-[var(--text-primary)]">
                            <AnimatedNumber
                              target={metric.value}
                              prefix={metric.prefix || ''}
                              suffix={metric.suffix || ''}
                            />
                          </span>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="font-serif-editorial italic text-xs text-[var(--text-secondary)]">
                      {item.prizeNote || 'First place prototype'}
                    </span>
                  )}

                  <div className="flex items-center gap-4">
                    {item.projectTag && (
                      <span className="font-handwritten text-lg text-[var(--accent-highlight)]">
                        built {item.projectTag}
                      </span>
                    )}
                    {item.certificateFile && (
                      <a
                        href={`/certificates/${encodeURIComponent(item.certificateFile)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-highlight)] transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
                        <span>View Certificate</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Compact Additional Finalist Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-5"
        >
          <p className="font-handwritten text-xl text-[var(--accent-highlight)] mb-3">
            More finalist mentions
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-color)]">
            {finalistNotes.map((item, idx) => (
              <div
                key={item.id}
                className={idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif-editorial text-lg font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <span className="text-xs text-[var(--text-secondary)] shrink-0">
                    {item.date}
                  </span>
                </div>
                <p className="text-xs font-medium text-[var(--accent-highlight)] mt-0.5 mb-1">
                  {item.award}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  {item.details}
                </p>
                {item.certificateFile && (
                  <a
                    href={`/certificates/${encodeURIComponent(item.certificateFile)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-highlight)] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
                    <span>View Certificate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
