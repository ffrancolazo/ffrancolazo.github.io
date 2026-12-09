const toggleButton = document.getElementById('theme-toggle');
const toggleLanguageButton = document.getElementById('language-toggle');

const currentTheme = localStorage.getItem("theme");
const currentLanguage = localStorage.getItem("lang");


if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark-theme');
    toggleButton.textContent = "light";
} else {
    toggleButton.textContent = "dark";
}

if (currentLanguage === 'en') {
    document.documentElement.classList.add('lang-en');
    // toggleButton.textContent = "light";
} else {
    // toggleButton.textContent = "dark";
}

toggleButton.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark-theme");

    if (document.documentElement.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        toggleButton.textContent = "light";
    } else {
        localStorage.setItem("theme", "light");
        toggleButton.textContent = "dark";
    }
});

toggleLanguageButton.addEventListener("click", () => {
    document.documentElement.classList.toggle("lang-en");

    
});