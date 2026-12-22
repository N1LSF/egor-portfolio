export type Locale = 'ru' | 'en';

export interface CodeProject {
  id: string;
  title: string;
  year: string;
  accentColor: string;
  repoName?: string;
  repoUrl?: string;
  liveUrl?: string;
  liveDomain?: string;
  screenshot: string;
  stack: string[];
  highlights: Record<Locale, [string, string, string]>;
  summary: Record<Locale, string>;
  details: Record<Locale, string[]>;
  role: Record<Locale, string>;
}

export const PROFILE = {
  firstName: {
    ru: 'ЕГОР',
    en: 'EGOR',
  },
  lastName: {
    ru: 'МАЛАХОВ',
    en: 'MALAKHOV',
  },
  name: {
    ru: 'Егор Малахов',
    en: 'Egor Malakhov',
  },
  roleShort: {
    ru: 'Фронтенд-разработчик и UX/UI дизайнер',
    en: 'Frontend Developer & UX/UI Designer',
  },
  // Положи своё фото в public/avatar.jpg и укажи './avatar.jpg'
  avatar: './avatar.jpg',
  handle: '@Akibayashi',
  telegramUrl: 'https://t.me/Akibayashi',
  githubHandle: 'N1LSF',
  githubUrl: 'https://github.com/N1LSF',
  domain: 'malakhov.site',
};

export const ABOUT_CONTENT = {
  ru: {
    heading: 'Обо мне',
    skillsHeading: 'Навыки',
    photoPlaceholder: 'Фото',
    bio: 'Фронтенд-разработчик и UX/UI-дизайнер. Делал коммерческие сайты для строительных компаний и компьютерных клубов, контентные платформы, веб-приложения и собственный VST3 аудио-плагин. Спокойно закрываю задачу целиком — от макета в Figma и вёрстки до настройки сервера, а также работаю с инфографикой, промо-графикой, видео и звуком. Открыт к работе в команде и фриланс-проектам.',
    skillRows: [
      {
        label: 'Фронтенд',
        items:
          'HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Vue.js, Astro, Tailwind CSS',
      },
      {
        label: 'Бэкенд и деплой',
        items:
          'Node.js, Git, Supabase, Sanity CMS, REST API, настройка серверов (Linux / VPS)',
      },
      {
        label: 'Дизайн и медиа',
        items:
          'UX/UI (Figma), инфографика и баннеры, видео, звук (VST3), английский (продвинутый)',
      },
    ],
  },
  en: {
    heading: 'About me',
    skillsHeading: 'Skills',
    photoPlaceholder: 'Photo',
    bio: "Frontend developer and UX/UI designer. I've built commercial sites for construction companies and PC gaming clubs, editorial platforms, web applications, and an original VST3 audio plugin. Comfortable taking a project from Figma mockups and frontend code all the way to Linux server setup, alongside infographics, promo design, video, and audio. Open to team roles and freelance work.",
    skillRows: [
      {
        label: 'Frontend',
        items:
          'HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Vue.js, Astro, Tailwind CSS',
      },
      {
        label: 'Backend & Deploy',
        items:
          'Node.js, Git, Supabase, Sanity CMS, REST APIs, Linux / VPS server setup',
      },
      {
        label: 'Design & Media',
        items:
          'UX/UI (Figma), infographics & banners, video, audio (VST3), English (Advanced)',
      },
    ],
  },
};

