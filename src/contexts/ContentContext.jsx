import React, { createContext, useContext, useState } from "react";

const ContentContext = createContext();

const initialContent = {
  hero: {
    title: "Frontend-разработчик",
    name: "Даниил Белогур",
    description:
      "Разрабатываю интерфейсы на React и TypeScript. С 2022 года работаю в «АльтраВите». Интегрирую сайты клиники с медицинской информационной системой и создаю инструменты для редакторов в MODX.",
    status: "рассматриваю предложения",
  },
  about: {
    title: "Обо мне",
    description:
      "Работаю с дизайнерами, маркетологами и врачами. Когда меняю форму записи, проверяю весь путь заявки: от выбора настроек в браузере до получения письма клиникой. В проектах отвечаю и за клиентский интерфейс, и за интеграции на PHP.",
    stats: [
      { number: "2022", label: "начало работы в клинике" },
      { number: "5", label: "сайтов в портфолио клиники" },
    ],
  },
  experience: [
    {
      id: 1,
      company: "Клиника «АльтраВита»",
      position: "Веб-разработчик",
      period: "Сентябрь 2022 — настоящее время",
      description:
        "Разрабатываю и поддерживаю основной сайт клиники и сайты отдельных направлений.",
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
        "WebDAV",
        "Яндекс.Метрика",
        "Google Ads",
      ],
      achievements: [
        "Встроил React-компоненты в страницы на MODX. Добавил в CMS расписание публикаций и баннеров, где редактор может перенести или отменить показ и посмотреть историю изменений.",
        "Разделил обязательные и добровольные согласия в формах записи. Настроил Яндекс.Метрику и Google Ads с учётом выбора посетителя и проверил, что заявки доходят до клиники при отключённой аналитике.",
        "Восстановил обновление каталогов на сайтах клиники. Подключил данные медицинской информационной системы и импорт изображений из Nextcloud по WebDAV, проверил результат на опубликованных страницах.",
        "Адаптировал слайдер главной страницы для телефонов и планшетов. Добавил в CMS отдельное поле для мобильного изображения, проверил читаемость текста и переходы по баннерам на разных экранах.",
        "Сверил цены на сайте с медицинской информационной системой, исправил устаревшие цены на услуги и отображение скидок.",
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
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "REST API",
      "PHP",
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
