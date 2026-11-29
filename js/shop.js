// ==========================================================
// Магазин: читаем список маек из файла data/products.json,
// для каждой майки создаём одинаковый блок (карточку)
// и считаем итоговую сумму заказа.
// ==========================================================

var shopGrid = document.getElementById("shop-grid");
var totalBox = document.getElementById("total");
var products = [];

// Пересчёт суммы: цена каждой майки умножается на заказанное количество
function recalc() {
    var inputs = shopGrid.getElementsByTagName("input");
    var sum = 0;
    for (var i = 0; i < inputs.length; i++) {
        sum += products[i].price * Number(inputs[i].value);
    }
    totalBox.innerText = sum.toLocaleString("ru-RU") + " ₽";
}

fetch("data/products.json")
    .then(function (answer) {
        return answer.json();
    })
    .then(function (list) {
        products = list;

        // повторяем один и тот же блок для каждой майки из файла
        for (var i = 0; i < products.length; i++) {
            var card = document.createElement("article");
            card.className = "card product";
            card.innerHTML =
                '<img src="' + products[i].image + '" alt="' + products[i].name + '" loading="lazy">' +
                '<div class="card-body">' +
                    '<h3>' + products[i].name + '</h3>' +
                    '<p>' + products[i].text + '</p>' +
                    '<p class="price">Цена ' + products[i].price + ' ₽</p>' +
                    '<label class="qty">Заказать ' +
                        '<input type="number" name="maika_' + products[i].id + '" value="0" min="0" max="10">' +
                    '</label>' +
                '</div>';
            shopGrid.appendChild(card);
        }

        // при любом изменении количества пересчитываем сумму
        var inputs = shopGrid.getElementsByTagName("input");
        for (var j = 0; j < inputs.length; j++) {
            inputs[j].addEventListener("input", recalc);
        }
        recalc();
    })
    .catch(function () {
        shopGrid.innerHTML = '<p class="error">Не удалось загрузить список маек. ' +
            'Откройте сайт через интернет (GitHub Pages) или через локальный сервер.</p>';
    });
