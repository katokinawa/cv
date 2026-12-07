import React, { createContext, useContext, useState } from "react";

const ContentContext = createContext();

const initialContent = {
  hero: {
    title: "Frontend-разработчик",
    name: "Даниил Белогур",
    description:
      "С 2022 года разрабатываю сайты и сервисы клиники «АльтраВита». Мой основной стек — React и TypeScript. Перенёс основной сайт клиники на «1С-Битрикс», разработал лендинг записи к репродуктологу и личный кабинет для врачей-партнёров. Для интеграций с медицинской системой и внешними API использую PHP и Python.",
    status: "рассматриваю предложения",
  },
  about: {
    title: "Обо мне",
    description:
      "Работаю напрямую с дизайнерами, маркетингом и колл-центром. Проверяю запись с обеих сторон. Пациент должен отправить форму с телефона, а сотрудник — получить заявку, даже если у посетителя отключены счётчики аналитики.",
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
        "Встроил React-компоненты с серверным рендерингом в сайты на MODX. Вынес общую логику в хуки, разделил стили на модули и настроил загрузку изображений под размер экрана.",
        "Перенёс главную, каталог врачей и карточки специалистов на международные сайты клиники. Адаптировал формы для иностранных номеров и настроил передачу конверсий в Google Ads с учётом согласия посетителя.",
        "Дал редакторам возможность планировать и снимать акции через календарь MODX, добавлять чекапы через MIGX и импортировать отзывы о врачах. Для маркетинга автоматизировал сбор новых отзывов с медицинских площадок и карт в Telegram.",
        "Связал цены на сайте и в Яндекс Бизнесе с прайсом медицинской системы. В калькуляторе анализов настроил получение цен через xPDO, исключил архивные услуги и ускорил выгрузку списка в PDF.",
        "Настроил мониторинг сайтов с оповещениями в Telegram. После сбоя хостинга развернул резервные копии MySQL в тестовой среде и проверил целостность таблиц и представлений.",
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
  commercialProjects: [
    {
      id: "reprod",
      title: "Reprod — запись к репродуктологу",
      description: "Разработал на React лендинг для пациентов. Сделал прямые ссылки на карточки врачей, чтобы из рекламы можно было попасть к выбранному специалисту. Для формы записи использовал React Hook Form и маску телефона. Вместе с маркетингом подготовил варианты страницы с разным дизайном и составом блоков для A/B/C-теста.",
      technologies: ["React", "React Hook Form", "Яндекс.Метрика"],
      link: "https://reprod.altravita-ivf.ru/",
      linkLabel: "Открыть лендинг",
    },
    {
      id: "ivfeko",
      title: "ivfeko.ru — миграция сайта клиники на «1С-Битрикс»",
      status: "До публичного релиза",
      description: "Полностью перенёс сайт altravita-ivf.ru на «1С-Битрикс» и разработал интерфейс новой версии на ivfeko.ru. На главной собрал разделы услуг и акций, историю клиники, галерею и формы записи. Проверил на телефоне, как работает меню, если открыть его до полной загрузки страницы.",
      technologies: ["1С-Битрикс", "JavaScript", "Адаптивная вёрстка", "Swiper"],
    },
    {
      id: "partners",
      title: "Портал для врачей-партнёров",
      description: "Запустил регистрацию, личный кабинет со статистикой и панель для сотрудников клиники. Перевёл подтверждение регистрации с почты на SMS. Проверил весь маршрут заявки до появления в панели со статусом «Новая», а также ограничение повторных отправок кода.",
      technologies: ["Личный кабинет", "Интеграция SMS"],
      link: "https://partner.altravita.ru/",
      linkLabel: "Открыть портал",
    },
    {
      id: "donors",
      title: "Каталоги доноров",
      description: "Связал российские и международные каталоги с медицинской системой. Настроил синхронизацию анкет и импорт фотографий по WebDAV. Чтобы сотрудники могли разбирать пропуски в каталоге, добавил в отчёт загрузки ошибки привязки фотографий. Пациенты могут сравнить анкеты и сохранить выбранные в избранное.",
      technologies: ["WebDAV", "Интеграция с МИС"],
      link: "https://egg-donor-bank.ru/",
      linkLabel: "Открыть криобанк",
    },
    {
      id: "booking",
      title: "Запись к врачу через Telegram",
      description: "Разработал бота, в котором пациент выбирает специалиста по профилю, стоимости и расписанию из медицинской системы. Бот передаёт заявку в колл-центр по электронной почте. На сайте связал показ свободного времени и кнопки записи с доступностью врача в CMS.",
      technologies: ["Telegram", "Интеграция с МИС"],
    },
    {
      id: "ads",
      title: "Ассистент для контекстной рекламы",
      description: "Написал на Python клиент для API Яндекс Директа и Метрики. Связал рекламную статистику с данными Calltouch и медицинской системы, чтобы маркетинг мог проследить путь от звонка до приёма. Ассистент присылает отчёты в Telegram и может менять кампании в заданных пределах. Каждое действие записывается в журнал.",
      technologies: ["Python", "REST API", "Calltouch"],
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
