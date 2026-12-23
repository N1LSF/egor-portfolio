import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, GithubLogo, X } from '@phosphor-icons/react';
import { UI_COPY, type CodeProject, type Locale } from '../data/portfolio';

interface Props {
  project: CodeProject | null;
  locale: Locale;
  onClose: () => void;
}

export const WorkModal: React.FC<Props> = ({ project, locale, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#050506]/88 p-2.5 backdrop-blur-xl sm:items-center sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="w-full max-w-5xl overflow-hidden rounded-[24px] border border-[#f4f1ea]/20 bg-[#0e0e11] text-[#f4f1ea] shadow-2xl sm:rounded-[32px]"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-scroll max-h-[88dvh] overflow-y-auto p-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:p-8">
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#f4f1ea]/12 pb-4 sm:mb-5 sm:items-center sm:gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-[#8d8b86] sm:text-sm">
                    {project.role[locale]}
                  </div>
                  <h3 className="font-display mt-1 text-lg font-semibold tracking-tight sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={UI_COPY.modal.close[locale]}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#f4f1ea]/25 px-3.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:bg-[#f4f1ea] hover:text-[#0a0a0b] active:scale-[0.96] sm:px-4"
                >
                  <X size={16} weight="regular" />
                  <span className="hidden sm:inline">{UI_COPY.modal.close[locale]}</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-[18px] border border-[#f4f1ea]/12 bg-[#09090b] sm:rounded-[24px]">
                <img
                  src={project.screenshot}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#c6c3bc]">
                {project.summary[locale]}
              </p>

              <h4 className="mt-6 text-sm font-semibold text-[#f4f1ea]">
                {UI_COPY.modal.architecture[locale]}
              </h4>
              <ul className="mt-3 space-y-2.5 pl-5 text-sm leading-relaxed text-[#b2afa8] sm:text-base">
                {project.details[locale].map((point) => (
                  <li key={point} className="list-disc">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f1ea]/12 pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#f4f1ea]/15 px-3.5 py-1 font-mono text-xs text-[#a8a59e]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#f4f1ea] px-5 text-sm font-semibold text-[#0a0a0b] transition-transform hover:bg-white active:scale-[0.97]"
                    >
                      <span>{UI_COPY.showcase.liveBtn[locale]}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f4f1ea]/35 px-5 text-sm font-medium text-[#f4f1ea] transition-colors hover:bg-[#f4f1ea]/10 active:scale-[0.97]"
                    >
                      <GithubLogo size={16} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
