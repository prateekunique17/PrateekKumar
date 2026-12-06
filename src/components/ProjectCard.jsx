import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ProjectVignette } from './Illustrations';

export default function ProjectCard({ project, index, onSelect }) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 4,
      rotateY: x * 4,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      style={{ transformPerspective: 900 }}
      className="group flex flex-col border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] transition-colors"
    >
      {/* Illustrated Editorial Header */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open details for ${project.name}`}
        className="relative overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/65 p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-highlight)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="font-handwritten text-lg text-[var(--accent-highlight)] block">
              {project.status}
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-[27px] font-medium text-[var(--text-primary)] leading-tight">
              {project.name}
            </h3>
            <p className="font-serif-editorial italic text-sm text-[var(--text-secondary)]">
              {project.subtitle}
            </p>
          </div>

          <div className="transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-2">
            <ProjectVignette projectId={project.id} />
          </div>
        </div>
      </button>

      {/* Human-Friendly Project Story */}
      <div className="flex-1 flex flex-col p-6 space-y-5">
        {/* 1. What is this project? */}
        <p className="text-[14.5px] leading-relaxed text-[var(--text-body)]">
          {project.whatItIs}
        </p>

        {/* 2 & 3. Problem it solves + Who it helps */}
        <div className="space-y-3 pt-3 border-t border-[var(--border-color)] text-[13.5px] leading-relaxed">
          <div>
            <span className="font-serif-editorial italic font-medium text-[var(--text-primary)]">
              The problem:{' '}
            </span>
            <span className="text-[var(--text-secondary)]">
              {project.problemSolved}
            </span>
          </div>

          <div>
            <span className="font-serif-editorial italic font-medium text-[var(--text-primary)]">
              Who it helps:{' '}
            </span>
            <span className="text-[var(--text-secondary)]">
              {project.whoItHelps}
            </span>
          </div>
        </div>

        {/* 4. What makes it interesting */}
        <div className="pt-3 border-t border-[var(--border-color)] flex-1">
          <p className="font-serif-editorial italic text-sm font-medium text-[var(--accent-highlight)] mb-1">
            Why it&apos;s interesting
          </p>
          <p className="text-[13.5px] leading-relaxed text-[var(--text-body)]">
            {project.whatMakesItInteresting}
          </p>
        </div>

        {/* 5. Tech summary kept understated */}
        <p className="text-xs text-[var(--text-secondary)] pt-2">
          Built with {project.technologies.slice(0, 4).join(', ')}
          {project.technologies.length > 4
            ? ` + ${project.technologies.length - 4} more`
            : ''}
        </p>

        {/* Card Footer Actions */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-color)]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-highlight)] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
          >
            <span>See how it works</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} repository on GitHub`}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-[var(--accent-highlight)]" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