export const CODE_PROJECTS: CodeProject[] = [
  {
    id: 'sonaris-eq',
    title: 'SONARIS EQ',
    year: '2026',
    accentColor: '#2ee59d',
    repoName: 'N1LSF/sonaris-site',
    repoUrl: 'https://github.com/N1LSF/sonaris-site',
    liveUrl: 'https://sonaris-eq.ru/',
    liveDomain: 'sonaris-eq.ru',
    screenshot: './projects/sonaris-1.png',
    stack: ['JavaScript', 'HTML5', 'CSS', 'SEO'],
    highlights: {
      ru: ['24 полосы эквализации', '3 фазовых режима', 'Раздача установщика Windows'],
      en: ['24 EQ bands', '3 phase modes', 'Direct Windows installer'],
    },
    role: {
      ru: 'Дизайн и вёрстка сайта',
      en: 'Design & frontend',
    },
    summary: {
      ru: 'Сайт бесплатного 24-полосного параметрического эквалайзера под Windows с разбором возможностей плагина и скачиванием актуального релиза.',
      en: 'Website for a free 24-band parametric equalizer plugin for Windows with feature breakdown and direct release downloads.',
    },
    details: {
      ru: [
        'Подгрузка актуальной версии инсталлятора напрямую из релизов плагина.',
        'Айдентика продукта, иконки, Open Graph превью и настройка индексации в Яндекс и Google.',
        'Лёгкая статика на чистом JS и CSS без тяжёлых библиотек.',
      ],
      en: [
        'Fetches the latest installer version directly from plugin releases.',
        'Product branding, icons, Open Graph previews, and search engine indexing setup.',
        'Lightweight vanilla JS and CSS build with fast page load.',
      ],
    },
  },
  {
    id: 'swaaag',
    title: 'SWAAAG',
    year: '2026',
    accentColor: '#ff592c',
    repoName: 'N1LSF/swaaag',
    repoUrl: 'https://github.com/N1LSF/swaaag',
    liveUrl: 'https://swaaag.space/',
    liveDomain: 'swaaag.space',
    screenshot: './projects/swaaag-1.png',
    stack: ['React 18', 'Supabase', 'Vite', 'Deezer API'],
    highlights: {
      ru: ['14 экранов приложения', 'Оценка релизов по 5 осям', 'Рецензии в Markdown'],
      en: ['14 app screens', '5-criteria album scoring', 'Markdown reviews'],
    },
    role: {
      ru: 'Продукт, UI и фронтенд',
      en: 'Product, UI & frontend',
    },
    summary: {
      ru: 'Закрытый музыкальный клуб, где участники оценивают альбомы по 5 критериям из 50 баллов и публикуют рецензии.',
      en: 'Invite-only music club where members rate albums out of 50 across 5 criteria and publish reviews.',
    },
    details: {
      ru: [
        '14 экранов: лента релизов, форма оценки, редактор рецензий, страницы артистов, профили, инвайты и UI-кит.',
        'Авторизация и база данных на Supabase, обложки и треклисты подтягиваются из Deezer.',
        'Собственная дизайн-система и локально подключённые шрифты.',
      ],
      en: [
        '14 screens: release feed, rating flow, review editor, artist pages, profiles, invites, and a UI kit page.',
        'Supabase authentication and database paired with Deezer album metadata.',
        'Custom design system and self-hosted typography.',
      ],
    },
  },
  {
    id: 'delta-prime',
    title: 'Delta Prime',
    year: '2026',
    accentColor: '#f5b349',
    repoName: 'N1LSF/delta-prime',
    repoUrl: 'https://github.com/N1LSF/delta-prime',
    liveUrl: 'https://deltapri.me/',
    liveDomain: 'deltapri.me',
    screenshot: './projects/deltaprime-1.png',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion'],
    highlights: {
      ru: ['Каталог спецтехники', 'Отдельная UI-система', 'Фоновые WebGL-шейдеры'],
      en: ['Equipment catalog', 'Standalone UI system', 'WebGL background shaders'],
    },
    role: {
      ru: 'Фронтенд и дизайн-система',
      en: 'Frontend & design system',
    },
    summary: {
      ru: 'Коммерческий сайт аренды спецтехники на Next.js 15 с каталогом машин, выделенной дизайн-системой и плавной анимацией.',
      en: 'Commercial heavy-equipment rental site built with Next.js 15, featuring a fleet catalog, design system, and smooth motion.',
    },
    details: {
      ru: [
        'Статическая сборка на Next.js 15 App Router и React 19 с типизацией карточек техники.',
        'Отдельный файл документации дизайн-системы и анимации на Framer Motion + Paper Shaders.',
      ],
      en: [
        'Static Next.js 15 App Router and React 19 build with typed equipment cards.',
        'Dedicated design-system page and animations powered by Framer Motion and Paper Shaders.',
      ],
    },
  },
  {
    id: 'usmontage',
    title: 'УспехСтройМонтаж',
    year: '2026',
    accentColor: '#f5c518',
    liveUrl: 'https://usmontage.ru/',
    liveDomain: 'usmontage.ru',
    screenshot: './projects/usmontage-1.png',
    stack: ['Astro', 'GSAP', 'ScrollTrigger', 'Lenis', 'SEO'],
    highlights: {
      ru: ['Многостраничный сайт на Astro', 'Видео-фон, GSAP и скролл Lenis', 'Парк спецтехники и кейсы объектов'],
      en: ['Multi-page Astro site', 'Video hero, GSAP & Lenis scroll', 'Machinery fleet & project showcase'],
    },
    role: {
      ru: 'Дизайн и фронтенд-разработка',
      en: 'Design & frontend development',
    },
    summary: {
      ru: 'Многостраничный корпоративный сайт строительно-монтажной компании «УСМ» с видео-фоном, парком собственной спецтехники и галереей выполненных объектов.',
      en: 'Multi-page corporate website for construction contractor USM featuring a video hero, heavy machinery fleet showcase, and completed project gallery.',
    },
    details: {
      ru: [
        'Многостраничная сборка на Astro (услуги, парк техники, объекты, о компании, контакты) с быстрой загрузкой.',
        'Анимации на GSAP + ScrollTrigger, плавный скролл Lenis, кастомный прелоадер и фоновое видео на первом экране.',
        'Микроразметка Schema.org, локально подключённая типографика и форма заявок.',
      ],
      en: [
        'Multi-page Astro build covering services, equipment fleet, completed projects, company info, and contacts.',
        'GSAP + ScrollTrigger animations, Lenis smooth scroll, custom preloader, and full-bleed hero video.',
        'Schema.org structured metadata, self-hosted typography, and lead request form.',
      ],
    },
  },
  {
    id: 'morvax',
    title: 'MORVAX',
    year: '2026',
    accentColor: '#eb7a44',
    repoName: 'N1LSF/morvax-demo',
    repoUrl: 'https://github.com/N1LSF/morvax-demo',
    screenshot: './projects/morvax-1.jpg',
    stack: ['Vite', 'JavaScript', 'CSS Grid'],
    highlights: {
      ru: ['Игровые зоны и железо', 'Сравнение тарифов', 'Адаптивная вёрстка'],
      en: ['Gaming zones & specs', 'Rate comparison', 'Responsive layout'],
    },
    role: {
      ru: 'Дизайн и вёрстка лендинга',
      en: 'Landing design & markup',
    },
    summary: {
      ru: 'Промо-лендинг сети компьютерных клубов Санкт-Петербурга с обзором залов, конфигураций ПК и прайсом.',
      en: 'Promotional landing page for a St. Petersburg gaming club network covering PC specs, rooms, and pricing.',
    },
    details: {
      ru: [
        'Контрастная тёмная подача с быстрым переходом к тарифам и локациям клубов.',
        'Лёгкая сборка на Vite с плавным появлением секций при прокрутке.',
      ],
      en: [
        'High-contrast club layout focused on quick pricing and location lookup.',
        'Fast Vite build with smooth scroll-reveal transitions.',
      ],
    },
  },
];

