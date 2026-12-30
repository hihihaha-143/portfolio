import haniboShot from './assets/hanibo.webp';
import svoShot from './assets/svo.webp';
import gameShot from './assets/game.webp';
import helperShot from './assets/helper.webp';

export type Lang = 'ru' | 'en';
export type L = { ru: string; en: string };

export const tr = (value: L, lang: Lang): string => value[lang];

export type ContactIcon = 'github' | 'telegram' | 'mail' | 'hh' | 'vk' | 'max';

export type Contact = {
  id: string;
  label: string;
  value: string;
  href: string | null;
  icon: ContactIcon;
};

export type Project = {
  id: string;
  kind: 'case' | 'slot';
  title: L;
  kicker: L;
  tagline: L;
  desc: L;
  year: string;
  role: L;
  stack: string[];
  image?: string;
  imageAlt?: L;
  imagePos?: 'top' | 'center';
  result?: L;
  bullets: L[];
  links: { label: L; href: string; note?: L }[];
};

export const profile = {
  name: { ru: 'Ксения Осинцева', en: 'Ksenia Osintseva' } as L,
  nick: 'susa',
  role: { ru: 'fullstack-разработчик · React + Laravel', en: 'fullstack developer · React + Laravel' } as L,
  status: { ru: 'открыта к работе и фрилансу', en: 'open to work & freelance' } as L,
  lookingFor: {
    ru: 'junior fullstack · React + Laravel · удалённо или гибрид',
    en: 'junior fullstack · React + Laravel · remote or hybrid',
  } as L,
  location: { ru: 'Екатеринбург, UTC+5', en: 'Yekaterinburg, UTC+5' } as L,
  bio: [
    {
      ru: 'Fullstack-разработчик: React и TypeScript на клиенте, Laravel и MySQL на сервере. Собираю интерфейсы, которые не нужно объяснять, и довожу проекты до продакшена — с деплоем, очередями, бэкапами и документацией.',
      en: 'Fullstack developer: React and TypeScript on the client, Laravel and MySQL on the server. I build interfaces that need no explanation and take projects all the way to production — deploy, queues, backups, docs.',
    },
    {
      ru: 'Сделала сайт и мобильное приложение «СВОи дети» для Центра социальной помощи семье и детям в Богдановиче: продукт работает, о нём писало Министерство социальной политики Свердловской области, а практика попала на XVII Всероссийский форум «Вместе — ради детей!».',
      en: 'I built the “SVOi deti” website and mobile app for a family support centre in Bogdanovich: the product is live, it was covered by the regional ministry of social policy, and the practice was presented at the all-Russian forum “Together for Children”.',
    },
    {
      ru: 'Ищу первую команду: мне не хватает не задач, а работы рядом с опытными разработчиками — код-ревью, спринтов и чужих решений. Параллельно беру фриланс.',
      en: 'I am looking for my first team: what I lack is not tasks but working next to experienced developers — code review, sprints, other people’s solutions. I also take freelance work.',
    },
  ] as L[],
  now: {
    ru: 'восстанавливаюсь в УрГЭУ в марте 2027, беру фриланс и ищу первую команду',
    en: 'returning to university in March 2027, taking freelance work and looking for my first team',
  } as L,
};

export const education = [
  {
    school: 'УрГЭУ',
    program: { ru: 'программист', en: 'software engineering' } as L,
    status: { ru: 'высшее · заочно · выпуск 2027', en: 'BSc · part-time · class of 2027' } as L,
  },
  {
    school: 'УПЭТ',
    program: { ru: 'программист', en: 'software engineering' } as L,
    status: { ru: 'среднее специальное · диплом', en: 'college diploma' } as L,
  },
];

export const experience = [
  {
    place: { ru: '«СВОи дети»', en: '“SVOi deti”' } as L,
    role: { ru: 'сайт и приложение · для ГАУ Свердловской области', en: 'website & app · for a public institution' } as L,
    period: '2026',
    note: { ru: 'от ТЗ до продакшена; публикация Минсоцполитики', en: 'spec → production; covered by the regional ministry' } as L,
  },
  {
    place: { ru: 'hanibo', en: 'hanibo' } as L,
    role: { ru: 'fullstack-разработчик · дипломный проект', en: 'fullstack developer · diploma project' } as L,
    period: '2026–2027',
    note: { ru: 'фронтенд и бэкенд: курс, тесты, API, библиотека', en: 'frontend + backend: course, quizzes, API, library' } as L,
  },
];

