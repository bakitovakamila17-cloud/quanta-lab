
// QUANTA LAB — основные функции сайта

// Подсветка активной ссылки в меню
document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname;

    document.querySelectorAll("nav a").forEach(link => {
        const linkPage = new URL(link.href).pathname;

        if (linkPage === currentPage) {
            link.style.color = "#38e879";
        }
    });
});

// Плавная прокрутка к разделам
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
