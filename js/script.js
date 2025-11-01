// ========================================
// DOM READY INITIALIZATION
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    initializeNavbar();
    initializeScrollButton();
    initializeLanguageSelector();
    initializeContactForm();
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
// LANGUAGE SELECTOR
// ========================================
function initializeLanguageSelector() {
    const languageSelect = document.getElementById("languageSelect");
    if (!languageSelect) return;

    const savedLanguage = localStorage.getItem("selectedLanguage") || "hu";

    if (!localStorage.getItem("selectedLanguage")) {
        localStorage.setItem("selectedLanguage", "hu");
    }

    languageSelect.value = savedLanguage;
    updateLanguage(savedLanguage);

    languageSelect.addEventListener("change", (e) => {
        const selectedLang = e.target.value;
        localStorage.setItem("selectedLanguage", selectedLang);
        updateLanguage(selectedLang);
    });
}

// ========================================
// CONTACT FORM
// ========================================
function initializeContactForm() {
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", Sendmail);
    }
}

// ========================================
// TRANSLATION DATA
// ========================================
const translations = {
    es: {
        nav: {
            home: "Acerca de nosotros",
            service: "Servicios",
            references: "Referencias",
            price: "Precios",
            contact: "Contacto",
            btn: "Solicitar presupuesto"
        },
        home: {
            h3: "50 Sombras De Habitaciones",
            h4: "¡Bienvenidos a nuestro sitio web!",
            p1: "Nuestro experimentado equipo está listo para hacer realidad sus ideas y ayudarle con la renovación o diseño de tu hogar u oficina.",
            p2: "¡El cliente siempre es lo primero con nosotros!",
            btn: "¡ESCRÍBANOS!"
        },
        service: {
            h1: "Nuestros servicios",
            h3: "¿Qué hace especiales nuestros servicios?",
            p1: "Nuestra experiencia y compromiso aseguran que el trabajo final cumpla con los más altos estándares de calidad. Con nosotros, la renovación es simple y sin estrés.",
            h2: "Nuestros servicios:",
            li: [
                "Demolición de tabiques",
                "Colocación de pladur",
                "Colocación de cerámica",
                "Nivelación de suelos",
                "Colocación de suelos de vinilo y laminado",
                "Enlucido",
                "Pintura",
                "Instalación eléctrica"
            ],
            p2: "Proporcionamos información detallada sobre nuestros servicios y ofrecemos soluciones personalizadas según sus necesidades.",
            btn: "Ver fotos"
        },
        price: {
            h1: "Precios",
            tableHeaders: ["Concepto de trabajo", "Costo de mano de obra"],
            sections: [
                "Trabajos de demolición",
                "Instalaciones eléctricas",
                "Pintura, barnizado, empapelado",
                "Pladur",
                "Revestimientos fríos",
                "Revestimientos cálidos"
            ],
            // Tabla sorok fordításai
            rows: {
                priceTd1: "Desplazamiento a más de 5 km",
                priceTd2: "Transporte de materiales (adquisición, depósito en zona de trabajo, transporte de escombros)",
                priceTd3: "Según consulta previa",
                priceTd4: "Demolición de revestimientos",
                priceTd5: "Demolición de tabique (hasta 6 cm de espesor): pladur/ladrillo/hormigón",
                priceTd6: "Instalación de nueva salida con accesorios",
                priceTd8: "Instalación de relé diferencial",
                priceTd10: "Instalación de interruptor automático",
                priceTd12: "Instalación de accesorios",
                priceTd14: "Instalación de cuadro de subdistribución",
                priceTd16: "Instalación de nuevo circuito eléctrico hasta 15 m de cable (aire acondicionado, lámpara con 1 interruptor, caldera, timbre, toma de corriente)",
                priceTd18: "Instalación de nuevo circuito eléctrico de más de 15 m de cable (interruptor, salida de aire acondicionado, lámpara)",
                priceTd20: "Instalación de nuevo circuito eléctrico con cable de más de 2,5 mm² de espesor, sin material (horno, cocina, equipos que requieren alta corriente)",
                priceTd22: "Actualización y reemplazo de circuito eléctrico antiguo con accesorios (cable de hasta 2,5 mm² de diámetro con material, instalación de 1 circuito de lámpara y 2 tomas de corriente por habitación)",
                priceTd24: "Raspado de pared (eliminación de capa anterior): pintura/masilla/hasta 2 capas de papel tapiz",
                priceTd26: "Fijación de pared",
                priceTd28: "Enlucido en 2 capas",
                priceTd30: "Enlucido en 3 capas",
                priceTd32: "Enlucido de pladur con vendaje de calidad Q2/Q3/Q4 con lijado mecánico",
                priceTd34: "Imprimación profunda",
                priceTd36: "Pintura de pared en 2 capas",
                priceTd38: "Formación de límite de color",
                priceTd40: "Protección de bordes",
                priceTd42: "Pegado de moldura decorativa con acrílico",
                priceTd44: "Pegado de roseta con acrílico",
                priceTd46: "Empapelado con papel tapiz de aserrín / papel tapiz vellón / papel tapiz de contacto / papel tapiz decorativo",
                priceTd48: "Pegado de cenefa de papel tapiz",
                priceTd50: "Barnizado de ventana nueva con imprimación por pulverización con compresor",
                priceTd52: "Barnizado de ventana antigua con lijado e imprimación por pulverización con compresor",
                priceTd54: "Barnizado de superficies de plástico / madera / metal con imprimación por pulverización con compresor",
                priceTd56: "Barnizado de tuberías de calefacción en 2 capas con imprimación",
                priceTd58: "Barnizado de barandilla y marco de puerta en 2 capas con imprimación",
                priceTd60: "Reparación de ranuras de hasta 0-5 cm de espesor / más de 5 cm de espesor",
                priceTd62: "Limpieza de superficies de paredes exteriores con equipo de alta presión",
                priceTd64: "Imprimación de superficies de paredes exteriores",
                priceTd66: "Pintura de pared exterior en 2 capas con pulverización, pincel, rodillo",
                priceTd68: "Pintura decorativa",
                priceTd69: "Según consulta previa",
                priceTd70: "Protección de ventanas",
                priceTd72: "Preparación de superficie con puente de adherencia",
                priceTd74: "Encajonado",
                priceTd76: "Construcción de tabique",
                priceTd78: "Construcción de falso techo",
                priceTd80: "Impermeabilización líquida",
                priceTd82: "Nivelación de suelo con autonivelante de base cemento con imprimación",
                priceTd84: "Colocación de baldosas",
                priceTd86: "Alicatado",
                priceTd88: "Protección de bordes",
                priceTd90: "Nivelación de suelo con autonivelante de base yeso con imprimación",
                priceTd92: "Colocación de suelo de vinilo (clic)",
                priceTd94: "Colocación de suelo de vinilo (adhesivo)",
                priceTd96: "Colocación de suelo laminado",
                priceTd98: "Colocación de zócalo",
                priceTd100: "Colocación de perfil de transición"
            },
            p1: "Nuestros precios son de carácter informativo y solo podemos proporcionar un presupuesto exacto después de una evaluación y consulta en el lugar. Los costos de mano de obra se refieren a la cantidad específica y a los procesos de trabajo específicos. Si durante el trabajo surgen problemas relacionados con la superficie, la calidad del material o el tratamiento previo de las áreas correspondientes, las reparaciones necesarias pueden implicar costos adicionales.",
            p2: "¡Contáctanos con confianza por <a href='tel:+36203475390'>teléfono</a> o por <a href='mailto:50sombras.dehabitaciones@gmail.com'>correo electrónico</a>."
        },
        contact: {
            h2: "Trabajemos juntos",
            p: "Contáctanos con confianza si tienes algún proyecto de renovación o construcción. Nuestro equipo está disponible para ti de forma flexible y centrada en el cliente.",
            phone: "Teléfono",
            address: "Dirección",
            address2: "Budapest, distrito 3, Hungría",
            formTitle: "¡ESCRÍBANOS!",
            placeholders: [
                "Nombre completo",
                "Email",
                "Número de teléfono",
                "Asunto",
                "Su mensaje"
            ],
            btn: "Enviar"
        },
        footer: {
            p1: "© 50 Sombras De Habitaciones. 2025",
            p2: "Todos los derechos reservados.",
            imprint: "Impresión"
        },
        alerts: {
            successTitle: "¡Envío exitoso del mensaje!",
            successText: "¡Gracias por su mensaje, pronto me pondré en contacto con usted!",
            errorTitle: "¡Ocurrió un error!",
            errorText: "Ocurrió un error al enviar el mensaje.",
            sending: "Enviando..."
        }
    },
    hu: {
        nav: {
            home: "Rólunk",
            service: "Szolgáltatások",
            references: "Referenciák",
            price: "Árak",
            contact: "Kapcsolat",
            btn: "Árajánlat kérése"
        },
        home: {
            h3: "A szoba 50 árnyalata",
            h4: "Üdvözöljük weboldalunkon!",
            p1: "Tapasztalt csapatunk készen áll arra, hogy megvalósítsa elképzeléseit és segítse az otthona vagy irodája felújításában vagy megtervezésében.",
            p2: "Nálunk az ügyfél mindig az első!",
            btn: "ÍRJON NEKÜNK!"
        },
        service: {
            h1: "Szolgáltatásaink",
            h3: "Mi teszi különlegessé szolgáltatásainkat?",
            p1: "Tapasztalatunk és elkötelezettségünk biztosítja, hogy a végeredmény a legmagasabb minőségi szabványoknak megfeleljen. Velünk a felújítás egyszerű és stresszentes.",
            h2: "Szolgáltatásaink:",
            li: [
                "Válaszfalak bontása",
                "Gipszkartonozás",
                "Burkolás",
                "Padló szintezés",
                "Vinyl, laminált padló fektetése",
                "Gelletelés",
                "Festés",
                "Villanyszerelés"
            ],
            p2: "Részletes tájékoztatást nyújtunk szolgáltatásainkról, és testreszabott megoldásokat kínálunk az Ön igényei szerint.",
            btn: "Fotók megtekintése"
        },
        price: {
            h1: "Árak",
            tableHeaders: ["Munkafolyamat", "Munkadíj"],
            sections: [
                "Bontás",
                "Villanyszerelés",
                "Szobafestés, mázolás, tapétázás",
                "Gipszkartonozás",
                "Hidegburkolás",
                "Melegburkolás"
            ],
            rows: {
                priceTd1: "Kiszállás 5 km felett",
                priceTd2: "Anyagmozgatás (anyagbeszerzés, munkaterületre depózása, sitt hordása)",
                priceTd3: "Előzetes egyeztetés alapján",
                priceTd4: "Burkolat bontás",
                priceTd5: "Válaszfal bontás (6 cm falvastagságig): gipszkarton/tégla/beton",
                priceTd6: "Új kiállás kialakítása szerelvényezéssel",
                priceTd8: "Fi-relé beszerelés",
                priceTd10: "Kismegszakító beszerelés",
                priceTd12: "Szerelvényezés",
                priceTd14: "Lakás alelosztó szekrény beszerelés",
                priceTd16: "Új villamossági kör kialakítása 15 m vezeték hosszig (klíma, lámpa 1 kapcsolóval, bojler, csengő, dugalj kiállás)",
                priceTd18: "Új villamossági kör kialakítása 15 m vezeték hossz felett (kapcsoló, klíma kiállás, lámpa)",
                priceTd20: "Új villamossági kör kialakítása 2,5 mm² vastagságú vezetéknél nagyobb vezetékezéssel, anyag nélkül (sütő, főzőlap, nagy áramerősséget igénylő gépekhez)",
                priceTd22: "Régi villamossági kör áthúzása, korszerűsítése, szerelvényezéssel (2,5 mm² átmérőjű vezetékig anyaggal, helységenként 1 lámpa- és 2 dugalj kör kialakításával)",
                priceTd24: "Falkaparás (előző réteg eltávolítása): festék/glett/2 réteg tapétáig",
                priceTd26: "Falfixálás",
                priceTd28: "Glettelés 2 rétegben",
                priceTd30: "Glettelés 3 rétegben",
                priceTd32: "Gipszkarton glettelése, bandázsolással Q2/Q3/Q4 minőségben gépi csiszolással",
                priceTd34: "Mélyalapozás",
                priceTd36: "Falfestés 2 rétegben",
                priceTd38: "Színhatárképzés",
                priceTd40: "Élvédőzés",
                priceTd42: "Díszléc ragasztása akrilozással",
                priceTd44: "Rozetta ragasztása akrilozással",
                priceTd46: "Tapétázás fűrészporos tapétával / vlies tapétával / kontakt tapétával / dekor tapéta",
                priceTd48: "Tapéta bordűr ragasztása",
                priceTd50: "Új nyílászáró mázolása, alapozással kompresszoros szórással",
                priceTd52: "Régi nyílászáró mázolása, csiszolással, alapozással kompresszoros szórással",
                priceTd54: "Műanyag / fa / fém felületek mázolása, alapozással kompresszoros szórással",
                priceTd56: "Fűtés csövek mázolása 2 rétegben, alapozással",
                priceTd58: "Korlát, ajtókeret mázolás 2 rétegben, alapozással",
                priceTd60: "Horonyjavítás 0-5 cm vastagságig / 5 cm-nél nagyobb vastagságig",
                priceTd62: "Kültéri falfelületek tisztítása magasnyomású géppel",
                priceTd64: "Kültéri falfelületek alapozása",
                priceTd66: "Kültéri falfestés 2 rétegben szórással, ecseteléssel, hengerrel",
                priceTd68: "Díszítő festés",
                priceTd69: "Előzetes egyeztetés alapján",
                priceTd70: "Nyílászárók takarása",
                priceTd72: "Tapadóhíddal felület előkészítés",
                priceTd74: "Eldobozolás",
                priceTd76: "Válaszfal építése",
                priceTd78: "Álmennyezet építése",
                priceTd80: "Folyékony fóliázás",
                priceTd82: "Padlószint kiegyenlítés cementes bázisú önterülővel, alapozással",
                priceTd84: "Járólap fektetés",
                priceTd86: "Csempézés",
                priceTd88: "Élvédőzés",
                priceTd90: "Padlószint kiegyenlítés gipszes bázisú önterülővel, alapozással",
                priceTd92: "Vinyl padló fektetés (klikkes)",
                priceTd94: "Vinyl padló fektetés (ragasztós)",
                priceTd96: "Laminált padló fektetés",
                priceTd98: "Szegőlécezés",
                priceTd100: "Padlóváltó fektetése"
            },
            p1: "Áraink tájékoztató jellegűek, pontos árajánlatot csak helyszíni felmérés és egyeztetés után tudunk adni. A munkadíjak összege az adott mennyiségű és adott munkafolyamatokra vonatkoznak, amennyiben a munkavégzés közben felmerül az adott felületeknek felületi, anyagminőségi, előkezelési hibái, úgy azok javítási munkái további anyagi vonzatokkal járhatnak.",
            p2: "Keressen minket bizalommal <a href='tel:+36203475390'>telefonon</a> vagy <a href='mailto:szobaotvenarnyalata@gmail.com'>emailen</a> keresztül."
        },
        contact: {
            h2: "Dolgozzunk együtt",
            p: "Keressen minket bizalommal, ha bármilyen felújítási vagy építési projektje van. Csapatunk rugalmasan és ügyfélközpontúan áll az Ön rendelkezésére.",
            phone: "Telefon",
            address: "Cím",
            address2: "Budapest 3. kerület, Magyarország",
            formTitle: "ÍRJON NEKÜNK!",
            placeholders: [
                "Teljes név",
                "Email",
                "Telefonszám",
                "Tárgy",
                "Az Ön üzenete"
            ],
            btn: "Küldés"
        },
        footer: {
            p1: "© A szoba 50 árnyalata. 2025",
            p2: "Minden jog fenntartva.",
            imprint: "Impresszum"
        },
        alerts: {
            successTitle: "Sikeres üzenetküldés!",
            successText: "Köszönjük üzenetét, hamarosan felveszem Önnel a kapcsolatot!",
            errorTitle: "Hiba történt!",
            errorText: "Hiba történt az üzenet küldése közben.",
            sending: "Küldés..."
        }
    }
};

