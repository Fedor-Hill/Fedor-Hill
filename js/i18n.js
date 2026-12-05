(function (global) {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en", "es"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "fedor_hill_lang";

  const UI_TRANSLATIONS = {
    en: {
      meta: {
        siteTitle: "Fedor Hill — Personal Portfolio",
        siteDescription:
          "Personal portfolio of Fedor Hill: Computer Systems and Software (KBTU, 3rd year), System Administration, DevOps, GNU/Linux, certificates, projects, and future plans.",
        sectionTitleSuffix: "Fedor Hill"
      },
      ui: {
        skipToContent: "Skip to main content",
        avatarLabel: "Open About Me section",
        goBackHome: "Go back",
        langSwitcherLabel: "Language switcher",
        previousSection: "Previous",
        nextSection: "Next",
        copyEmail: "Copy Email",
        copiedEmail: "Email copied to clipboard: fedor.hill69@gmail.com",
        copyFailed: "Please copy manually: fedor.hill69@gmail.com",
        directEmailBtn: "Open Email App",
        externalLink: "Opens in new tab",
        languageChanged: "Language switched to English",
        startRegionLabel: "Portfolio Start Screen",
        tilesRegionLabel: "Portfolio sections"
      },
      cols: {
        col1: "PROFILE & FOCUS",
        col2: "EDUCATION & EVIDENCE",
        col3: "HOBBIES & CONTACT"
      },
      tiles: {
        about: {
          kicker: "STUDENT PROFILE",
          badge: "3RD COURSE",
          title: "3rd-Year CS&S Student",
          summary: "Computer Systems and Software • KBTU",
          cta: "About Me →",
          meta: "LINUX"
        },
        nextGoal: {
          kicker: "NEXT GOAL",
          title: "Internship Ready",
          summary: "Seeking System Administration, DevOps, or Linux engineering internships."
        },
        education: {
          kicker: "KBTU • BACHELOR",
          badge: "3RD YEAR",
          title: "CS & S",
          summary: "Computer Systems & Software • High School",
          cta: "Education →"
        },
        subjects: {
          kicker: "SUBJECTS",
          title: "Completed Subjects",
          summary: "Web Dev, Physics 1, Calculus"
        },
        plans: {
          kicker: "FUTURE PLANS",
          summary: "Specialty job & electronics repair"
        },
        projects: {
          kicker: "FEATURED PROJECT",
          title: "Wayland DE (GTK4)",
          summary: "Personal Wayland desktop components built with GTK4 on GNU/Linux."
        },
        achievements: {
          kicker: "CERTIFICATES",
          title: "Samsung IC & Huawei",
          summary: "Coding & Programming, OpenEuler, Cloud Tech & Red Hat SysAdmin."
        },
        interests: {
          kicker: "INTERESTS",
          badge: "LINUX",
          summary: "SysAdmin • DevOps • GNU/Linux"
        },
        langs: {
          kicker: "4 LANGUAGES"
        },
        craft: {
          kicker: "CREATIVE CRAFT",
          title: "Anime Papercrafts",
          summary: "Precision paper modeling of anime figures as a hands-on hobby."
        },
        contact: {
          kicker: "SAFE CONTACT",
          badge: "HR & EDU",
          cta: "Message & Privacy →"
        },
        activities: {
          kicker: "EXTRACURRICULAR",
          summary: "Wayland DE, manga & papercraft"
        },
        repo: {
          label: "Source"
        },
        career: {
          kicker: "CAREER PLAN",
          summary: "Work in CS & Software specialty and learn electronics repair"
        }
      },
      form: {
        title: "Compose Safe Email Inquiry",
        subtitle:
          "Prepares a message in your default email app addressed to fedor.hill69@gmail.com. Nothing is stored or transmitted by this static site.",
        nameLabel: "Your Name",
        namePlaceholder: "e.g., Alex / HR / Instructor",
        subjectLabel: "Subject",
        subjectPlaceholder: "e.g., Internship opportunity or project question",
        messageLabel: "Message",
        messagePlaceholder: "Write your inquiry here...",
        submitLabel: "Open in Email App",
        errNameRequired: "Please enter your name.",
        errSubjectRequired: "Please enter a subject.",
        errMessageRequired: "Please write a short message (at least 10 characters).",
        errFixFields: "Please check the highlighted fields before continuing.",
        openedMailClient: "Your email client should open with the drafted message for fedor.hill69@gmail.com."
      }
    },

    ru: {
      meta: {
        siteTitle: "Fedor Hill — Персональное портфолио",
        siteDescription:
          "Персональный сайт Fedor Hill: ВТиПО (КБТУ, 3 курс), системное администрирование, DevOps, GNU/Linux, сертификаты, проекты и планы на будущее.",
        sectionTitleSuffix: "Fedor Hill"
      },
      ui: {
        skipToContent: "Перейти к основному содержанию",
        avatarLabel: "Открыть раздел «Обо мне»",
        goBackHome: "Назад",
        langSwitcherLabel: "Выбор языка",
        previousSection: "Назад",
        nextSection: "Далее",
        copyEmail: "Скопировать email",
        copiedEmail: "Email скопирован: fedor.hill69@gmail.com",
        copyFailed: "Скопируйте адрес вручную: fedor.hill69@gmail.com",
        directEmailBtn: "Написать на почту",
        externalLink: "Откроется в новой вкладке",
        languageChanged: "Язык переключён на русский",
        startRegionLabel: "Стартовый экран портфолио",
        tilesRegionLabel: "Разделы портфолио"
      },
      cols: {
        col1: "ПРОФИЛЬ И ФОКУС",
        col2: "ОБУЧЕНИЕ И ПРОЕКТЫ",
        col3: "ХОББИ И КОНТАКТЫ"
      },
      tiles: {
        about: {
          kicker: "ПРОФИЛЬ СТУДЕНТА",
          badge: "3 КУРС",
          title: "Студент 3 курса ВТиПО",
          summary: "Вычислительная техника и ПО • КБТУ",
          cta: "Обо мне →",
          meta: "LINUX"
        },
        nextGoal: {
          kicker: "БЛИЖАЙШАЯ ЦЕЛЬ",
          title: "Готов к стажировке",
          summary: "Ищу стажировку в системном администрировании, DevOps или Linux."
        },
        education: {
          kicker: "КБТУ • БАКАЛАВР",
          badge: "3 КУРС",
          title: "ВТиПО",
          summary: "Вычислительная техника и ПО • Школа",
          cta: "Образование →"
        },
        subjects: {
          kicker: "ПРЕДМЕТЫ",
          title: "Пройденные курсы",
          summary: "Web Dev, Физика 1, Матанализ"
        },
        plans: {
          kicker: "ПЛАНЫ",
          summary: "Работа по специальности и ремонт"
        },
        projects: {
          kicker: "ГЛАВНЫЙ ПРОЕКТ",
          title: "Wayland DE (GTK4)",
          summary: "Собственное окружение рабочего стола Wayland на GTK4 в GNU/Linux."
        },
        achievements: {
          kicker: "СЕРТИФИКАТЫ",
          title: "Samsung IC и Huawei",
          summary: "Coding & Programming, OpenEuler, Cloud Tech и Red Hat SysAdmin."
        },
        interests: {
          kicker: "ИНТЕРЕСЫ",
          badge: "LINUX",
          summary: "SysAdmin • DevOps • GNU/Linux"
        },
        langs: {
          kicker: "4 ЯЗЫКА"
        },
        craft: {
          kicker: "ТВОРЧЕСТВО",
          title: "Паперкрафт аниме",
          summary: "Сборка детализированных бумажных аниме-фигурок в свободное время."
        },
        contact: {
          kicker: "БЕЗОПАСНАЯ СВЯЗЬ",
          badge: "HR И ВУЗ",
          cta: "Написать и приватность →"
        },
        activities: {
          kicker: "ВНЕ УЧЁБЫ",
          summary: "Wayland DE, манга и паперкрафт"
        },
        repo: {
          label: "Код"
        },
        career: {
          kicker: "КАРЬЕРНЫЙ ПЛАН",
          summary: "Работа по специальности ВТиПО и изучение ремонта электроники"
        }
      },
      form: {
        title: "Подготовить письмо",
        subtitle:
          "Создаёт черновик письма в вашем почтовом приложении на адрес fedor.hill69@gmail.com. Статический сайт не хранит и не отправляет данные на сторонние серверы.",
        nameLabel: "Ваше имя",
        namePlaceholder: "Например: Алексей / HR / Преподаватель",
        subjectLabel: "Тема письма",
        subjectPlaceholder: "Например: Вопрос по стажировке или проекту",
        messageLabel: "Сообщение",
        messagePlaceholder: "Напишите ваше сообщение...",
        submitLabel: "Открыть в почтовом клиенте",
        errNameRequired: "Пожалуйста, укажите ваше имя.",
        errSubjectRequired: "Пожалуйста, укажите тему письма.",
        errMessageRequired: "Пожалуйста, введите сообщение (не менее 10 символов).",
        errFixFields: "Пожалуйста, исправьте выделенные поля перед отправкой.",
        openedMailClient: "Должен открыться ваш почтовый клиент с готовым черновиком для fedor.hill69@gmail.com."
      }
    },

    kk: {
      meta: {
        siteTitle: "Fedor Hill — Жеке портфолио",
        siteDescription:
          "Fedor Hill жеке веб-сайты: ҚБТУ (Есептеу техникасы және бағдарламалық қамтамасыз ету, 3-курс), жүйелік әкімшілендіру, DevOps, GNU/Linux, сертификаттар, жобалар және болашақ жоспарлар.",
        sectionTitleSuffix: "Fedor Hill"
      },
      ui: {
        skipToContent: "Негізгі мазмұнға өту",
        avatarLabel: "«Мен туралы» бөлімін ашу",
        goBackHome: "Артқа",
        langSwitcherLabel: "Тілді таңдау",
        previousSection: "Алдыңғы",
        nextSection: "Келесі",
        copyEmail: "Email көшіру",
        copiedEmail: "Email буферге көшірілді: fedor.hill69@gmail.com",
        copyFailed: "Қолмен көшіріңіз: fedor.hill69@gmail.com",
        directEmailBtn: "Пошта арқылы жазу",
        externalLink: "Жаңа қойындыда ашылады",
        languageChanged: "Тіл қазақ тіліне ауыстырылды",
        startRegionLabel: "Портфолионың бастапқы экраны",
        tilesRegionLabel: "Портфолио бөлімдері"
      },
      cols: {
        col1: "ПРОФИЛЬ ЖӘНЕ БАҒЫТ",
        col2: "БІЛІМ ЖӘНЕ ЖОБАЛАР",
        col3: "ХОББИ ЖӘНЕ БАЙЛАНЫС"
      },
      tiles: {
        about: {
          kicker: "СТУДЕНТ ПРОФИЛІ",
          badge: "3-КУРС",
          title: "3-курс ВТиПО студенті",
          summary: "Есептеу техникасы және БҚ • ҚБТУ",
          cta: "Мен туралы →",
          meta: "LINUX"
        },
        nextGoal: {
          kicker: "АЛДАҒЫ МАҚСАТ",
          title: "Тағылымдамаға дайын",
          summary: "Жүйелік әкімшілендіру, DevOps немесе Linux бағытында тағылымдама іздеймін."
        },
        education: {
          kicker: "ҚБТУ • БАКАЛАВР",
          badge: "3-КУРС",
          title: "ВТиПО",
          summary: "Есептеу техникасы және БҚ • Мектеп",
          cta: "Білім →"
        },
        subjects: {
          kicker: "ПӘНДЕР",
          title: "Өтілген пәндер",
          summary: "Web Dev, Физика 1, Матанализ"
        },
        plans: {
          kicker: "ЖОСПАРЛАР",
          summary: "Мамандықпен жұмыс және жөндеу"
        },
        projects: {
          kicker: "НЕГІЗГІ ЖОБА",
          title: "Wayland DE (GTK4)",
          summary: "GNU/Linux ортасында GTK4 арқылы жасалған жеке Wayland жұмыс үстелі."
        },
        achievements: {
          kicker: "СЕРТИФИКАТТАР",
          title: "Samsung IC және Huawei",
          summary: "Coding & Programming, OpenEuler, Cloud Tech және Red Hat SysAdmin."
        },
        interests: {
          kicker: "ҚЫЗЫҒУШЫЛЫҚ",
          badge: "LINUX",
          summary: "SysAdmin • DevOps • GNU/Linux"
        },
        langs: {
          kicker: "4 ТІЛ"
        },
        craft: {
          kicker: "ҚОЛӨНЕР",
          title: "Аниме паперкрафт",
          summary: "Бос уақытта қағаздан аниме мүсіндерін дәлдікпен құрастыру."
        },
        contact: {
          kicker: "ҚАУІПСІЗ БАЙЛАНЫС",
          badge: "HR / ОҚУ",
          cta: "Хабарлама және құпиялылық →"
        },
        activities: {
          kicker: "САБАҚТАН ТЫС",
          summary: "Wayland DE, манга және паперкрафт"
        },
        repo: {
          label: "Код"
        },
        career: {
          kicker: "МАНСАП ЖОСПАРЫ",
          summary: "ВТиПО мамандығы бойынша жұмыс және электрониканы жөндеуді үйрену"
        }
      },
      form: {
        title: "Қауіпсіз хат дайындау",
        subtitle:
          "Құрылғыңыздағы пошта бағдарламасында fedor.hill69@gmail.com адресіне хат жобасын ашады. Бұл статикалық сайт ешқандай деректі серверге жібермейді.",
        nameLabel: "Аты-жөніңіз",
        namePlaceholder: "Мысалы: Әлібек / HR / Оқытушы",
        subjectLabel: "Тақырыбы",
        subjectPlaceholder: "Мысалы: Тағылымдама немесе жоба бойынша сұрақ",
        messageLabel: "Хабарлама",
        messagePlaceholder: "Хабарламаңызды осында жазыңыз...",
        submitLabel: "Пошта бағдарламасында ашу",
        errNameRequired: "Аты-жөніңізді енгізіңіз.",
        errSubjectRequired: "Хат тақырыбын енгізіңіз.",
        errMessageRequired: "Хабарламаны енгізіңіз (кемінде 10 таңба).",
        errFixFields: "Жалғастырмас бұрын белгіленген өрістерді тексеріңіз.",
        openedMailClient: "fedor.hill69@gmail.com адресіне арналған хат жобасы пошта бағдарламаңызда ашылуы тиіс."
      }
    },

    es: {
      meta: {
        siteTitle: "Fedor Hill — Portafolio Personal",
        siteDescription:
          "Sitio web personal de Fedor Hill: Sistemas Informáticos y Software (KBTU, 3.er año), Administración de Sistemas, DevOps, GNU/Linux, certificados, proyectos y planes futuros.",
        sectionTitleSuffix: "Fedor Hill"
      },
      ui: {
        skipToContent: "Saltar al contenido principal",
        avatarLabel: "Abrir la sección Sobre mí",
        goBackHome: "Volver",
        langSwitcherLabel: "Selector de idioma",
        previousSection: "Anterior",
        nextSection: "Siguiente",
        copyEmail: "Copiar correo",
        copiedEmail: "Correo copiado al portapapeles: fedor.hill69@gmail.com",
        copyFailed: "Copia manualmente: fedor.hill69@gmail.com",
        directEmailBtn: "Abrir aplicación de correo",
        externalLink: "Se abre en una pestaña nueva",
        languageChanged: "Idioma cambiado a español",
        startRegionLabel: "Pantalla de inicio del portafolio",
        tilesRegionLabel: "Secciones del portafolio"
      },
      cols: {
        col1: "PERFIL Y ENFOQUE",
        col2: "FORMACIÓN Y LOGROS",
        col3: "AFICIONES Y CONTACTO"
      },
      tiles: {
        about: {
          kicker: "PERFIL ESTUDIANTIL",
          badge: "3.ER AÑO",
          title: "Estudiante de CS&S",
          summary: "Sistemas Informáticos y Software • KBTU",
          cta: "Sobre mí →",
          meta: "LINUX"
        },
        nextGoal: {
          kicker: "PRÓXIMA META",
          title: "Listo para prácticas",
          summary: "Buscando prácticas en Administración de Sistemas, DevOps o Linux."
        },
        education: {
          kicker: "KBTU • GRADO",
          badge: "3.ER AÑO",
          title: "CS & S",
          summary: "Sistemas y Software • Secundaria",
          cta: "Educación →"
        },
        subjects: {
          kicker: "MATERIAS",
          title: "Asignaturas",
          summary: "Web Dev, Física 1, Cálculo"
        },
        plans: {
          kicker: "PLANES",
          summary: "Empleo técnico y reparación"
        },
        projects: {
          kicker: "PROYECTO DESTACADO",
          title: "Wayland DE (GTK4)",
          summary: "Componentes de escritorio Wayland propios con GTK4 en GNU/Linux."
        },
        achievements: {
          kicker: "CERTIFICADOS",
          title: "Samsung IC y Huawei",
          summary: "Programación, OpenEuler, Cloud Tech y Red Hat SysAdmin."
        },
        interests: {
          kicker: "INTERESES",
          badge: "LINUX",
          summary: "SysAdmin • DevOps • GNU/Linux"
        },
        langs: {
          kicker: "4 IDIOMAS"
        },
        craft: {
          kicker: "ARTESANÍA",
          title: "Papercraft de anime",
          summary: "Modelado de figuras de anime en papel como afición de precisión."
        },
        contact: {
          kicker: "CONTACTO SEGURO",
          badge: "RRHH / EDU",
          cta: "Mensaje y privacidad →"
        },
        activities: {
          kicker: "EXTRACURRICULAR",
          summary: "Wayland DE, manga y papercraft"
        },
        repo: {
          label: "Código"
        },
        career: {
          kicker: "PLAN DE CARRERA",
          summary: "Trabajar en mi especialidad y aprender reparación electrónica"
        }
      },
      form: {
        title: "Redactar consulta por correo",
        subtitle:
          "Prepara un borrador en tu cliente de correo dirigido a fedor.hill69@gmail.com. Este sitio estático no almacena ni envía datos a servidores externos.",
        nameLabel: "Tu nombre",
        namePlaceholder: "Ej.: Laura / RR. HH. / Docente",
        subjectLabel: "Asunto",
        subjectPlaceholder: "Ej.: Oportunidad de prácticas o consulta técnica",
        messageLabel: "Mensaje",
        messagePlaceholder: "Escribe tu mensaje aquí...",
        submitLabel: "Abrir en cliente de correo",
        errNameRequired: "Por favor, introduce tu nombre.",
        errSubjectRequired: "Por favor, introduce un asunto.",
        errMessageRequired: "Por favor, escribe un mensaje breve (mínimo 10 caracteres).",
        errFixFields: "Revisa los campos marcados antes de continuar.",
        openedMailClient: "Debería abrirse tu aplicación de correo con el borrador para fedor.hill69@gmail.com."
      }
    }
  };

  function resolveInitialLang() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_err) {
      // Ignore storage access restrictions
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage access restrictions
    }
  }

  function getByPath(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(lang, key) {
    const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS[DEFAULT_LANG];
    const value = getByPath(dict, key);
    if (value !== undefined) return value;
    const fallback = getByPath(UI_TRANSLATIONS[DEFAULT_LANG], key);
    return fallback !== undefined ? fallback : key;
  }

  global.PortfolioI18n = {
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    DEFAULT_LANG: DEFAULT_LANG,
    UI_TRANSLATIONS: UI_TRANSLATIONS,
    resolveInitialLang: resolveInitialLang,
    saveLang: saveLang,
    t: t
  };
})(window);
