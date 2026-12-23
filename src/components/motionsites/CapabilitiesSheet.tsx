import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { Locale } from '../../data/portfolio';

const CharSpan: React.FC<{
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline">
      <span className="opacity-20">{char}</span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
};

export const ScrollRevealParagraph: React.FC<{ text: string }> = ({ text }) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.3'],
  });

  const chars = Array.from(text);

  return (
    <p
      ref={ref}
      className="mx-auto max-w-3xl text-center text-xl leading-[1.42] font-medium tracking-tight text-[#f4f1ea] sm:text-3xl md:text-[36px]"
    >
      {chars.map((ch, i) => {
        const start = i / chars.length;
        const end = Math.min(1, start + 1 / chars.length + 0.03);
        return (
          <CharSpan
            key={i}
            char={ch}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

const SERVICES_DATA = {
  ru: [
    {
      num: '01',
      name: 'Сайты, веб-сервисы и деплой',
      desc: 'Лендинги, блоги и многостраничные приложения на React, Next.js, Vue.js, Astro и TypeScript. Подключаю Node.js, Supabase, Sanity CMS и настраиваю сервер.',
    },
    {
      num: '02',
      name: 'UX/UI дизайн и интерфейсы',
      desc: 'Проектирую логику экранов и макеты в Figma, собираю UI-киты и переношу дизайн в вёрстку с аккуратной анимацией.',
    },
    {
      num: '03',
      name: 'Баннеры, инфографика и афиши',
      desc: 'Рекламные баннеры для сайтов и соцсетей, понятная инфографика, постеры мероприятий и обложки под нужные форматы.',
    },
    {
      num: '04',
      name: 'Купоны, промо и работа с медиа',
      desc: 'Скидочные купоны, подарочные сертификаты и промо-карточки, а также монтаж видео и работа со звуком.',
    },
  ],
  en: [
    {
      num: '01',
      name: 'Websites, Web Apps & Deployment',
      desc: 'Landing pages, blogs, and multi-screen web apps built with React, Next.js, Vue.js, Astro, and TypeScript — including Node.js, Supabase, Sanity CMS, and server setup.',
    },
    {
      num: '02',
      name: 'UX/UI Design & Interfaces',
      desc: 'Screen architecture and Figma mockups, reusable UI kits, and pixel-accurate implementation with smooth motion.',
    },
    {
      num: '03',
      name: 'Banners, Infographics & Posters',
      desc: 'Web and social ad banners, structured infographics, event posters, and cover visuals sized for every placement.',
    },
    {
      num: '04',
      name: 'Coupons, Promo & Media',
      desc: 'Discount coupons, gift certificates, and campaign cards, alongside video editing and audio production.',
    },
  ],
};

export const CapabilitiesSheet: React.FC<{ locale: Locale }> = ({ locale }) => {
  const statement =
    locale === 'ru'
      ? 'Беру на себя весь путь задачи: от макета в Figma и вёрстки до настройки сервера, промо-графики, видео и звука.'
      : 'Handling the full lifecycle of a deliverable: from Figma mockups and frontend code to server setup, promo graphics, video, and audio.';

  const rows = SERVICES_DATA[locale];

  return (
    <>
      <section className="bg-transparent px-5 pt-6 pb-14 sm:px-8 md:px-10 md:pt-10 md:pb-20">
        <div className="mx-auto max-w-4xl">
          <ScrollRevealParagraph text={statement} />
        </div>
      </section>

      <section
        id="capabilities"
        className="relative z-20 rounded-[28px] bg-[#f4f1ea] px-4 py-14 text-[#0a0a0b] shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:rounded-[48px] sm:px-8 sm:py-20 md:rounded-[64px] md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display mb-10 text-center text-3xl leading-none font-bold tracking-tight sm:mb-20 sm:text-6xl md:text-7xl">
            {locale === 'ru' ? 'Чем занимаюсь' : 'What I do'}
          </h2>

          <div className="divide-y divide-[#0a0a0b]/15 border-t border-b border-[#0a0a0b]/15">
            {rows.map((row, idx) => (
              <motion.div
                key={row.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '40px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="flex flex-col justify-between gap-3.5 py-6 sm:gap-6 sm:py-11 md:flex-row md:items-center md:gap-12"
              >
                <span className="font-display text-3xl leading-none font-bold tracking-tight text-[#0a0a0b] sm:text-6xl md:w-48 md:text-7xl">
                  {row.num}
                </span>

                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl md:text-2xl">
                    {row.name}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#0a0a0b]/70 sm:text-base md:text-lg">
                    {row.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
