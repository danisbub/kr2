const grid = document.getElementById('shop-grid');
const totalBox = document.getElementById('total');
let products = [];

// карточка майки
function productCard(product) {
    return `
        <article class="card product">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="card-body">
                <h3>${product.name}</h3>
                <p>${product.text}</p>
                <p class="price">Цена ${product.price} ₽</p>
                <label class="qty">
                    Заказать
                    <input type="number" name="maika_${product.id}" value="0" min="0" max="10">
                </label>
            </div>
        </article>
    `;
}

// считаем сумму заказа
function countTotal() {
    let sum = 0;

    grid.querySelectorAll('input').forEach(function (input, index) {
        // не даём заказать меньше 0 или больше 10
        if (input.value < 0) {
            input.value = 0;
        }
        if (input.value > 10) {
            input.value = 10;
        }

        sum += products[index].price * Number(input.value);
    });

    totalBox.textContent = sum.toLocaleString('ru-RU') + ' ₽';
}

// показать все майки
function showShop(list) {
    products = list;
    grid.innerHTML = products.map(productCard).join('');

    grid.querySelectorAll('input').forEach(function (input) {
        input.oninput = countTotal;
    });

    countTotal();
}

// сообщение, если данные не загрузились
function showError() {
    grid.innerHTML = `
        <p class="error">
            Не удалось загрузить список маек.
            Откройте сайт через интернет (GitHub Pages) или через локальный сервер.
        </p>
    `;
}

fetch('data/products.json')
    .then(response => response.json())
    .then(showShop)
    .catch(showError);
