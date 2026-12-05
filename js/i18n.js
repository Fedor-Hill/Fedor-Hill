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
        avatarSubtitle: "SysAdmin • DevOps • GNU/Linux",
        goBackHome: "Go Back Home",
        openSection: "Open section",
        langSwitcherLabel: "Language switcher",
        scrollNext: "Scroll horizontally to more tiles",
        scrollPrev: "Scroll back to start tiles",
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
      tiles: {
        about: {
          kicker: "Profile",
          title: "About Me",
          summary:
            "3rd-year Computer Systems & Software student focused on GNU/Linux, System Administration, and DevOps — alongside anime, manga, and papercraft.",
          tag1: "GNU/Linux",
          tag2: "SysAdmin",
          tag3: "DevOps",
          tag4: "Papercraft"
        },
        quickInfo: {
          kicker: "Quick Overview",
          title: "KBTU • CS&S • 3rd Year",
          summary:
            "Bachelor student in Computer Systems and Software, building Linux infrastructure skills and seeking internships."
        },
        education: {
          kicker: "Academic Background",
          title: "Education",
          summary:
            "KBTU — Computer Systems and Software (3rd year, Bachelor program) and prior high school foundation."
        },
        subjects: {
          kicker: "Learning Portfolio",
          title: "Completed Subjects",
          summary:
            "Web Development, Physics 1, Calculus, and foundational computer engineering coursework."
        },
        achievements: {
          kicker: "Certificates",
          title: "Achievements",
          summary:
            "Samsung Innovation Campus (Coding & Programming) and Huawei certificates (OpenEuler, Cloud Technology, Red Hat SysAdmin)."
        },
        activities: {
          kicker: "Beyond Class",
          title: "Extracurriculars",
          summary:
            "Custom Wayland Desktop Environment via GTK4, crafting anime papercraft figures, and following tech communities."
        },
        projects: {
          kicker: "Skill Evidence",
          title: "Projects",
          summary:
            "GTK4 Wayland DE exploration, this multilingual Metro portfolio, and Linux SysAdmin lab practice with safe public links."
        },
        plans: {
          kicker: "Roadmap",
          title: "Future Plans",
          summary:
            "Finding internships, launching a career in my specialty, and learning hands-on electronics device repair."
        },
        contact: {
          kicker: "Safe Reach Out",
          title: "Contact & Privacy",
          summary:
            "Direct email contact (fedor.hill69@gmail.com) with a short privacy statement and zero oversharing."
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
        avatarSubtitle: "SysAdmin • DevOps • GNU/Linux",
        goBackHome: "На главную",
        openSection: "Открыть раздел",
        langSwitcherLabel: "Выбор языка",
        scrollNext: "Прокрутить вправо к следующим плиткам",
        scrollPrev: "Вернуться к начальным плиткам",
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
      tiles: {
        about: {
          kicker: "Профиль",
          title: "Обо мне",
          summary:
            "Студент 3 курса специальности «ВТиПО». Интересы: GNU/Linux, системное администрирование и DevOps, а также аниме, манга и паперкрафт.",
          tag1: "GNU/Linux",
          tag2: "SysAdmin",
          tag3: "DevOps",
          tag4: "Паперкрафт"
        },
        quickInfo: {
          kicker: "Кратко",
          title: "КБТУ • ВТиПО • 3 курс",
          summary:
            "Студент бакалавриата по направлению вычислительной техники и ПО, развиваю навыки Linux-инфраструктуры и ищу стажировку."
        },
        education: {
          kicker: "Образование",
          title: "Обучение",
          summary:
            "КБТУ — Вычислительная техника и программное обеспечение (ВТиПО, 3 курс, бакалавриат) и школьная база."
        },
        subjects: {
          kicker: "Учебное портфолио",
          title: "Пройденные предметы",
          summary:
            "Веб-разработка (Web Dev), Физика 1, Математический анализ и базовые инженерные дисциплины."
        },
        achievements: {
          kicker: "Сертификаты",
          title: "Достижения",
          summary:
            "Сертификат Samsung Innovation Campus (Coding & Programming) и сертификаты Huawei (OpenEuler, Cloud Technology, Red Hat SysAdmin)."
        },
        activities: {
          kicker: "Вне учёбы",
          title: "Внеучебная активность",
          summary:
            "Создание собственного окружения рабочего стола Wayland на GTK4, сборка аниме-фигурок из бумаги и чтение техно-сообществ."
        },
        projects: {
          kicker: "Практика и навыки",
          title: "Проекты",
          summary:
            "Эксперименты с GTK4 Wayland DE, мультиязычный сайт-портфолио в стиле Metro и практика администрирования Linux."
        },
        plans: {
          kicker: "Планы",
          title: "Планы на будущее",
          summary:
            "Поиск стажировок, трудоустройство по специальности и освоение практического ремонта электронных устройств."
        },
        contact: {
          kicker: "Безопасная связь",
          title: "Контакты и приватность",
          summary:
            "Связь по email (fedor.hill69@gmail.com), краткое уведомление о конфиденциальности и отсутствие лишних личных данных."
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
        avatarSubtitle: "SysAdmin • DevOps • GNU/Linux",
        goBackHome: "Басты бетке оралу",
        openSection: "Бөлімді ашу",
        langSwitcherLabel: "Тілді таңдау",
        scrollNext: "Келесі тақтайшаларға көлденең жылжу",
        scrollPrev: "Бастапқы тақтайшаларға оралу",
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
      tiles: {
        about: {
          kicker: "Профиль",
          title: "Мен туралы",
          summary:
            "Есептеу техникасы және бағдарламалық қамтамасыз ету бағдарламасының 3-курс студенті. Қызығушылықтарым: GNU/Linux, SysAdmin, DevOps, сондай-ақ аниме, манга және паперкрафт.",
          tag1: "GNU/Linux",
          tag2: "SysAdmin",
          tag3: "DevOps",
          tag4: "Паперкрафт"
        },
        quickInfo: {
          kicker: "Қысқаша",
          title: "ҚБТУ • ЕТжБҚ • 3-курс",
          summary:
            "Бакалавриат студенті, Linux инфрақұрылымы дағдыларын дамытып, тағылымдама мүмкіндіктерін іздеймін."
        },
        education: {
          kicker: "Білім",
          title: "Білім жолы",
          summary:
            "ҚБТУ — Есептеу техникасы және бағдарламалық қамтамасыз ету (ВТиПО, 3-курс, бакалавриат) және орта мектеп негізі."
        },
        subjects: {
          kicker: "Оқу портфолиосы",
          title: "Өтілген пәндер",
          summary:
            "Веб-әзірлеу (Web Dev), Физика 1, Математический анализ (Calculus) және негізгі инженерлік пәндер."
        },
        achievements: {
          kicker: "Сертификаттар",
          title: "Жетістіктер",
          summary:
            "Samsung Innovation Campus (Coding & Programming) және Huawei сертификаттары (OpenEuler, Cloud Technology, Red Hat SysAdmin)."
        },
        activities: {
          kicker: "Сабақтан тыс",
          title: "Қосымша іс-әрекеттер",
          summary:
            "GTK4 көмегімен жеке Wayland жұмыс үстелі ортасын жасау, қағаздан аниме мүсіндерін (паперкрафт) құрастыру."
        },
        projects: {
          kicker: "Дағды дәлелдері",
          title: "Жобалар",
          summary:
            "GTK4 Wayland DE тәжірибесі, осы көптілді Metro портфолиосы және Linux жүйелік әкімшілендіру зертханалық жұмыстары."
        },
        plans: {
          kicker: "Бағыт",
          title: "Болашақ жоспарлар",
          summary:
            "Тағылымдамадан өту, мамандығым бойынша жұмысқа орналасу және электрондық құрылғыларды жөндеуді үйрену."
        },
        contact: {
          kicker: "Қауіпсіз байланыс",
          title: "Байланыс және құпиялылық",
          summary:
            "Тікелей электрондық пошта (fedor.hill69@gmail.com) және жеке деректерді артық жарияламайтын қысқаша құпиялылық мәлімдемесі."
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
        avatarSubtitle: "SysAdmin • DevOps • GNU/Linux",
        goBackHome: "Volver al inicio",
        openSection: "Abrir sección",
        langSwitcherLabel: "Selector de idioma",
        scrollNext: "Desplazar horizontalmente hacia más mosaicos",
        scrollPrev: "Volver a los mosaicos iniciales",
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
      tiles: {
        about: {
          kicker: "Perfil",
          title: "Sobre mí",
          summary:
            "Estudiante de 3.er año de Sistemas Informáticos y Software enfocado en GNU/Linux, Administración de Sistemas y DevOps — además de anime, manga y papercraft.",
          tag1: "GNU/Linux",
          tag2: "SysAdmin",
          tag3: "DevOps",
          tag4: "Papercraft"
        },
        quickInfo: {
          kicker: "Resumen rápido",
          title: "KBTU • CS&S • 3.er año",
          summary:
            "Estudiante de grado en Sistemas Informáticos y Software, fortaleciendo habilidades en infraestructura Linux y buscando prácticas."
        },
        education: {
          kicker: "Formación académica",
          title: "Educación",
          summary:
            "KBTU — Sistemas Informáticos y Software (ВТиПО, 3.er año de grado) y formación previa de secundaria."
        },
        subjects: {
          kicker: "Portafolio académico",
          title: "Asignaturas cursadas",
          summary:
            "Desarrollo Web, Física 1, Cálculo y materias troncales de ingeniería informática."
        },
        achievements: {
          kicker: "Certificados",
          title: "Logros",
          summary:
            "Certificado Samsung Innovation Campus (Coding & Programming) y certificados de Huawei (OpenEuler, Cloud Technology, Red Hat SysAdmin)."
        },
        activities: {
          kicker: "Fuera de clase",
          title: "Actividades extracurriculares",
          summary:
            "Creación de un entorno de escritorio Wayland propio con GTK4, figuras de papercraft de anime y seguimiento de comunidades técnicas."
        },
        projects: {
          kicker: "Evidencia técnica",
          title: "Proyectos",
          summary:
            "Exploración de entorno Wayland en GTK4, este portafolio Metro multilingüe y prácticas de laboratorio en administración Linux."
        },
        plans: {
          kicker: "Hoja de ruta",
          title: "Planes futuros",
          summary:
            "Conseguir prácticas profesionales, iniciar mi carrera en mi especialidad y aprender reparación práctica de dispositivos electrónicos."
        },
        contact: {
          kicker: "Contacto seguro",
          title: "Contacto y privacidad",
          summary:
            "Correo directo (fedor.hill69@gmail.com) con una breve declaración de privacidad y sin sobreexposición de datos."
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