export const contacts: Contact[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@susa1206',
    href: 'https://t.me/susa1206',
    icon: 'telegram',
  },
  {
    id: 'mail',
    label: 'Email',
    value: 'kksus1206@gmail.com',
    href: 'mailto:kksus1206@gmail.com',
    icon: 'mail',
  },
  {
    id: 'hh',
    label: 'hh.ru',
    value: 'резюме',
    href: 'https://ekaterinburg.hh.ru/resume/a99416b0ff1073cf810039ed1f665536505657',
    icon: 'hh',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@hihihaha-143',
    href: 'https://github.com/hihihaha-143',
    icon: 'github',
  },
];

export const stackGroups = [
  {
    title: { ru: 'фронтенд', en: 'frontend' } as L,
    items: ['React 18/19', 'TypeScript', 'Vite', 'SCSS', 'React Router', 'Framer Motion', 'Recharts', 'Axios'],
  },
  {
    title: { ru: 'бэкенд', en: 'backend' } as L,
    items: ['Laravel 13', 'PHP 8.3', 'MySQL 8.4', 'REST API', 'Sanctum', 'Reverb / WebSocket'],
  },
  {
    title: { ru: 'инструменты', en: 'tools' } as L,
    items: ['Git', 'GitHub', 'ESLint', 'Figma', 'Vite PWA', 'Capacitor', 'nginx', 'Linux / WSL'],
  },
  {
    title: { ru: 'подход', en: 'approach' } as L,
    items: ['design systems', 'responsive 320px+', 'a11y', 'dark mode', 'clean code'],
  },
];

