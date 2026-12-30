// Все пути отсчитываются от docs/. После правок выполните node build.mjs.
// Для нового видео добавьте объект с video, poster и title в нужный массив.
// Если файл пока не готов, укажите published: false.
export default {
  site: {
    title: "RODIK KHOLIN",
    name: "Родион Холин",
    description: "Родион Холин — видеомонтажёр, моушн-дизайнер и контент-мейкер. Видеомонтаж для YouTube и соцсетей, Motion Design, реклама и контент-производство от идеи до готового видео.",
    url: "https://rodionproverka-blip.github.io/rodik-kholin/",
    image: "posters/social.jpg",
    telegram: "https://t.me/rodik_kholin",
    nav: [
      ["works", "Работы"],
      ["experience", "Опыт"],
      ["skills", "Навыки"],
      ["contact", "Контакты"]
    ]
  },
  hero: {
    video: "media/rodion-kholin-ru.mp4",
    poster: "posters/cover.webp",
    frame: "posters/rodion-kholin-ru.webp",
    title: "Видеовизитка",
    professions: ["Видеомонтажёр", "Motion Designer"],
    text: "Помогаю превращать идеи и исходники в видео, которые хочется досмотреть.",
    watch: "Смотреть со звуком",
    scroll: "К работам"
  },
  archive: {
    heading: "С YouTube всё началось",
    text: "Мой опыт начинался с YouTube. Уже тогда я работал с реальными проектами и аудиторией. Эти ролики отражают мой уровень на тот момент, но с тех пор мой подход к монтажу, визуальному повествованию и графике значительно изменился.",
    credit: "Help iPhone",
    label: "Архив 2020 года",
    films: [
      {
        title: "Замена слухового динамика на iPhone X",
        id: "FyMoXjbJg0U", start: 43, views: 44973,
        poster: "https://i.ytimg.com/vi/FyMoXjbJg0U/maxresdefault.jpg"
      },
      {
        title: "iPhone водонепроницаемый или нет?",
        id: "CdtB5euLnl8", start: 60, playFromStart: true, views: 73845,
        poster: "https://i.ytimg.com/vi/CdtB5euLnl8/maxresdefault.jpg"
      }
    ]
  },
  yume: {
    heading: "YumeGram",
    total: "1 000 000",
    unit: "просмотров",
    description: "Суммарные просмотры роликов YumeGram, над которыми я работал.",
    bio: [
      "С марта 2026 года я работаю SMM-специалистом в YumeGram. Придумываю идеи, пишу сценарии, готовлю материалы к съёмкам и монтирую ролики для соцсетей.",
      "Ещё в сценарии решаю, чем зацепить зрителя в первые секунды. На монтаже выбираю, где ускорить ритм, где выдержать паузу и какой детали продукта дать больше времени в кадре."
    ],
    films: [
      {
        title: "Великая Герта",
        kind: "Ролик с УТП",
        role: "Монтаж и графика",
        task: "Начать с мема Kuru-Kuru, а затем крупно показать хрупкие детали фигурки и объяснить, зачем ей надёжная упаковка.",
        video: "media/herta.mp4", poster: "posters/herta.webp"
      },
      {
        title: "Почему Хин — «батон»?",
        kind: "Обзор фигурки",
        role: "Монтаж и графика",
        task: "Сопоставить кадры из «Ходячего замка» с фигуркой и обыграть прозвище Хина.",
        video: "media/hin.mp4", poster: "posters/hin.webp"
      },
      {
        title: "Фигурки на Авито",
        kind: "Развлекательный ролик",
        role: "Сценарий и монтаж",
        task: "Дать зрителю время угадать название из объявления и выдержать паузу перед реакцией ведущего.",
        video: "media/avito.mp4", poster: "posters/avito.webp"
      },
      {
        title: "Гамабунта из «Наруто»",
        kind: "Товарный ролик",
        role: "Монтаж",
        task: "Показать фактуру статуи Simple Plan Studio крупным планом и в ритм музыки раскрыть подсветку основания.",
        video: "media/gamabunta.mp4", poster: "posters/gamabunta.webp"
      }
    ],
    feature: {
      title: "Истории коллекционеров",
      text: "Ведущий читает истории подписчиков о том, что случилось с их фигурками. В финале просим зрителей поделиться своей историей в комментариях.",
      video: "media/stories.mp4", poster: "posters/stories.webp",
      url: "https://www.instagram.com/p/DgaI7Kut8Gu/",
      link: "Публикация в Instagram",
      result: "+50", unit: "продаж на старте",
      stats: [["249 655","просмотров"],["12 536","лайков"],["177","комментариев"]]
    }
  },
  freelance: {
    heading: "За пределами соцсетей",
    text: "За время работы на фрилансе я пробовал разные форматы: от персональных видеопроектов до съёмок для брендов. Не все работы сохранились в портфолио, но этот опыт помог мне развить гибкость и научиться подходить к каждой задаче индивидуально.",
    intro: "Делал видеопоздравления, брал индивидуальные заказы и работал на съёмках для МегаФона.",
    films: [
      {
        title: "Москва на связи",
        kind: "МегаФон", video: "media/moscow.mp4", poster: "posters/moscow.webp",
        caption: "Новогодний клип на улицах Москвы"
      },
      {
        title: "6G на ощупь",
        kind: "МегаФон · МегаАкадемия", video: "media/academy-6g.mp4", poster: "posters/academy-6g.webp",
        caption: "Образовательный ролик с анимацией о связи шестого поколения"
      }
    ]
  },
  motion: {
    heading: "Motion Design",
    text: "Три авторских эксперимента с ритмом, типографикой и иллюстрацией.",
    films: [
      {
        title: "PATCH", caption: "3D-анимация синтезатора",
        video: "media/patch.mp4", poster: "posters/patch.webp"
      },
      {
        title: "PRESSURE", caption: "Кинетическая типографика",
        video: "media/pressure.mp4", poster: "posters/pressure.webp"
      },
      {
        title: "GARDEN", caption: "2D-анимация и иллюстрация",
        video: "media/garden.mp4", poster: "posters/garden.webp"
      }
    ]
  },
  skills: {
    heading: "Мои навыки",
    items: [
      ["Видеомонтаж", "Reels, Shorts, YouTube, рекламные и товарные видео"],
      ["Motion Design", "Кинетическая типографика, 2D-анимация, продуктовая графика"],
      ["Контент", "Идеи, сценарии, работа с референсами и подготовка к съёмкам"],
      ["Инструменты", "Premiere Pro, After Effects, CapCut, Remotion"]
    ]
  },
  contact: {
    heading: "Давайте сделаем что-то крутое",
    text: "Готов выполнить тестовое задание по вашему брифу, чтобы показать, на что я способен. Открыт к проектной работе и долгосрочному сотрудничеству.",
    cta: "Написать в Telegram",
    top: "Наверх"
  }
};
