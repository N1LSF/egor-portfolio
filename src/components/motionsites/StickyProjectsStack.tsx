import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import {
  CODE_PROJECTS,
  UI_COPY,
  type CodeProject,
  type Locale,
} from '../../data/portfolio';

interface CardProps {
  project: CodeProject;
  index: number;
  isLast: boolean;
  isDesktop: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  locale: Locale;
  onSelect: (project: CodeProject) => void;
}

const StickyProjectCard: React.FC<CardProps> = ({
  project,
  index,
  isLast,
  isDesktop,
  progress,
  range,
  targetScale,
  locale,
  onSelect,
}) => {
  const scale = useTransform(progress, range, [1, targetScale]);
  const num = String(index + 1).padStart(2, '0');

  return (
    <div
      className={
        isLast
          ? 'flex items-start justify-center pt-2 pb-10 md:sticky md:top-20 md:pt-4 md:pb-24'
          : 'flex items-start justify-center py-3 md:sticky md:top-20 md:min-h-[78vh] md:py-4'
      }
    >
      <motion.article
        style={
          isDesktop
            ? {
                scale,
                top: `${index * 22}px`,
              }
            : undefined
        }
        className="relative w-full max-w-7xl origin-top rounded-[26px] border border-[#f4f1ea]/22 bg-[#0a0a0d]/84 p-4 shadow-[0_-18px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:rounded-[40px] sm:p-7 md:rounded-[54px] md:p-9 md:shadow-[0_-24px_60px_rgba(0,0,0,0.75)]"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#f4f1ea]/12 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-7">
            <span className="jack-gradient-heading text-3xl leading-none font-bold tracking-tight sm:text-6xl md:text-7xl">
              {num}
            </span>
            <div>
              <div className="text-xs text-[#8d8b86] sm:text-sm">
                {project.role[locale]}
              </div>
              <h3 className="font-display mt-1 text-xl font-semibold tracking-tight text-[#f4f1ea] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a7a49e] sm:text-base">
                {project.summary[locale]}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#f4f1ea] px-4 text-sm font-semibold text-[#0a0a0b] transition-transform duration-150 hover:bg-white active:scale-[0.97] sm:h-11 sm:px-6"
              >
                <span>{UI_COPY.showcase.liveBtn[locale]}</span>
                <span>↗</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f4f1ea]/45 px-4 text-sm font-medium text-[#f4f1ea] transition-colors duration-150 hover:bg-[#f4f1ea]/10 active:scale-[0.97] sm:h-11 sm:px-6"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f4f1ea]/20 px-4 text-sm text-[#a8a59e] transition-colors duration-150 hover:border-[#f4f1ea]/45 hover:text-[#f4f1ea] active:scale-[0.97] sm:h-11 sm:px-5"
            >
              <span>{UI_COPY.showcase.detailsBtn[locale]}</span>
            </button>
          </div>
        </div>

        {/* Left: Stack + Inside the project cards | Right: 1 Clean Main Screenshot (screenshot first on mobile) */}
        <div className="mt-5 grid grid-cols-1 items-stretch gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-12">
          <div className="order-2 flex flex-col justify-between gap-3.5 sm:gap-4 md:order-1 md:col-span-5">
            {/* Stack Card */}
            <div className="flex flex-1 flex-col justify-center rounded-[20px] border border-[#f4f1ea]/12 bg-[#121318]/90 p-4 sm:rounded-[32px] sm:p-6">
              <div className="font-mono text-xs text-[#8d8b86]">
                {project.repoName ?? project.liveDomain ?? project.year}
              </div>
              <h4 className="font-display mt-1.5 text-lg font-semibold text-[#f4f1ea] sm:text-xl">
                {UI_COPY.showcase.stackHeading[locale]}
              </h4>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                {project.stack.map((tech) => (
                  <div
                    key={tech}
                    className="truncate rounded-xl border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.04] px-3.5 py-2 font-mono text-xs text-[#f4f1ea] sm:text-sm"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Inside the Project Card */}
            <div className="flex flex-1 flex-col justify-center rounded-[20px] border border-[#f4f1ea]/12 bg-[#121318]/90 p-4 sm:rounded-[32px] sm:p-6">
              <div
                className="font-mono text-xs"
                style={{ color: project.accentColor }}
              >
                {project.liveDomain ?? project.year}
              </div>
              <h4 className="font-display mt-1.5 text-lg font-semibold text-[#f4f1ea] sm:text-xl">
                {UI_COPY.showcase.insideHeading[locale]}
              </h4>
              <ul className="mt-3.5 flex flex-col gap-2">
                {project.highlights[locale].map((line) => (
                  <li
                    key={line}
                    className="flex items-center gap-3 rounded-xl bg-[#f4f1ea]/[0.04] px-3.5 py-2 text-xs text-[#e4e1da] sm:text-sm"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Single Main Project Screenshot (exact 16:10 native proportion) */}
          <div
            onClick={() => onSelect(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(project);
              }
            }}
            className="group order-1 flex cursor-pointer items-center overflow-hidden rounded-[20px] border border-[#f4f1ea]/14 bg-[#121318] sm:rounded-[34px] md:order-2 md:col-span-7"
          >
            <img
              src={project.screenshot}
              alt={project.title}
              loading="lazy"
              className="aspect-[16/10] h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.015]"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const StickyProjectsStack: React.FC<{
  locale: Locale;
  onSelectProject: (project: CodeProject) => void;
}> = ({ locale, onSelectProject }) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const total = CODE_PROJECTS.length;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-transparent px-4 pt-12 pb-4 sm:px-8 md:px-10 md:pt-24 md:pb-8"
    >
      <div className="mx-auto mb-8 max-w-7xl sm:mb-12 md:mb-16">
        <h2 className="jack-gradient-heading text-3xl leading-none font-bold tracking-tight sm:text-6xl md:text-7xl">
          {locale === 'ru' ? 'Проекты' : 'Projects'}
        </h2>
      </div>

      <div className="relative">
        {CODE_PROJECTS.map((project, index) => {
          const targetScale = 1 - (total - 1 - index) * 0.03;
          const start = index * (1 / total);
          return (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              isLast={index === total - 1}
              isDesktop={isDesktop}
              progress={scrollYProgress}
              range={[start, 1]}
              targetScale={targetScale}
              locale={locale}
              onSelect={onSelectProject}
            />
          );
        })}
      </div>
    </section>
  );
};
