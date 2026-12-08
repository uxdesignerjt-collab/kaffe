//Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".mobilknapp");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function() {
    nav.classList.toggle("open");

    const isOpen =nav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});