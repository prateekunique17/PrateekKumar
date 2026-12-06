import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  HandDrawnArrow,
  HandDrawnUnderline,
  HeroDeskIllustration,
} from './Illustrations';

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const illustrationY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const { personal } = portfolioData;

  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[var(--border-color)]"
    >
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-handwritten text-2xl sm:text-[28px] text-[var(--accent-highlight)] mb-2"
            >
              Hello, I&apos;m {personal.name}.
            </motion.p>

            {/* Conversational Serif Headline with Hand-Drawn Underline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.08] text-[var(--text-primary)] mb-7"
            >
              I enjoy turning practical ideas into{' '}
              <span className="relative inline-block italic">
                useful web apps
                <HandDrawnUnderline className="absolute -bottom-1.5 left-0" />
              </span>{' '}
              and AI tools.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="text-base sm:text-[17px] text-[var(--text-body)] leading-relaxed max-w-xl mb-9"
            >
              {personal.intro}
            </motion.p>

            {/* Interactive CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] hover:bg-[var(--button-primary-hover)] text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={personal.resumePath}
                download={personal.resumeFilename}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] text-[var(--text-primary)] text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
              >
                <Download className="w-4 h-4 text-[var(--accent-highlight)]" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>

            {/* Social & Direct Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.56 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 border-t border-[var(--border-color)] text-sm"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Github className="w-4 h-4 text-[var(--accent-highlight)]" />
                <span>GitHub</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[var(--accent-highlight)]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personal.email}?subject=Hello%20Prateek`}
                className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--accent-highlight)]" />
                <span>{personal.email}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
                <span>{personal.location}</span>
              </span>
            </motion.div>
          </div>

          {/* Right Creative Desk Illustration + Handwritten Note */}
          <motion.div
            style={{ y: illustrationY }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <HeroDeskIllustration />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex items-center gap-2 mt-1"
            >
              <HandDrawnArrow className="w-10 h-7 -mt-3" />
              <p className="font-handwritten text-xl sm:text-2xl text-[var(--text-secondary)]">
                B.E. CSE (AI &amp; ML) · Chitkara University, 2029
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
