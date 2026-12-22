# Егор Малахов — Портфолио (`malakhov.site`)

Персональный сайт-портфолио (`RU` / `EN`): фронтенд-разработка, интерфейсы, веб-продукты и промо-графика.

- **Сайт:** https://malakhov.site
- **Telegram:** [@Akibayashi](https://t.me/Akibayashi)
- **GitHub:** [github.com/N1LSF](https://github.com/N1LSF)

## Стек

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Three.js / WebGL2 (3D-лента в Hero и шейдерный фон)
- Motion (`motion/react`)

## Контент и проекты

Все тексты, список навыков и карточки проектов собраны в файле `src/data/portfolio.ts`, скриншоты проектов лежат в `public/projects/`, фото профиля — `public/avatar.jpg`.

## Локальный запуск и сборка

```bash
npm install
npm run dev
npm run build
```

Деплой на GitHub Pages (`malakhov.site`) запускается автоматически через `.github/workflows/deploy.yml` при пуше в ветку `main`.
