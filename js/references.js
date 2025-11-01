// ========================================
// DOM READY INITIALIZATION
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    initializeNavbar();
    initializeScrollButton();
    initializeImageFiltering();
    initializeLanguageTranslations();
    setupLazyImageLoading();
});

// ========================================
// NAVBAR FUNCTIONALITY
// ========================================
function initializeNavbar() {
    const navbar = document.querySelector(".navbar");
    const menuBtn = document.querySelector("#menuBtn");

    if (!menuBtn || !navbar) return;

    menuBtn.onclick = () => {
        navbar.classList.toggle("active");
    };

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

    scrollBtn.style.display = "none";

    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}

// ========================================
// IMAGE FILTERING
// ========================================
function initializeImageFiltering() {
    const buttons = document.querySelectorAll('.btn4');
    const referenceImages = document.querySelectorAll('.reference-item');
    const referenceHeadings = document.querySelectorAll('.reference-heading');

    const allButton = document.querySelector('[data-filter="all"]');
    if (allButton) {
        allButton.classList.add('active');
        filterContent('all');
    }

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = e.target.dataset.filter;

            buttons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            filterContent(filter);
        });
    });

    function filterContent(filter) {
        referenceImages.forEach(item => {
            const shouldShow = filter === 'all' 
                ? !item.classList.contains('1') && !item.classList.contains('2')
                : item.classList.contains(filter);
            
            item.style.display = shouldShow ? 'block' : 'none';
        });

        referenceHeadings.forEach(item => {
            const shouldShow = filter === 'all'
                ? !item.classList.contains('1') && !item.classList.contains('2')
                : item.classList.contains(filter);

            item.style.display = shouldShow ? 'block' : 'none';
            
            if (shouldShow) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    sortMenuItems();
}

// ========================================
// MENU SORTING
// ========================================
function sortMenuItems() {
    const menu = document.querySelector(".menu");
    if (!menu) return;

    const links = Array.from(menu.querySelectorAll("a"));
    const allLink = links.find(link => link.dataset.filter === "all");
    const otherLinks = links.filter(link => link.dataset.filter !== "all");

    otherLinks.sort((a, b) => a.textContent.localeCompare(b.textContent, "hu"));

    menu.innerHTML = "";
    menu.appendChild(allLink);
    otherLinks.forEach(link => menu.appendChild(link));
}

// ========================================
// LAZY IMAGE LOADING
// ========================================
function setupLazyImageLoading() {
    document.querySelectorAll('img').forEach(img => {
        img.setAttribute('loading', 'lazy');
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
            referencesH1: "Galería",
            filterAll: "Todo",
            filterRenovation: "Reforma integral de vivienda",
            filterPainting: "Pintura",
            filterWallpaper: "Empapelado",
            filterDemolition: "Demolición de tabiques",
            filterPlasterboard: "Pladur, instalación de pladur",
            filterTiling: "Alicatado",
            filterFloorLeveling: "Nivelación de suelo, pavimentos",
            filterExteriorPlaster: "Enlucido y pintura exterior",
            filterRenovationElectricity: "Reforma y electricidad",
            filterWallPlaster: "Enlucido y pintura de paredes",
            filterExteriorPainting: "Pintura exterior",
            footerP1: "© 50 Sombras De Habitaciones. 2025",
            footerP2: "Todos los derechos reservados.",
            footerImprint: "Impresión",
            themeSwitcher: "Activar/desactivar modo oscuro",
            scroll: "Ir a la parte superior",
            
            // Heading translations
            renovationApartment1BeforeTitle: "Reforma total del apartamento 1 - Fotos antes",
            renovationApartment1AfterTitle: "Reforma total del apartamento 1 - Fotos después",
            renovationApartment2BeforeTitle: "Reforma total del apartamento 2 - Fotos antes",
            renovationApartment2DuringTitle: "Reforma total del apartamento 2 - Fotos durante",
            renovationApartment2AfterTitle: "Reforma total del apartamento 2 - Fotos después",
            paintingH1: "Fotos próximamente...",
            wallH1: "Fotos próximamente...",
            demolitionAfterTitle: "Demolición de tabique - Fotos después",
            demolitionFinalTitle: "Demolición de tabique - Fotos finales",
            plasterboardBeforeTitle: "Pladur e instalación - Fotos antes",
            plasterboardAfterTitle: "Pladur e instalación - Fotos después",
            tilingTitle: "Alicatado - Fotos",
            floorLevelingDuringTitle: "Nivelación de suelo y pavimento - Fotos durante",
            floorLevelingAfterTitle: "Nivelación de suelo y pavimento - Fotos después",
            exteriorPlasterBeforeTitle: "Enlucido y pintura exterior - Fotos antes",
            exteriorPlasterAfterTitle: "Enlucido y pintura exterior - Fotos después",
            renovationElectricityTitle: "Reforma y electricidad - Fotos",
            wallPlasterBeforeTitle: "Enlucido y pintura de paredes - Fotos antes",
            wallPlasterDuringTitle: "Enlucido y pintura de paredes - Fotos durante",
            wallPlasterAfterTitle: "Enlucido y pintura de paredes - Fotos después",
            exteriorPaintingBeforeTitle: "Pintura exterior - Fotos antes",
            exteriorPaintingDuringTitle: "Pintura exterior - Fotos durante",
            exteriorPaintingAfterTitle: "Pintura exterior - Fotos después"
        },
        hu: {
            navHome: "Bemutatkozás",
            navService: "Szolgáltatások",
            navReferences: "Referenciák",
            navPrice: "Árak",
            navContact: "Kapcsolat",
            navBtn: " Árajánlatkérés",
            referencesH1: "Galéria",
            filterAll: "Összes",
            filterRenovation: "Teljes lakásfejújítás",
            filterPainting: "Mázolás",
            filterWallpaper: "Tapétázás",
            filterDemolition: "Válaszfal bontás",
            filterPlasterboard: "Gipszkartonozás, gipszkarton eldobozolás",
            filterTiling: "Hidegburkolás",
            filterFloorLeveling: "Aljzat kiegyenlítés, melegburkolás",
            filterExteriorPlaster: "Kültéri glettelés, falfestés",
            filterRenovationElectricity: "Felújítás, villanyszerelés",
            filterWallPlaster: "Glettelés, falfestés",
            filterExteriorPainting: "Kültéri falfestés",
            footerP1: "© A szoba 50 árnyalata. 2025",
            footerP2: "Minden jogot fenntartva.",
            footerImprint: "Impresszum",
            themeSwitcher: "Sötét mód bekapcsolása/kikapcsolása",
            scroll: "Ugrás a tetejére",
            
            // Heading translations
            renovationApartment1BeforeTitle: "Teljes lakásfejújítás 1. előtti képek",
            renovationApartment1AfterTitle: "Teljes lakásfelújítás 1. utáni képek",
            renovationApartment2BeforeTitle: "Teljes lakásfelújítás 2. előtti képek",
            renovationApartment2DuringTitle: "Teljes lakásfelújítás 2. közben készült képek",
            renovationApartment2AfterTitle: "Teljes lakásfelújítás 2. utáni képek",
            paintingH1: "Képek hamarosan...",
            wallH1: "Képek hamarosan...",
            demolitionAfterTitle: "Válaszfal bontás utáni képek",
            demolitionFinalTitle: "Válaszfal bontás végső képek",
            plasterboardBeforeTitle: "Gipszkartonozás, gipszkarton eldobozolás előtte képek",
            plasterboardAfterTitle: "Gipszkartonozás, gipszkarton eldobozolás utána képek",
            tilingTitle: "Hidegburkolás kép",
            floorLevelingDuringTitle: "Aljzat kiegyenlítés, melegburkolás közbeni képek",
            floorLevelingAfterTitle: "Aljzat kiegyenlítés, melegburkolás utána képek",
            exteriorPlasterBeforeTitle: "Kültéri glettelés, falfestés előtte képek",
            exteriorPlasterAfterTitle: "Kültéri glettelés, falfestés utána képek",
            renovationElectricityTitle: "Felújítás, villanyszerelés képek",
            wallPlasterBeforeTitle: "Glettelés, falfestés előtte képek",
            wallPlasterDuringTitle: "Glettelés, falfestés közben készült képek",
            wallPlasterAfterTitle: "Glettelés, falfestés utána képek",
            exteriorPaintingBeforeTitle: "Kültéri falfestés előtte képek",
            exteriorPaintingDuringTitle: "Kültéri falfestés közben készült képek",
            exteriorPaintingAfterTitle: "Kültéri falfestés utána képek"
        }
    };
}

// ========================================
// APPLY TRANSLATIONS
// ========================================
function setLanguage(language, translations) {
    const selectedTranslations = translations[language];

    // Update navigation
    updateNavigation(selectedTranslations);
    
    // Update filter buttons
    updateFilterButtons(selectedTranslations);
    
    // Update headings
    updateHeadings(selectedTranslations);
    
    // Update footer
    updateFooter(selectedTranslations);
    
    // Update special elements
    updateSpecialElements(selectedTranslations);
}

// ========================================
// UPDATE FUNCTIONS
// ========================================
function updateNavigation(t) {
    const navElements = {
        navHome: document.getElementById("navHome"),
        navService: document.getElementById("navService"),
        navReferences: document.getElementById("navReferences"),
        navPrice: document.getElementById("navPrice"),
        navContact: document.getElementById("navContact"),
        referencesH1: document.getElementById("referencesH1")
    };

    Object.entries(navElements).forEach(([key, element]) => {
        if (element && t[key]) {
            element.textContent = t[key];
        }
    });
}

function updateFilterButtons(t) {
    const filterElements = {
        filterAll: document.getElementById("filterAll"),
        filterRenovation: document.getElementById("filterRenovation"),
        filterPainting: document.getElementById("filterPainting"),
        filterWallpaper: document.getElementById("filterWallpaper"),
        filterDemolition: document.getElementById("filterDemolition"),
        filterPlasterboard: document.getElementById("filterPlasterboard"),
        filterTiling: document.getElementById("filterTiling"),
        filterFloorLeveling: document.getElementById("filterFloorLeveling"),
        filterExteriorPlaster: document.getElementById("filterExteriorPlaster"),
        filterExteriorPainting: document.getElementById("filterExteriorPainting"),
        filterRenovationElectricity: document.getElementById("filterRenovationElectricity"),
        filterWallPlaster: document.getElementById("filterWallPlaster")
    };

    Object.entries(filterElements).forEach(([key, element]) => {
        if (element && t[key]) {
            element.textContent = t[key];
        }
    });
}

function updateHeadings(t) {
    const headingIds = [
        'renovationApartment1BeforeTitle',
        'renovationApartment1AfterTitle',
        'renovationApartment2BeforeTitle',
        'renovationApartment2DuringTitle',
        'renovationApartment2AfterTitle',
        'paintingH1',
        'wallH1',
        'demolitionAfterTitle',
        'demolitionFinalTitle',
        'plasterboardBeforeTitle',
        'plasterboardAfterTitle',
        'tilingTitle',
        'floorLevelingDuringTitle',
        'floorLevelingAfterTitle',
        'exteriorPlasterBeforeTitle',
        'exteriorPlasterAfterTitle',
        'renovationElectricityTitle',
        'wallPlasterBeforeTitle',
        'wallPlasterDuringTitle',
        'wallPlasterAfterTitle',
        'exteriorPaintingBeforeTitle',
        'exteriorPaintingDuringTitle',
        'exteriorPaintingAfterTitle'
    ];

    headingIds.forEach(id => {
        const element = document.getElementById(id);
        if (element && t[id]) {
            element.textContent = t[id];
        }
    });
}

function updateFooter(t) {
    const footerP1 = document.getElementById("footerP1");
    const footerP2 = document.getElementById("footerP2");
    const footerImprint = document.getElementById("footerImprint");

    if (footerP1) footerP1.textContent = t.footerP1;
    if (footerP2) footerP2.textContent = t.footerP2;
    if (footerImprint) footerImprint.textContent = t.footerImprint;
}

function updateSpecialElements(t) {
    const navBtn = document.getElementById("navBtn");
    const themeSwitcher = document.getElementById("themeSwitcher");
    const scroll = document.getElementById("scroll");

    if (navBtn) {
        navBtn.innerHTML = `<i class='bx bx-phone'></i>${t.navBtn}`;
    }

    if (themeSwitcher) {
        themeSwitcher.setAttribute("title", t.themeSwitcher);
    }

    if (scroll) {
        scroll.setAttribute("title", t.scroll);
    }
}