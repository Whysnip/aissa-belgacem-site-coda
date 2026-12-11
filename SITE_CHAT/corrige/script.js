const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("click", () => { menu.classList.toggle("ouverte"); burger.setAttribute("aria-expanded", menu.classList.contains("ouverte")); });
