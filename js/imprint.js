// ========================================
// DOM READY INITIALIZATION
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    initializeNavbar();
    initializeScrollButton();
    initializeLanguageTranslations();
});

// ========================================
// NAVBAR FUNCTIONALITY
// ========================================
function initializeNavbar() {
    const navbar = document.querySelector(".navbar");
    const menuBtn = document.querySelector("#menuBtn");

    if (!menuBtn || !navbar) return;

    // Toggle menu on button click
    menuBtn.onclick = () => {
        navbar.classList.toggle("active");
    };

    // Close menu on scroll
    document.addEventListener("scroll", () => {
        if (navbar.classList.contains("active")) {
            navbar.classList.remove("active");
        }
    });
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
function initializeScrollButton() {
    const scrollBtn = document.getElementById("scroll");
    if (!scrollBtn) return;

    // Initially hidden
    scrollBtn.style.display = "none";

    // Show/hide on scroll
    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    // Scroll to top on click
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}

// ========================================
// LANGUAGE TRANSLATIONS
// ========================================
function initializeLanguageTranslations() {
    const translations = getTranslations();
    const languageSelect = document.getElementById("languageSelect");
    const savedLanguage = localStorage.getItem("selectedLanguage") || "es";

    languageSelect.value = savedLanguage;
    setLanguage(savedLanguage, translations);

    languageSelect.addEventListener("change", (e) => {
        const selectedLanguage = e.target.value;
        localStorage.setItem("selectedLanguage", selectedLanguage);
        setLanguage(selectedLanguage, translations);
    });
}

// ========================================
// TRANSLATION DATA
// ========================================
function getTranslations() {
    return {
        es: {
            navHome: "Acerca de nosotros",
            navService: "Servicios",
            navReferences: "Referencias",
            navPrice: "Precios",
            navContact: "Contacto",
            navBtn: " Solicitar presupuesto",
            imprintP1: "Nombre de la empresa: ",
            imprintP1Span: "50 Sombras De Habitaciones",
            imprintP2: "Número de teléfono: ",
            imprintP2Span: " +36203475390",
            imprintP3: "Correo electrónico: ",
            imprintP3Span: "szobaotvenarnyalata@gmail.com",
            imprintP4: "Desarrollador web: ",
            imprintP4Span: "Németh Gábor",
            footerP1: "50 Sombras De Habitaciones. 2025",
            footerP2: "Todos los derechos reservados.",
            footerImprint: "Impresión",
            themeSwitcher: "Activar/desactivar modo oscuro",
            scroll: "Ir a la parte superior",
        },
        hu: {
            navHome: "Bemutatkozás",
            navService: "Szolgáltatások",
            navReferences: "Referenciák",
            navPrice: "Árak",
            navContact: "Kapcsolat",
            navBtn: " Árajánlatkérés",
            imprintP1: "Cég neve: ",
            imprintP1Span: "A szoba 50 árnyalata",
            imprintP2: "Telefonszám: ",
            imprintP2Span: " +36203475390",
            imprintP3: "E-mail: ",
            imprintP3Span: "szobaotvenarnyalata@gmail.com",
            imprintP4: "Webfejlesztő: ",
            imprintP4Span: "Németh Gábor",
            footerP1: "A szoba 50 árnyalata. 2025",
            footerP2: "Minden jogot fenntartva.",
            footerImprint: "Impresszum",
            themeSwitcher: "Sötét mód bekapcsolása/kikapcsolása",
            scroll: "Ugrás a tetejére",
        }
    };
}

// ========================================
// APPLY TRANSLATIONS
// ========================================
function setLanguage(language, translations) {
    const selectedTranslations = translations[language];

    // Navigation elements
    updateNavigationElements(selectedTranslations);

    // Imprint page elements
    updateImprintElements(selectedTranslations);

    // Footer elements
    updateFooterElements(selectedTranslations);

    // Special elements (buttons, tooltips)
    updateSpecialElements(selectedTranslations);
}

// ========================================
// UPDATE FUNCTIONS
// ========================================
function updateNavigationElements(translations) {
    const navElements = {
        navHome: document.getElementById("navHome"),
        navService: document.getElementById("navService"),
        navReferences: document.getElementById("navReferences"),
        navPrice: document.getElementById("navPrice"),
        navContact: document.getElementById("navContact"),
    };

    Object.entries(navElements).forEach(([key, element]) => {
        if (element) {
            element.innerText = translations[key];
        }
    });
}

function updateImprintElements(translations) {
    const imprintP1 = document.getElementById("imprintP1");
    const imprintP2 = document.getElementById("imprintP2");
    const imprintP3 = document.getElementById("imprintP3");
    const imprintP4 = document.getElementById("imprintP4");

    if (imprintP1) {
        imprintP1.innerHTML = `${translations.imprintP1}<span>${translations.imprintP1Span}</span>`;
    }

    if (imprintP2) {
        imprintP2.innerHTML = `${translations.imprintP2}<span><a href='tel:+36203475390'>${translations.imprintP2Span}</a></span>`;
    }

    if (imprintP3) {
        imprintP3.innerHTML = `${translations.imprintP3}<span><a href='mailto:50sombras.dehabitaciones@gmail.com'>${translations.imprintP3Span}</a></span>`;
    }

    if (imprintP4) {
        imprintP4.innerHTML = `${translations.imprintP4}<span><a href='https://www.ngaborwebdev.hu' target='_blank'>${translations.imprintP4Span}</a></span>`;
    }
}

function updateFooterElements(translations) {
    const footerP1 = document.getElementById("footerP1");
    const footerP2 = document.getElementById("footerP2");
    const footerImprint = document.getElementById("footerImprint");

    if (footerP1) {
        footerP1.innerText = `© ${translations.footerP1}`;
    }

    if (footerP2) {
        footerP2.innerHTML = translations.footerP2;
    }

    if (footerImprint) {
        footerImprint.innerHTML = translations.footerImprint;
    }
}

function updateSpecialElements(translations) {
    const navBtn = document.getElementById("navBtn");
    const themeSwitcher = document.getElementById("themeSwitcher");
    const scroll = document.getElementById("scroll");

    if (navBtn) {
        navBtn.innerHTML = `<i class='bx bx-phone'></i> ${translations.navBtn}`;
    }

    if (themeSwitcher) {
        themeSwitcher.setAttribute("title", translations.themeSwitcher);
    }

    if (scroll) {
        scroll.setAttribute("title", translations.scroll);
    }
}
