// ==========================================================
// Галерея: читаем данные из файла data/gallery.json
// и для каждой записи создаём одинаковый блок (карточку).
// ==========================================================

var grid = document.getElementById("gallery-grid");
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightbox-img");

fetch("data/gallery.json")
    .then(function (answer) {
        return answer.json();
    })
    .then(function (photos) {
        // повторяем один и тот же блок для каждого фото из файла
        for (var i = 0; i < photos.length; i++) {
            var card = document.createElement("article");
            card.className = "card";
            card.innerHTML =
                '<img src="' + photos[i].file + '" alt="' + photos[i].title + '" loading="lazy">' +
                '<div class="card-body">' +
                    '<h3>' + photos[i].title + '</h3>' +
                    '<p>' + photos[i].text + '</p>' +
                '</div>';
            grid.appendChild(card);
        }

        // нажатие на фото открывает его крупнее
        var images = grid.getElementsByTagName("img");
        for (var j = 0; j < images.length; j++) {
            images[j].addEventListener("click", function (event) {
                lightboxImg.src = event.target.src;
                lightboxImg.alt = event.target.alt;
                lightbox.showModal();
            });
        }
    })
    .catch(function () {
        grid.innerHTML = '<p class="error">Не удалось загрузить данные галереи. ' +
            'Откройте сайт через интернет (GitHub Pages) или через локальный сервер.</p>';
    });

// нажатие на увеличенное фото закрывает окно
lightbox.addEventListener("click", function () {
    lightbox.close();
});
