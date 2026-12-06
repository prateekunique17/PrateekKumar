import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectVignette } from './Illustrations';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-body)]"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-[var(--border-color)] bg-[var(--bg-card)]">
              <div className="flex items-start gap-4">
                <div className="hidden sm:block pt-1">
                  <ProjectVignette projectId={project.id} />
                </div>
                <div>
                  <span className="font-handwritten text-lg text-[var(--accent-highlight)] block">
                    {project.status}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-serif-editorial text-3xl font-medium text-[var(--text-primary)]"
                  >
                    {project.name}
                  </h3>
                  <p className="font-serif-editorial italic text-base text-[var(--text-secondary)] mt-0.5">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 border border-[var(--border-strong)] bg-[var(--bg-main)] hover:border-[var(--accent-highlight)] text-[var(--text-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="font-serif-editorial italic text-lg text-[var(--text-primary)] mb-1.5">
                  What it does
                </h4>
                <p className="text-[15px] leading-relaxed text-[var(--text-body)]">
                  {project.whatItIs}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 border-y border-[var(--border-color)] bg-[var(--bg-main)]/60">
                <div>
                  <h4 className="font-serif-editorial italic text-base text-[var(--text-primary)] mb-1">
                    Problem it solves
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif-editorial italic text-base text-[var(--text-primary)] mb-1">
                    Who it helps
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.whoItHelps}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-serif-editorial italic text-lg text-[var(--text-primary)] mb-3">
                  Key things I built into it
                </h4>
                <ul className="space-y-2.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-body)]"
                    >
                      <span className="font-serif-editorial italic text-sm text-[var(--accent-highlight)] mt-0.5">
                        {idx + 1}.
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.personalNote && (
                <div className="pl-4 border-l-2 border-[var(--accent-highlight)]">
                  <p className="font-serif-editorial italic text-base text-[var(--text-secondary)]">
                    {project.personalNote}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-serif-editorial italic text-lg text-[var(--text-primary)] mb-3">
                  Technologies under the hood
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 border border-[var(--border-color)] bg-[var(--bg-main)] text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8 border-t border-[var(--border-color)] bg-[var(--bg-main)]">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] hover:bg-[var(--button-primary-hover)] text-xs font-medium tracking-wide transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Code on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[var(--text-secondary)]">
                  Repository link not listed
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] text-xs font-medium text-[var(--text-primary)] cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