export const UI_COPY = {
  nav: {
    about: { ru: 'Обо мне', en: 'About' },
    projects: { ru: 'Проекты', en: 'Projects' },
    capabilities: { ru: 'Чем занимаюсь', en: 'What I do' },
    contact: { ru: 'Контакты', en: 'Contact' },
  },
  showcase: {
    liveBtn: { ru: 'Сайт', en: 'Website' },
    repoBtn: { ru: 'GitHub', en: 'GitHub' },
    detailsBtn: { ru: 'Подробнее', en: 'Details' },
    stackHeading: { ru: 'Стек', en: 'Stack' },
    insideHeading: { ru: 'Внутри проекта', en: 'Inside the project' },
  },
  modal: {
    close: { ru: 'Закрыть', en: 'Close' },
    architecture: { ru: 'Что сделано в проекте', en: 'Project highlights' },
  },
  contact: {
    heading: { ru: 'Контакты', en: 'Contact' },
    body: {
      ru: 'По вопросам разработки сайтов, интерфейсов или дизайна баннеров, купонов и афиш — пиши в Telegram.',
      en: 'For websites, interfaces, or promotional banners, coupons, and posters — reach out on Telegram.',
    },
    copyHandle: { ru: 'Скопировать @Akibayashi', en: 'Copy @Akibayashi' },
    copied: { ru: 'Скопировано', en: 'Copied' },
  },
};