export const projects: Project[] = [
  {
    id: 'svo',
    kind: 'case',
    title: { ru: 'СВОи дети', en: 'SVOi deti' },
    kicker: { ru: 'в продакшене · для ГАУ', en: 'live · public sector' },
    tagline: { ru: 'сайт и мобильное приложение для семей и психологов', en: 'website and mobile app for families and psychologists' },
    desc: {
      ru: 'Дневник настроения, чат с психологом, тесты и библиотека материалов, отчёты с графиками. Работает в Богдановиче; вход по приглашению.',
      en: 'Mood diary, chat with a psychologist, tests and a materials library, chart-based reports. Live in Bogdanovich; invite-only login.',
    },
    year: '2026',
    result: {
      ru: 'в продакшене, оплачен заказчиком, публикация Минсоцполитики',
      en: 'in production, paid by the client, featured by the regional ministry',
    },
    role: { ru: 'полный цикл: от ТЗ до продакшена', en: 'full cycle: from spec to production' },
    stack: ['React 19', 'TypeScript', 'Laravel 13', 'MySQL 8.4', 'Sanctum', 'Reverb', 'Capacitor', 'Recharts'],
    image: svoShot,
    imagePos: 'center',
    imageAlt: {
      ru: 'Страница входа в сервис «СВОи дети»',
      en: 'Sign-in page of the “SVOi deti” service',
    },
    bullets: [
      {
        ru: 'Прошла путь от ТЗ и прототипа до продакшена и презентации заказчику — ГАУ «Центр социальной помощи семье и детям города Богдановича».',
        en: 'Owned the whole path from spec and prototype to production and the client demo for a regional family support centre.',
      },
      {
        ru: 'Три роли в одном продукте: кабинеты ребёнка, родителя и психолога.',
        en: 'Three roles in one product: child, parent and psychologist dashboards.',
      },
      {
        ru: 'Дневник настроения, тесты, раскраски, библиотека материалов и отчёты с графиками.',
        en: 'Mood diary, tests, coloring pages, materials library and chart-based reports.',
      },
      {
        ru: 'Чат с психологом в реальном времени на Laravel Reverb + Echo; роли и доступ — Sanctum.',
        en: 'Real-time chat with a psychologist on Laravel Reverb + Echo; roles and access via Sanctum.',
      },
      {
        ru: 'Мобильная сборка через Capacitor и PWA, адаптив от 320px.',
        en: 'Mobile build with Capacitor and PWA, responsive down to 320px.',
      },
      {
        ru: 'Подняла и настроила прод сама: сервер, nginx + php-fpm, MySQL, очереди, SSL, бэкапы, документация.',
        en: 'Set up production myself: the server, nginx + php-fpm, MySQL, queues, SSL, backups, docs.',
      },
      {
        ru: 'О проекте писало Министерство социальной политики Свердловской области, а практика представлена на XVII Всероссийском форуме «Вместе — ради детей!».',
        en: 'Covered by the regional ministry of social policy; the practice was presented at the all-Russian forum “Together for Children”.',
      },
    ],
    links: [
      {
        label: { ru: 'открыть сайт', en: 'open the site' },
        href: 'https://www.svo-i-deti.ru/login',
      },
      {
        label: { ru: 'благодарственное письмо', en: 'thank-you letter' },
        href: './blagodarstvennoe-pismo.pdf',
      },
      {
        label: { ru: 'публикация о проекте', en: 'press coverage' },
        href: 'https://zabota086.msp.midural.ru/news/itogovaya-prezentaciya-razrabotannogo-prilojeniya-k-smartfonam-svoi-deti-186549/',
      },
    ],
  },
  {
    id: 'hanibo',
    kind: 'case',
    title: { ru: 'hanibo', en: 'hanibo' },
    kicker: { ru: 'дипломный · УрГЭУ', en: 'diploma · UrGEU' },
    tagline: { ru: 'платформа для изучения корейского', en: 'Korean learning platform' },
    desc: {
      ru: 'Курс, словарь и грамматика, 10 форматов тестов, озвучка, библиотека PDF и REST API на Laravel.',
      en: 'Course, vocabulary and grammar, 10 quiz formats, speech playback, a PDF library and a Laravel REST API.',
    },
    year: '2026–2027',
    result: {
      ru: 'дипломная работа, защита в 2027; код открыт на GitHub',
      en: 'diploma project, defence in 2027; code open on GitHub',
    },
    role: { ru: 'дизайн, фронтенд и бэкенд — соло', en: 'design, frontend and backend — solo' },
    stack: ['React 19', 'TypeScript', 'Laravel 13', 'MySQL 8.4', 'Sanctum', 'Vite'],
    image: haniboShot,
    imageAlt: {
      ru: 'Главная страница hanibo с тёмной темой и баннером с ягодами',
      en: 'hanibo home page with a dark theme and a berry banner',
    },
    bullets: [
      {
        ru: 'Собрала проект целиком, соло: дизайн, фронтенд на React 19 + TypeScript и бэкенд на Laravel 13.',
        en: 'Built the whole project solo: design, React 19 + TypeScript frontend and a Laravel 13 backend.',
      },
      {
        ru: 'REST API и авторизация на Sanctum: регистрация, вход, refresh-токены, сброс пароля, роли и админ-модерация.',
        en: 'REST API and Sanctum auth: sign-up, login, refresh tokens, password reset, roles and admin moderation.',
      },
      {
        ru: 'MySQL: 20+ таблиц — курс, уроки, словарь, грамматика, фразы, библиотека, прогресс, достижения.',
        en: 'MySQL: 20+ tables — course, lessons, vocabulary, grammar, phrases, library, progress, achievements.',
      },
      {
        ru: '10 форматов тестов и мини-игр: выбор, верно/неверно, соответствия, порядок слов, аудио, слоги, пропуски, орфография.',
        en: '10 quiz and mini-game formats: multiple choice, true/false, matching, word order, audio, syllables, gaps, spelling.',
      },
      {
        ru: 'Озвучка корейских слов через Web Speech API; дизайн-система на SCSS-токенах, светлая и тёмная темы.',
        en: 'Korean pronunciation via Web Speech API; SCSS-token design system, light and dark themes.',
      },
      {
        ru: 'Доступность: focus-visible, aria-атрибуты, prefers-reduced-motion, PDF-вьюер с клавиатуры.',
        en: 'Accessibility: focus-visible, aria attributes, prefers-reduced-motion, keyboard-driven PDF viewer.',
      },
    ],
    links: [
      {
        label: { ru: 'код на GitHub', en: 'code on GitHub' },
        href: 'https://github.com/hihihaha-143/hanibo',
      },
    ],
  },
  {
    id: 'game-more-more',
    kind: 'case',
    title: { ru: 'Game More More', en: 'Game More More' },
    kicker: { ru: 'пет-проект · пять игр', en: 'side project · five games' },
    tagline: { ru: 'браузерные мини-игры с прогрессом и достижениями', en: 'browser mini-games with progress and achievements' },
    desc: {
      ru: 'Пять игр: «Найди пару», «Змейка», «Блокбаст» и два кликера. Каталог, достижения, прогресс, звук.',
      en: 'Five games: memory, snake, block blast and two clickers. A catalogue, achievements, progress and sound.',
    },
    year: '2026',
    result: { ru: 'пет-проект, код открыт на GitHub', en: 'side project, code open on GitHub' },
    role: { ru: 'фронтенд и бэкенд — соло', en: 'frontend and backend — solo' },
    stack: ['React 19', 'Vite', 'Zustand', 'Dexie', 'Framer Motion', 'SCSS', 'Laravel'],
    image: gameShot,
    imageAlt: {
      ru: 'Каталог из пяти игр: «Найди пару», «Кликер-Тролль», «Блокбаст», «Кликер звёздочек», «Змейка»',
      en: 'A catalogue of five games: memory, troll clicker, block blast, star clicker, snake',
    },
    bullets: [
      {
        ru: 'Пять игр в одном каркасе: каталог, страницы игр, достижения. Новая игра подключается через реестр — роутер и меню править не нужно.',
        en: 'Five games on one shell: catalogue, game pages, achievements. A new game plugs in through a registry — no router or menu edits.',
      },
      {
        ru: 'Прогресс и достижения хранятся локально в IndexedDB (Dexie): работают без регистрации и без сети.',
        en: 'Progress and achievements are stored locally in IndexedDB via Dexie: no sign-up, no network needed.',
      },
      {
        ru: 'Состояние на Zustand, анимации на Framer Motion, звуки и SCSS-стили; интерфейс адаптируется под телефон.',
        en: 'State on Zustand, animation on Framer Motion, sounds and SCSS; the UI adapts to phones.',
      },
      {
        ru: 'Бэкенд на Laravel подключён каркасом: служебный эндпоинт и задел под общий рейтинг и синхронизацию прогресса.',
        en: 'A Laravel backend is wired as a scaffold: a health endpoint and groundwork for a shared leaderboard and progress sync.',
      },
    ],
    links: [
      {
        label: { ru: 'код на GitHub', en: 'code on GitHub' },
        href: 'https://github.com/hihihaha-143/game-more-more',
      },
    ],
  },
  {
    id: 'helper-susa',
    kind: 'case',
    title: { ru: 'susa~', en: 'susa~' },
    kicker: { ru: 'пет-проект · 15 инструментов', en: 'side project · 15 tools' },
    tagline: { ru: 'мастерская инструментов для фронтенда', en: 'a workshop of frontend tools' },
    desc: {
      ru: 'Генераторы теней, градиентов, палитр, типографики, сеток и анимаций, проверка контраста по WCAG 2.2, иконки Lucide, фейковые данные.',
      en: 'Generators for shadows, gradients, palettes, type scales, grids and easing, WCAG 2.2 contrast checks, Lucide icons, fake data.',
    },
    year: '2026',
    result: {
      ru: 'живой сайт на GitHub Pages, Lighthouse 99–100 / 100 / 100 / 100',
      en: 'live on GitHub Pages, Lighthouse 99–100 / 100 / 100 / 100',
    },
    role: { ru: 'дизайн, фронтенд и i18n — соло', en: 'design, frontend and i18n — solo' },
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'Radix', 'Framer Motion', 'i18next'],
    image: helperShot,
    imageAlt: {
      ru: 'Тёмная главная страница susa~ с заголовком «Точные инструменты для аккуратного фронтенда»',
      en: 'Dark susa~ landing page with the headline “Precise tools for careful frontend work”',
    },
    bullets: [
      {
        ru: 'Пятнадцать инструментов на одном каркасе: категории и роутинг строятся из одного конфига, новый инструмент добавляется одной записью.',
        en: 'Fifteen tools on one shell: categories and routing come from a single config, a new tool is one entry.',
      },
      {
        ru: 'Состояние каждого инструмента кодируется в query-параметрах — ссылкой можно поделиться без аккаунта и бэкенда.',
        en: 'Each tool keeps its state in query params, so a result can be shared as a link — no account, no backend.',
      },
      {
        ru: 'Доступность: combobox-поиск с клавиатуры, доступные слайдеры, focus-visible, prefers-reduced-motion; axe-core — ноль нарушений WCAG 2.2 AA.',
        en: 'Accessibility: keyboard combobox search, accessible sliders, focus-visible, prefers-reduced-motion; axe-core reports zero WCAG 2.2 AA violations.',
      },
      {
        ru: 'Lighthouse в проде: производительность 99–100, доступность, best practices и SEO — по 100. RU/EN на i18next, тёмная и светлая темы.',
        en: 'Production Lighthouse: 99–100 performance, 100 for accessibility, best practices and SEO. RU/EN via i18next, dark and light themes.',
      },
      {
        ru: 'Деплой на GitHub Pages через Actions: basename для роутера и 404.html, чтобы прямые ссылки на инструменты не ломались.',
        en: 'Deployed to GitHub Pages via Actions: router basename and a 404.html so direct tool links keep working.',
      },
    ],
    links: [
      {
        label: { ru: 'открыть сайт', en: 'open the site' },
        href: 'https://hihihaha-143.github.io/helper-susa/',
      },
      {
        label: { ru: 'код на GitHub', en: 'code on GitHub' },
        href: 'https://github.com/hihihaha-143/helper-susa',
      },
    ],
  },
];

