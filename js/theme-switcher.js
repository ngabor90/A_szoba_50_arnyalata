const doc = document.getElementsByTagName("html")[0];
const light = document.getElementById("light");
const dark = document.getElementById("dark");

// Téma váltása
const themeSwitcher = theme => {
    if (theme === "light") {
        light.style.display = "none";
        dark.style.display = "block";
        doc.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        light.style.display = "block";
        dark.style.display = "none";
        doc.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Inicializálás: Betöltéskor állítsd be a témát és az ikonokat
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    themeSwitcher(savedTheme === "dark" ? "light" : "dark");
} else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    themeSwitcher(prefersDark ? "light" : "dark");
}

// Eseménykezelők hozzáadása
light.addEventListener("click", () => themeSwitcher("light"));
dark.addEventListener("click", () => themeSwitcher("dark"));
});