// ========================================
// UPDATE LANGUAGE FUNCTION
// ========================================
function updateLanguage(language) {
    const t = translations[language] || translations["hu"];

    updateNavigation(t);
    updateHomeSection(t);
    updateServiceSection(t);
    updatePriceSection(t);
    updateContactSection(t);
    updateFooter(t);
    
    // Update select value
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect) {
        languageSelect.value = language;
    }
}

// ========================================
// SECTION UPDATE FUNCTIONS
// ========================================
function updateNavigation(t) {
    const navLinks = document.querySelectorAll(".navbar a");
    if (navLinks.length >= 5) {
        navLinks[0].textContent = t.nav.home;
        navLinks[1].textContent = t.nav.service;
        navLinks[2].textContent = t.nav.references;
        navLinks[3].textContent = t.nav.price;
        navLinks[4].textContent = t.nav.contact;
    }
    
    const navBtn = document.querySelector(".navbar .btn3");
    if (navBtn) {
        navBtn.innerHTML = `<i class='bx bx-phone'></i> ${t.nav.btn}`;
    }
}

function updateHomeSection(t) {
    const homeSection = document.querySelector(".home .content");
    if (!homeSection) return;

    const h3 = homeSection.querySelector("h3");
    const h4 = homeSection.querySelector("h4");
    const paragraphs = homeSection.querySelectorAll("p");
    const btn = homeSection.querySelector(".btn1");
    
    if (h3) h3.textContent = t.home.h3;
    if (h4) h4.textContent = t.home.h4;
    if (paragraphs[0]) paragraphs[0].textContent = t.home.p1;
    if (paragraphs[1]) paragraphs[1].textContent = t.home.p2;
    if (btn) btn.textContent = t.home.btn;
}

