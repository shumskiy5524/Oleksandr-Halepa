const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");
  burger.classList.toggle("active", isOpen);
  burger.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
  });
});

const translations = {
  en: {
    skillsNav: "Skills",
    projectsNav: "Projects",
    contactNav: "Contact",
    availability: "AVAILABLE FOR OPPORTUNITIES",
    hello: "HELLO, I'M",
    position: "Junior Full-Stack Developer",
    heroText:
      "I build modern web applications with React, TypeScript and Node.js. Turning ideas into clean, functional digital experiences.",
    exploreProjects: "Explore projects",
    contactMe: "Contact me",
    scrollDown: "SCROLL TO EXPLORE",
    skillsTitle: "Technologies",
    projectsTitle: "Featured projects",
    projectsIntro:
      "A selection of applications and team projects I have worked on.",
    project1_desc: "Worked on the user feedback modal and reviews interface.",
    project2_desc:
      "Implemented a form with image upload and frontend functionality.",
    project3_desc:
      "Recipe-sharing platform. Worked on the Add Recipe form and recipe-by-ID API endpoint.",
    project4_desc:
      "Camper rental application with catalog, filters and camper details.",
    liveDemo: "Live Demo",
    apiDocs: "API Docs",
    contactTitle: "Let's work together.",
    contactText:
      "Have a project or opportunity in mind? Feel free to reach out.",
    footerNote: "Designed & built with care.",
  },

  ua: {
    skillsNav: "Навички",
    projectsNav: "Проєкти",
    contactNav: "Контакти",
    availability: "ВІДКРИТИЙ ДО НОВИХ МОЖЛИВОСТЕЙ",
    hello: "ПРИВІТ, Я",
    position: "Junior Full-Stack Developer",
    heroText:
      "Створюю сучасні вебзастосунки з React, TypeScript і Node.js. Перетворюю ідеї на зрозумілі та функціональні цифрові рішення.",
    exploreProjects: "Переглянути проєкти",
    contactMe: "Зв'язатися",
    scrollDown: "ПРОКРУТІТЬ НИЖЧЕ",
    skillsTitle: "Технології",
    projectsTitle: "Обрані проєкти",
    projectsIntro:
      "Добірка застосунків і командних проєктів, над якими я працював.",
    project1_desc:
      "Працював над модальним вікном зворотного зв'язку та відгуками користувачів.",
    project2_desc:
      "Реалізував форму із завантаженням зображення та frontend-логікою.",
    project3_desc:
      "Платформа для обміну рецептами. Працював над формою додавання рецепта та API-запитом отримання рецепта за ID.",
    project4_desc:
      "Застосунок для оренди кемперів із каталогом, фільтрами та сторінками деталей.",
    liveDemo: "Демо сайту",
    apiDocs: "Документація API",
    contactTitle: "Працюймо разом.",
    contactText:
      "Маєте проєкт або цікаву пропозицію? Буду радий поспілкуватися.",
    footerNote: "Створено з увагою до деталей.",
  },

  pl: {
    skillsNav: "Umiejętności",
    projectsNav: "Projekty",
    contactNav: "Kontakt",
    availability: "OTWARTY NA NOWE MOŻLIWOŚCI",
    hello: "CZEŚĆ, JESTEM",
    position: "Junior Full-Stack Developer",
    heroText:
      "Tworzę nowoczesne aplikacje internetowe z React, TypeScript i Node.js. Zamieniam pomysły w funkcjonalne rozwiązania cyfrowe.",
    exploreProjects: "Zobacz projekty",
    contactMe: "Skontaktuj się",
    scrollDown: "PRZEWIŃ NIŻEJ",
    skillsTitle: "Technologie",
    projectsTitle: "Wybrane projekty",
    projectsIntro:
      "Wybrane aplikacje i projekty zespołowe, nad którymi pracowałem.",
    project1_desc:
      "Pracowałem nad oknem opinii użytkowników i interfejsem recenzji.",
    project2_desc:
      "Zaimplementowałem formularz z przesyłaniem zdjęć i logiką frontendową.",
    project3_desc:
      "Platforma do udostępniania przepisów. Pracowałem nad formularzem dodawania przepisu i endpointem API pobierającym przepis po ID.",
    project4_desc:
      "Aplikacja do wynajmu kamperów z katalogiem, filtrami i stronami szczegółów.",
    liveDemo: "Zobacz stronę",
    apiDocs: "Dokumentacja API",
    contactTitle: "Pracujmy razem.",
    contactText: "Masz projekt lub ciekawą propozycję? Skontaktuj się ze mną.",
    footerNote: "Stworzone z dbałością o szczegóły.",
  },
};

const languageButtons = document.querySelectorAll(".lang-btn");

function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "en";

  localStorage.setItem("selectedLanguage", selectedLanguage);

  document.querySelectorAll("[data-lang]").forEach((element) => {
    const key = element.getAttribute("data-lang");
    const translation = translations[selectedLanguage][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.language === selectedLanguage,
    );
  });

  document.documentElement.lang = selectedLanguage;
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
  });
});

const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
setLanguage(savedLanguage);

document.getElementById("currentYear").textContent = new Date().getFullYear();
