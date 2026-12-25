const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

const translations = {
  en: {
    homeNav: "Home",
    skillsNav: "Skills",
    projectsNav: "Projects",
    contactNav: "Contact",

    availability: "AVAILABLE FOR OPPORTUNITIES",
    hello: "HELLO, I'M",
    firstName: "Oleksandr",
    lastName: "Halepa",

    portraitLocation: "POZNAŃ, PL",
    portraitIndex: "01 / 04",
    portraitLabel: "DEVELOPER PORTFOLIO",

    position: "Junior Full-Stack Developer",
    heroText:
      "I build modern web experiences with React, TypeScript and Node.js.",
    exploreProjects: "Explore projects",
    contactMe: "Contact me",

    skillsKicker: "WHAT I WORK WITH",
    skillsTitle: "Tech stack",

    projectsKicker: "SELECTED WORK",
    projectsTitle: "Featured projects",
    projectsNote:
      "A selection of team and course projects built during my full-stack development journey.",

    project1Desc:
      "A music-focused web app. I worked on the user feedback modal and reviews interface.",
    project2Desc:
      "An eco-friendly product website. I implemented a form with image upload and frontend interactions.",
    project3Desc:
      "A recipe-sharing platform. I built the Add Recipe form and implemented the backend endpoint for fetching a recipe by ID.",
    project4Desc:
      "A camper rental application with a catalog, filtering, camper details and load-more functionality.",

    liveDemo: "Live demo",
    sourceCode: "Source code",
    apiDocs: "API docs",

    contactKicker: "LET'S CONNECT",
    contactTitle: "Have a project<br />in mind?",
    contactText:
      "I’m open to junior developer opportunities, collaboration and interesting projects.",

    rights: "All rights reserved.",
  },

  ua: {
    homeNav: "Головна",
    skillsNav: "Навички",
    projectsNav: "Проєкти",
    contactNav: "Контакти",

    availability: "ВІДКРИТИЙ ДО ПРОПОЗИЦІЙ",
    hello: "ПРИВІТ, Я",
    firstName: "Олександр",
    lastName: "Галепа",

    portraitLocation: "ПОЗНАНЬ, ПОЛЬЩА",
    portraitIndex: "01 / 04",
    portraitLabel: "ПОРТФОЛІО РОЗРОБНИКА",

    position: "Junior Full-Stack Developer",
    heroText: "Створюю сучасні вебзастосунки з React, TypeScript та Node.js.",
    exploreProjects: "Переглянути проєкти",
    contactMe: "Зв’язатися зі мною",

    skillsKicker: "ТЕХНОЛОГІЇ, З ЯКИМИ ПРАЦЮЮ",
    skillsTitle: "Мій стек",

    projectsKicker: "ОБРАНІ РОБОТИ",
    projectsTitle: "Мої проєкти",
    projectsNote:
      "Командні та навчальні проєкти, створені під час мого навчання Full-Stack розробці.",

    project1Desc:
      "Музичний вебзастосунок. Працював над модальним вікном відгуків користувачів та інтерфейсом рецензій.",
    project2Desc:
      "Сайт екологічного продукту. Реалізував форму із завантаженням фото та взаємодію на frontend.",
    project3Desc:
      "Платформа для обміну рецептами. Створив форму додавання рецепта та backend endpoint для отримання рецепта за ID.",
    project4Desc:
      "Застосунок для оренди кемперів із каталогом, фільтрами, сторінками деталей та завантаженням додаткових оголошень.",

    liveDemo: "Демо сайту",
    sourceCode: "Вихідний код",
    apiDocs: "API документація",

    contactKicker: "БУДЬМО НА ЗВ’ЯЗКУ",
    contactTitle: "Маєте ідею<br />для проєкту?",
    contactText:
      "Відкритий до Junior Developer вакансій, співпраці та цікавих проєктів.",

    rights: "Усі права захищені.",
  },

  pl: {
    homeNav: "Start",
    skillsNav: "Umiejętności",
    projectsNav: "Projekty",
    contactNav: "Kontakt",

    availability: "OTWARTY NA MOŻLIWOŚCI",
    hello: "CZEŚĆ, JESTEM",
    firstName: "Oleksandr",
    lastName: "Halepa",

    portraitLocation: "POZNAŃ, PL",
    portraitIndex: "01 / 04",
    portraitLabel: "PORTFOLIO DEWELOPERA",

    position: "Junior Full-Stack Developer",
    heroText:
      "Tworzę nowoczesne aplikacje internetowe z React, TypeScript i Node.js.",
    exploreProjects: "Zobacz projekty",
    contactMe: "Skontaktuj się",

    skillsKicker: "TECHNOLOGIE, Z KTÓRYMI PRACUJĘ",
    skillsTitle: "Mój stack",

    projectsKicker: "WYBRANE REALIZACJE",
    projectsTitle: "Moje projekty",
    projectsNote:
      "Wybrane projekty zespołowe i kursowe zrealizowane podczas nauki Full-Stack Developmentu.",

    project1Desc:
      "Aplikacja muzyczna. Pracowałem nad oknem opinii użytkowników i interfejsem recenzji.",
    project2Desc:
      "Strona produktu ekologicznego. Zaimplementowałem formularz z przesyłaniem zdjęć i interakcje frontendowe.",
    project3Desc:
      "Platforma do dzielenia się przepisami. Stworzyłem formularz dodawania przepisu i endpoint backendowy pobierający przepis po ID.",
    project4Desc:
      "Aplikacja do wynajmu kamperów z katalogiem, filtrowaniem, szczegółami pojazdów i funkcją ładowania kolejnych ofert.",

    liveDemo: "Demo",
    sourceCode: "Kod źródłowy",
    apiDocs: "Dokumentacja API",

    contactKicker: "POROZMAWIAJMY",
    contactTitle: "Masz pomysł<br />na projekt?",
    contactText:
      "Jestem otwarty na oferty Junior Developera, współpracę i ciekawe projekty.",

    rights: "Wszelkie prawa zastrzeżone.",
  },
};

const languageButtons = document.querySelectorAll(".lang-btn");

function setLanguage(language) {
  const selected = translations[language] ? language : "en";

  localStorage.setItem("selectedLanguage", selected);

  document.querySelectorAll("[data-lang]").forEach((element) => {
    const key = element.getAttribute("data-lang");

    if (translations[selected][key] !== undefined) {
      if (key === "contactTitle") {
        element.innerHTML = translations[selected][key];
      } else {
        element.textContent = translations[selected][key];
      }
    }
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.language === selected;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.documentElement.lang = selected;
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
  });
});

const savedLanguage = localStorage.getItem("selectedLanguage") || "en";

setLanguage(savedLanguage);

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