function updateServiceSection(t) {
    const serviceSection = document.querySelector(".service");
    if (!serviceSection) return;

    const heading = serviceSection.querySelector(".heading span");
    const content = serviceSection.querySelector(".content");
    
    if (heading) heading.textContent = t.service.h1;
    
    if (content) {
        const h3 = content.querySelector("h3");
        const h2 = content.querySelector("h2");
        const paragraphs = content.querySelectorAll("p");
        const listItems = content.querySelectorAll("ul li");
        const btn = content.querySelector(".btn2");
        
        if (h3) h3.textContent = t.service.h3;
        if (paragraphs[0]) paragraphs[0].textContent = t.service.p1;
        if (h2) h2.textContent = t.service.h2;
        
        listItems.forEach((li, index) => {
            if (t.service.li[index]) li.textContent = t.service.li[index];
        });
        
        if (paragraphs[1]) paragraphs[1].textContent = t.service.p2;
        if (btn) btn.textContent = t.service.btn;
    }
}

function updatePriceSection(t) {
    const priceSection = document.querySelector(".price");
    if (!priceSection) return;

    // Update heading
    const heading = priceSection.querySelector(".heading");
    if (heading) heading.textContent = t.price.h1;
    
    // Update table headers
    const tableHeaders = priceSection.querySelectorAll("th.priceHead");
    tableHeaders.forEach((th, index) => {
        if (t.price.tableHeaders[index]) {
            th.textContent = t.price.tableHeaders[index];
        }
    });
    
    // Update section headers (Bontás, Villanyszerelés, etc.)
    const sectionHeaders = priceSection.querySelectorAll("th.priceType");
    sectionHeaders.forEach((th, index) => {
        if (t.price.sections[index]) {
            th.textContent = t.price.sections[index];
        }
    });
    
    // Update all table rows with IDs
    Object.keys(t.price.rows).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = t.price.rows[id];
        }
    });
    
    // Update description paragraphs
    const priceContent = priceSection.querySelector(".content");
    if (priceContent) {
        const paragraphs = priceContent.querySelectorAll("p");
        if (paragraphs[0]) paragraphs[0].textContent = t.price.p1;
        if (paragraphs[1]) paragraphs[1].innerHTML = t.price.p2;
    }
}