export const ui = {
  about: { ru: 'обо мне', en: 'about me' } as L,
  greeting: { ru: 'привет, я', en: 'hi, i’m' } as L,
  projects: { ru: 'проекты', en: 'projects' } as L,
  stack: { ru: 'стек', en: 'stack' } as L,
  contact: { ru: 'контакты', en: 'contact' } as L,
  cv: { ru: 'резюме', en: 'cv' } as L,
  hint: {
    ru: 'двойной клик по иконке — откроется окно. можно перетаскивать за заголовок.',
    en: 'double-click an icon to open a window. drag it by the title bar.',
  } as L,
  start: 'susa',
  menu: ['FILE', 'OPTIONS', 'WINDOW', 'HELP'],
  close: { ru: 'Закрыть окно', en: 'Close window' } as L,
  minimize: { ru: 'Свернуть окно', en: 'Minimize window' } as L,
  maximize: { ru: 'Развернуть окно', en: 'Maximize window' } as L,
  open: { ru: 'Открыть', en: 'Open' } as L,
  openCase: { ru: 'смотреть кейс', en: 'view case' } as L,
  soon: { ru: 'по запросу', en: 'on request' } as L,
  back: { ru: 'закрыть', en: 'close' } as L,
  project: { ru: 'проект', en: 'project' } as L,
  role: { ru: 'роль', en: 'role' } as L,
  year: { ru: 'год', en: 'year' } as L,
  stackLabel: { ru: 'стек', en: 'stack' } as L,
  whatIDid: { ru: 'что сделано', en: 'what I did' } as L,
  links: { ru: 'ссылки', en: 'links' } as L,
  projectsCount: { ru: '4 проекта · 2026', en: '4 projects · 2026' } as L,
  name: { ru: 'имя', en: 'name' } as L,
  nick: { ru: 'ник', en: 'nick' } as L,
  location: { ru: 'город', en: 'based in' } as L,
  status: { ru: 'статус', en: 'status' } as L,
  education: { ru: 'образование', en: 'education' } as L,
  experience: { ru: 'опыт', en: 'experience' } as L,
  lookingFor: { ru: 'ищу', en: 'looking for' } as L,
  now: { ru: 'сейчас', en: 'now' } as L,
  viewProjects: { ru: 'смотреть проекты', en: 'view projects' } as L,
  downloadCv: { ru: 'скачать CV', en: 'download CV' } as L,
  builtWith: { ru: 'сайт: React 18 · TypeScript · Vite', en: 'site: React 18 · TypeScript · Vite' } as L,
  cvTitle: { ru: 'резюме', en: 'cv' } as L,
  cvText: {
    ru: 'Одна страница: опыт, стек, проекты и образование.',
    en: 'One page: experience, stack, projects and education.',
  } as L,
  cvRequest: { ru: 'скачать PDF', en: 'download PDF' } as L,
  cvHint: { ru: 'PDF · 1 страница · A4', en: 'PDF · 1 page · A4' } as L,
  contactNote: {
    ru: 'Пишите в Telegram или на почту — отвечаю в течение дня. Резюме есть на hh.ru и в PDF.',
    en: 'Message me on Telegram or by email — I reply within a day. The CV is on hh.ru and as a PDF.',
  } as L,
  writeGithub: { ru: 'написать на GitHub', en: 'message on GitHub' } as L,
  writeTg: { ru: 'написать в Telegram', en: 'message on Telegram' } as L,
  slotCta: { ru: 'предложить проект', en: 'suggest a project' } as L,
  footer: { ru: 'сделано руками, без шаблонов', en: 'handmade, no templates' } as L,
  update: { ru: 'обновлено: декабрь 2026', en: 'updated: december 2026' } as L,
  photo: { ru: 'susa · маскот', en: 'susa · mascot' } as L,
  desktop: { ru: 'рабочий стол', en: 'desktop' } as L,
  boot: { ru: 'загрузка рабочего стола', en: 'loading desktop' } as L,
};
