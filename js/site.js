const page = location.pathname.split('/').pop() || 'index.html';

const pages = [
    { file: 'index.html', title: 'Главная' },
    { file: 'gallery.html', title: 'Галерея' },
    { file: 'shop.html', title: 'Магазин' },
    { file: 'form.html', title: 'Форма' },
    { file: 'program.html', title: 'Я и моя образовательная программа' }
];

// пункт меню
function menuItem(item) {
    let active = '';
    if (item.file === page) {
        active = 'class="active" aria-current="page"';
    }

    return `
        <li>
            <a href="${item.file}" ${active}>${item.title}</a>
        </li>
    `;
}

// шапка сайта
document.getElementById('site-header').innerHTML = `
    <div class="header-inner">
        <a class="brand" href="index.html">
            <img src="images/logo.png" alt="Логотип команды">
            <span>Северный ворон</span>
        </a>
        <button class="burger" id="burger" type="button"
            aria-label="Открыть меню" aria-expanded="false">☰</button>
        <nav class="main-nav" id="main-nav" aria-label="Основное меню">
            <ul>
                ${pages.map(menuItem).join('')}
            </ul>
        </nav>
    </div>
`;

// кнопка меню на телефоне
const burger = document.getElementById('burger');
const nav = document.getElementById('main-nav');

burger.onclick = function () {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
};

// подвал сайта
document.getElementById('site-footer').textContent =
    'Хоккейная Команда НИУ ВШЭ СПБ «Северный ворон», 2026 год';
