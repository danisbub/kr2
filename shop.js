// ==========================================================
// Магазин: читаем список маек из файла data/products.json,
// для каждой майки создаём одинаковый блок (карточку)
// и считаем итоговую сумму заказа.
// ==========================================================

var shopGrid = document.getElementById("shop-grid");
var totalBox = document.getElementById("total");
var products = [];

// Исправляем количество: только целое число от 0 до 10
function fixValue(input) {
    if (input.value === "") {
        return;                      // поле пустое, пока человек вводит число
    }
    var n = Math.floor(Number(input.value));
    if (isNaN(n) || n < 0) {
        n = 0;                       // отрицательное число заменяем нулём
    }
    if (n > 10) {
        n = 10;                      // не больше 10 штук
    }
    input.value = n;
}

// Пересчёт суммы: цена каждой майки умножается на заказанное количество
function recalc() {
    var inputs = shopGrid.getElementsByTagName("input");
    var sum = 0;
    for (var i = 0; i < inputs.length; i++) {
        fixValue(inputs[i]);
        sum += products[i].price * Number(inputs[i].value);   // пустое поле считается как 0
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
            inputs[j].addEventListener("change", function (event) {
                if (event.target.value === "") {
                    event.target.value = 0;      // пустое поле после ввода становится нулём
                }
                recalc();
            });
        }
        recalc();

        // перед отправкой заказа ещё раз приводим все значения в порядок
        document.getElementById("shop-form").addEventListener("submit", function () {
            for (var k = 0; k < inputs.length; k++) {
                if (inputs[k].value === "") {
                    inputs[k].value = 0;
                }
                fixValue(inputs[k]);
            }
        });
    })
    .catch(function () {
        shopGrid.innerHTML = '<p class="error">Не удалось загрузить список маек. ' +
            'Откройте сайт через интернет (GitHub Pages) или через локальный сервер.</p>';
    });