function updateContactSection(t) {
    const contactSection = document.querySelector(".contact");
    if (!contactSection) return;

    const h2 = contactSection.querySelector("h2");
    const desc = contactSection.querySelector(".desc");
    
    if (h2) h2.innerHTML = t.contact.h2;
    if (desc) desc.textContent = t.contact.p;
    
    // Update contact details
    const details = contactSection.querySelectorAll(".contact-detail .detail p:first-child");
    if (details[0]) details[0].textContent = t.contact.phone;
    if (details[2]) details[2].textContent = t.contact.address;
    
    const address2 = document.getElementById("contactAddress2");
    if (address2) {
        address2.textContent = t.contact.address2;
    }
    
    // Update form
    const formHeading = contactSection.querySelector("form .heading");
    if (formHeading) formHeading.innerHTML = t.contact.formTitle;
    
    const inputs = contactSection.querySelectorAll("input, textarea");
    inputs.forEach((input, index) => {
        if (t.contact.placeholders[index] && input.placeholder) {
            input.placeholder = t.contact.placeholders[index];
        }
    });
    
    const submitBtn = contactSection.querySelector("button[type='submit']");
    if (submitBtn) submitBtn.textContent = t.contact.btn;
}

function updateFooter(t) {
    const footer = document.querySelector(".footer .footer-content");
    if (!footer) return;

    const paragraphs = footer.querySelectorAll("p");
    const imprintLink = footer.querySelector(".imprint-link");
    
    if (paragraphs[0]) paragraphs[0].textContent = t.footer.p1;
    if (paragraphs[1]) paragraphs[1].textContent = t.footer.p2;
    if (imprintLink) imprintLink.textContent = t.footer.imprint;
}

