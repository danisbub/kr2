// ==========================================================
// Общий скрипт для всех страниц:
// 1) строит шапку с меню (одно меню на все страницы),
// 2) выделяет ссылку на текущую страницу,
// 3) открывает и закрывает меню на смартфоне,
// 4) строит подвал.
// ==========================================================

// Список страниц сайта. Чтобы добавить пункт меню, достаточно добавить строку сюда.
var pages = [
    { file: "index.html", title: "Главная" },
    { file: "gallery.html", title: "Галерея" },
    { file: "shop.html", title: "Магазин" },
    { file: "form.html", title: "Форма" },
    { file: "program.html", title: "Я и моя образовательная программа" }
];

// Узнаём имя текущего файла из адреса страницы
var currentFile = location.pathname.split("/").pop();
if (currentFile === "") {
    currentFile = "index.html";   // открыта главная без имени файла
}

// Собираем пункты меню
var menuItems = "";
for (var i = 0; i < pages.length; i++) {
    var activeClass = "";
    if (pages[i].file === currentFile) {
        activeClass = ' class="active" aria-current="page"';   // текущая страница
    }
    menuItems += '<li><a href="' + pages[i].file + '"' + activeClass + '>' + pages[i].title + '</a></li>';
}

// Вставляем шапку
var header = document.getElementById("site-header");
header.innerHTML =
    '<div class="header-inner">' +
        '<a class="brand" href="index.html">' +
            '<img src="images/logo.png" alt="Логотип команды">' +
            '<span>Северный ворон</span>' +
        '</a>' +
        '<button class="burger" id="burger" type="button" aria-label="Открыть меню" aria-expanded="false">☰</button>' +
        '<nav class="main-nav" id="main-nav" aria-label="Основное меню"><ul>' + menuItems + '</ul></nav>' +
    '</div>';

// Кнопка-бургер показывает и прячет меню
var burger = document.getElementById("burger");
var nav = document.getElementById("main-nav");
burger.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
});

// Вставляем подвал
var footer = document.getElementById("site-footer");
footer.innerHTML = 'Хоккейная Команда НИУ ВШЭ СПБ «Северный ворон», 2026 год';
