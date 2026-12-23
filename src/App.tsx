import React, { useMemo, useState } from 'react';
import {
  PROFILE,
  UI_COPY,
  type CodeProject,
  type Locale,
} from './data/portfolio';
import { VanteRibbonHero } from './components/motionsites/VanteRibbonHero';
import { AboutSection } from './components/motionsites/AboutSection';
import { StickyProjectsStack } from './components/motionsites/StickyProjectsStack';
import { CapabilitiesSheet } from './components/motionsites/CapabilitiesSheet';
import AnimatedGradient from './components/ui/animated-gradient';
import { HoverEffect, type HoverCardItem } from './components/ui/card-hover-effect';
import { WorkModal } from './components/WorkModal';

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('ru');
  const [activeProject, setActiveProject] = useState<CodeProject | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleLocale = () => {
    setLocale((prev) => {
      const next = prev === 'ru' ? 'en' : 'ru';
      document.documentElement.lang = next;
      return next;
    });
  };

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.open(PROFILE.telegramUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const contactItems: HoverCardItem[] = useMemo(
    () => [
      {
        id: 'tg-direct',
        label: 'Telegram',
        title: PROFILE.handle,
        description:
          locale === 'ru'
            ? 'Написать напрямую по сайтам, вёрстке или дизайну баннеров, купонов и афиш.'
            : 'Direct message for websites, frontend markup, or banner, coupon, and poster design.',
        href: PROFILE.telegramUrl,
        actionLabel: locale === 'ru' ? 'Открыть Telegram' : 'Open Telegram',
      },
      {
        id: 'github-profile',
        label: 'GitHub',
        title: `github.com/${PROFILE.githubHandle}`,
        description:
          locale === 'ru'
            ? 'Репозитории проектов на React, Next.js, Astro и TypeScript.'
            : 'Public repositories with React, Next.js, Astro, and TypeScript projects.',
        href: PROFILE.githubUrl,
        actionLabel: locale === 'ru' ? 'Перейти в профиль' : 'View profile',
      },
      {
        id: 'copy-handle',
        label: locale === 'ru' ? 'Быстрое копирование' : 'Quick copy',
        title: copied ? UI_COPY.contact.copied[locale] : PROFILE.handle,
        description:
          locale === 'ru'
            ? 'Скопировать ник в Telegram в буфер обмена.'
            : 'Copy Telegram handle to clipboard in one click.',
        onClick: handleCopyTelegram,
        actionLabel: copied
          ? UI_COPY.contact.copied[locale]
          : UI_COPY.contact.copyHandle[locale],
      },
    ],
    [copied, locale]
  );

  return (
    <div id="top" className="relative min-h-[100svh] text-[#f4f1ea]">
      <AnimatedGradient
        config={{ preset: 'Prism' }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div className="relative z-10">
        <VanteRibbonHero
          locale={locale}
          onToggleLocale={toggleLocale}
          onSelectProject={(proj) => setActiveProject(proj)}
        />

        <AboutSection locale={locale} />

        <StickyProjectsStack
          locale={locale}
          onSelectProject={(proj) => setActiveProject(proj)}
        />

        <CapabilitiesSheet locale={locale} />

        <footer
          id="contact"
          className="relative z-10 bg-transparent px-4 pt-16 pb-[calc(3rem+env(safe-area-inset-bottom,0px))] sm:px-8 sm:pt-20 md:px-10 md:pt-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
              <h2 className="jack-gradient-heading text-3xl leading-none font-bold tracking-tight sm:text-6xl md:text-7xl">
                {UI_COPY.contact.heading[locale]}
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-[#c6c3bc] sm:text-base">
                {UI_COPY.contact.body[locale]}
              </p>
            </div>

            <div className="mt-8">
              <HoverEffect items={contactItems} />
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f1ea]/16 pt-8 text-sm text-[#b8b5ad]">
              <span>
                {PROFILE.name[locale]} · {PROFILE.handle}
              </span>
              <div className="flex items-center gap-6">
                <a
                  href="#top"
                  className="text-[#f4f1ea] transition-opacity hover:opacity-70"
                >
                  {locale === 'ru' ? 'Наверх ↑' : 'Top ↑'}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#f4f1ea]"
                >
                  github.com/{PROFILE.githubHandle}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <WorkModal
        project={activeProject}
        locale={locale}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
};
