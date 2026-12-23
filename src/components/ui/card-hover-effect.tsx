import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../../lib/utils';

export interface HoverCardItem {
  id: string;
  label: string;
  title: string;
  description: string;
  href?: string;
  onClick?: () => void;
  actionLabel: string;
}

export const HoverEffect: React.FC<{
  items: HoverCardItem[];
  className?: string;
}> = ({ items, className }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-2 py-4 sm:py-6 md:grid-cols-3',
        className
      )}
    >
      {items.map((item, idx) => {
        const inner = (
          <>
            <AnimatePresence>
              {hoveredIndex === idx && (
                <motion.span
                  className="absolute inset-0 block h-full w-full rounded-[28px] bg-[#f4f1ea]/[0.08]"
                  layoutId="hoverBackground"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: { duration: 0.15 },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.15, delay: 0.15 },
                  }}
                />
              )}
            </AnimatePresence>

            <div className="relative z-20 flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#f4f1ea]/16 bg-[#0c0c10]/80 p-5 backdrop-blur-md transition-[border-color,transform] duration-150 group-hover:border-[#f4f1ea]/40 group-active:scale-[0.985] group-active:border-[#f4f1ea]/35 sm:rounded-[24px] sm:p-6 md:p-8">
              <div>
                <span className="text-xs font-medium text-[#8d8b86]">
                  {item.label}
                </span>
                <h4 className="font-display mt-2.5 break-words text-lg font-semibold tracking-tight text-[#f4f1ea] sm:mt-3 sm:text-xl">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8d8b86] sm:mt-3">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#f4f1ea] sm:mt-8">
                <span>{item.actionLabel}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </div>
            </div>
          </>
        );

        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group relative block h-full w-full p-1 sm:p-2"
              onMouseEnter={() => canHover() && setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {inner}
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            className="group relative block h-full w-full p-1 text-left sm:p-2"
            onMouseEnter={() => canHover() && setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
};