// ========================================
// EMAIL SENDING FUNCTION
// ========================================
function Sendmail(event) {
    event.preventDefault();

    const form = event.target;
    let params = {
        form_name: form.querySelector("input[name='form_name']").value,
        "input-email": form.querySelector("input[name='input-email']").value,
        "input-phone": form.querySelector("input[name='input-phone']").value,
        "input-subject": form.querySelector("input[name='input-subject']").value,
        "input-text": form.querySelector("textarea[name='input-text']").value,
    };

    const selectedLanguage = localStorage.getItem("selectedLanguage") || "hu";
    const t = translations[selectedLanguage].alerts;

    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.innerHTML = t.sending;
    submitButton.style.background = "transparent";
    submitButton.style.color = "var(--main-color)";
    submitButton.style.boxShadow = "none";

    fetch("./send-email/send-email.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success) {
                Swal.fire({
                    title: t.successTitle,
                    text: t.successText,
                    icon: "success",
                    confirmButtonText: "OK",
                }).then(() => {
                    location.reload();
                });
            } else {
                Swal.fire({
                    title: t.errorTitle,
                    text: t.errorText,
                    icon: "error",
                    confirmButtonText: "OK",
                });
            }
        })
        .catch((error) => {
            console.error("Hálózati hiba:", error);
            Swal.fire({
                title: "Hálózati hiba!",
                text: "Nem sikerült kapcsolatot létesíteni a szerverrel. Kérem vegye fel velünk a kapcsolatot emailben vagy telefonon",
                icon: "error",
                confirmButtonText: "OK",
            });
        })
        .finally(() => {
            submitButton.disabled = false;
            submitButton.innerHTML = translations[selectedLanguage].contact.btn;
            submitButton.style.background = "";
            submitButton.style.color = "";
            submitButton.style.boxShadow = "";
        });
}