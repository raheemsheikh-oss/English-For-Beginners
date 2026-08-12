// ==========================================
// GLOBAL DARK MODE
// Works on every page
// ==========================================

(function () {
    const STORAGE_KEY = "englishBeginnersTheme";

    function applyTheme(theme) {
        document.body.classList.toggle("dark-mode", theme === "dark");
    }

    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
        applyTheme(savedTheme);
    }

    function createToggle() {
        if (document.querySelector(".theme-toggle")) return;

        const navbar = document.querySelector(".navbar");
        if (!navbar) return;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";
        button.setAttribute("aria-label", "Toggle dark mode");
        button.setAttribute("title", "Toggle dark mode");

        const isDark = document.body.classList.contains("dark-mode");
        button.textContent = isDark ? "☀️" : "🌙";

        button.addEventListener("click", function () {
            const dark = !document.body.classList.contains("dark-mode");
            applyTheme(dark ? "dark" : "light");
            localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
            button.textContent = dark ? "☀️" : "🌙";
        });

        const startButton = navbar.querySelector(".btn");
        if (startButton) {
            navbar.insertBefore(button, startButton);
        } else {
            navbar.appendChild(button);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", createToggle);
    } else {
        createToggle();
    }
})();
