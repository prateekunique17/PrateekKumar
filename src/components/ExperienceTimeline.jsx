import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-12">
      {/* Subtle static hairline */}
      <div
        aria-hidden="true"
        className="absolute left-2 sm:left-4 top-3 bottom-3 w-[1px] bg-[var(--border-color)]"
      />

      {/* Scroll-drawn ink accent line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScaleY, originY: 0 }}
        className="absolute left-2 sm:left-4 top-3 bottom-3 w-[2px] -translate-x-[0.5px] bg-[var(--accent-highlight)]"
      />

      <div className="divide-y divide-[var(--border-color)]">
        {portfolioData.experience.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-60px' }}
            transition={{
              duration: 0.55,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative py-8 first:pt-2 last:pb-2"
          >
            {/* Timeline dot marker */}
            <span
              aria-hidden="true"
              className="absolute -left-[25px] sm:-left-[39px] top-10 first:top-4 w-3 h-3 rounded-full border-2 border-[var(--accent-highlight)] bg-[var(--bg-main)]"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
              {/* Left metadata column */}
              <div className="md:col-span-4 space-y-1">
                <p className="font-serif-editorial italic text-sm text-[var(--accent-highlight)]">
                  {item.duration}
                </p>
                <h3 className="font-serif-editorial text-2xl font-medium text-[var(--text-primary)]">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {item.organization} · {item.type}
                </p>
              </div>

              {/* Right narrative column */}
              <div className="md:col-span-8 space-y-4">
                <p className="font-serif-editorial italic text-base sm:text-lg text-[var(--text-primary)]">
                  {item.summary}
                </p>

                <ul className="space-y-2.5">
                  {item.responsibilities.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-body)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-1.5 h-[1.5px] shrink-0 bg-[var(--accent-highlight)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-[var(--text-secondary)]">
                  {item.stack.map((tech, tIdx) => (
                    <span key={tech}>
                      {tech}
                      {tIdx < item.stack.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
