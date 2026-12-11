const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("miaou-monde-theme");

function setDarkMode(enabled) {
    document.body.classList.toggle("dark-mode", enabled);
    themeToggle.setAttribute("aria-pressed", String(enabled));
    themeToggle.textContent = enabled ? "Mode clair" : "Mode sombre";
}

setDarkMode(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
    const enabled = !document.body.classList.contains("dark-mode");
    localStorage.setItem("miaou-monde-theme", enabled ? "dark" : "light");
    setDarkMode(enabled);
});
