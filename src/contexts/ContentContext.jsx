import React, { createContext, useContext, useState } from "react";

const ContentContext = createContext();

const initialContent = {
  hero: {
    title: "Frontend-разработчик",
    name: "Даниил Белогур",
    description:
      "Frontend-разработчик с коммерческим опытом с 2022 года. В «АльтраВите» разрабатываю на React и TypeScript интерфейсы записи и медицинских каталогов. На PHP и Python связываю сайты, медицинскую систему и рекламные сервисы.",
    status: "рассматриваю предложения",
  },
  about: {
    title: "Обо мне",
    description:
      "Работаю с дизайнерами, маркетологами, SEO-специалистами и врачами. Когда запускаем запись к специалисту, согласую, на какую страницу попадёт пациент, кто получит заявку и как маркетинг увидит конверсию. После релиза проверяю весь этот путь на работающем сайте.",
    stats: [
      { number: "React", label: "интерфейсы и серверный рендеринг" },
      { number: "API", label: "интеграции на PHP и Python" },
    ],
  },
  experience: [
    {
      id: 1,
      company: "Клиника «АльтраВита»",
      position: "Веб-разработчик",
      period: "Сентябрь 2022 — настоящее время",
      description:
        "Отвечаю за разработку интерфейсов основного сайта и сайтов отдельных направлений. Веду задачи от макета до релиза, подключаю внешние источники данных и разбираю сбои в продакшене.",
      technologies: [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "PHP",
        "MODX",
        "1С-Битрикс",
        "MySQL",
        "Python",
        "WebDAV",
        "Яндекс.Метрика",
        "Google Ads",
      ],
      achievements: [
        "Переработал интерфейс записи к врачу. Добавил прямые ссылки на специалиста с лендинга и сортировку врачей по доступности. Статус в CMS теперь управляет и показом свободных слотов, и кнопками записи. Администратору достаточно изменить его в одном месте.",
        "Разработал автоматическую синхронизацию донорских каталогов с медицинской системой для российских и международных сайтов. Подключил импорт фотографий по WebDAV, исправил обработку форматов изображений и добавил ошибки привязки в отчёт загрузки. На сайте пациенты могут сравнивать анкеты и сохранять их в избранное.",
        "Разработал на Python клиента API Яндекс Директа и Метрики для ИИ-ассистента по рекламе. Ассистент готовит отчёты в Telegram и вносит изменения в кампании в заданных пределах. Добавил журнал действий и связал рекламную статистику с данными Calltouch и медицинской системы, чтобы можно было проследить путь от звонка до приёма.",
        "Встроил React-компоненты в сайты на MODX. Использовал серверный рендеринг (SSR) и общие хуки, оптимизировал изображения и отложенную загрузку ресурсов. Добавил прогрев кеша после сброса и отслеживал производительность по Core Web Vitals.",
        "Сделал в MODX календарь публикаций и баннеров с переносом, отменой и историей изменений. Редакторы сами управляют сроками акций и формами записи. Для страниц чекапов и инфузионной терапии настроил автоматический подбор услуг из каталога.",
        "Унифицировал события аналитики на русской и международной версиях сайта. Исправил приём иностранных номеров в формах, настроил цели Метрики и конверсии Google Ads с учётом согласия посетителя. Проверил, что заявка приходит в клинику и при отключённых счётчиках.",
        "После сбоя хостинга проверил резервные копии сайтов и баз данных. Сверил контрольные суммы архивов, развернул дампы MySQL в тестовой среде и проверил целостность таблиц и представлений.",
      ],
      projects: [
        {
          name: "reprod.altravita-ivf.ru",
          url: "https://reprod.altravita-ivf.ru/",
        },
        { name: "altravita-ivf.ru", url: "https://altravita-ivf.ru/" },
        { name: "egg-donor-bank.ru", url: "https://egg-donor-bank.ru/" },
        { name: "altragen.ru", url: "https://altragen.ru/" },
        { name: "eko-blog.ru", url: "https://www.eko-blog.ru/" },
      ],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Stellar Burgers",
      description:
        "Конструктор заказа на React и TypeScript. Пользователь перетаскивает ингредиенты, оформляет заказ и следит за его статусом через WebSocket. Редьюсеры покрыты тестами Jest, перетаскивание и модальные окна — тестами Cypress.",
      technologies: ["React", "TypeScript", "Redux", "React DnD", "WebSocket", "Jest", "Cypress"],
      link: "https://github.com/katokinawa/burger-restaurant",
    },
    {
      id: 2,
      title: "MATE Clothing Store",
      description:
        "Адаптивная витрина бренда одежды. Синхронизировал слайдеры фотографий и описаний на Swiper, добавил мобильные баннеры и меню.",
      technologies: ["React", "JavaScript", "Swiper", "Vite"],
      link: "https://github.com/katokinawa/React-and-Vite-MATE-Clothing-Store",
    },
    {
      id: 3,
      title: "Movie Finder",
      description:
        "Приложение для поиска фильмов по названию и длительности. Фильмы приходят из внешнего API, пользователь может сохранить выбранные в личную подборку.",
      technologies: [
        "React",
        "React Router",
        "Node.js",
        "Express.js",
        "REST API",
      ],
      features: [
        "Интеграция с внешним API для получения данных о фильмах",
        "Поиск по названию и фильтрация по длительности",
        "Сохранение избранных фильмов",
      ],
      link: "https://github.com/katokinawa/movies-explorer-frontend",
    },
    {
      id: 4,
      title: "Mesto",
      description:
        "Социальная платформа для обмена фотографиями с полноценной системой авторизации. Реализован RESTful API, работа с базами данных MongoDB и современный React-интерфейс.",
      technologies: [
        "React",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "REST API",
      ],
      features: [
        "Авторизация и регистрация пользователей (JWT)",
        "CRUD операции с карточками",
        "Управление профилем пользователя",
        "RESTful API на Express.js",
        "База данных MongoDB с Mongoose",
      ],
      link: "https://github.com/katokinawa/react-mesto-api-full",
    },
  ],
  skills: {
    frontend: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Redux",
      "React Router",
      "Next.js",
      "Vite",
    ],
    backend: [
      "PHP",
      "Python",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "REST API",
    ],
    tools: [
      "Git",
      "Jest",
      "Cypress",
      "GitHub",
      "Webpack",
      "npm",
      "yarn",
      "Postman",
      "Nginx",
      "Bash",
      "MODX",
      "1С-Битрикс",
    ],
  },
  education: [
    {
      id: 1,
      institution: "Яндекс Практикум",
      degree: "React-разработчик",
      year: "2025",
      description: "Углубленное изучение React-экосистемы, Redux, TypeScript",
      link: "https://practicum.yandex.ru/react/",
    },
    {
      id: 2,
      institution: "Яндекс Практикум",
      degree: "Веб-разработчик",
      year: "2023",
      description: "HTML, CSS, JavaScript, React, Node.js, Express, MongoDB",
      link: "https://practicum.yandex.ru/web/",
    },
    {
      id: 3,
      institution: 'МФПУ "Синергия"',
      degree: "Банковское дело",
      year: "2021",
      description: "СПО",
      link: "https://synergy.ru/abiturientam/programmyi_obucheniya/banking_baccalaureate",
    },
  ],
  contact: {
    email: "katokinawa@icloud.com",
    telegram: "@harikomi",
    github: "github.com/katokinawa",
  },
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};

export const ContentProvider = ({ children }) => {
  const [content] = useState(initialContent);

  const value = {
    content,
  };

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
};
