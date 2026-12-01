const grid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const bigImage = document.getElementById('lightbox-img');

// карточка с фотографией
function photoCard(photo) {
    return `
        <article class="card">
            <img src="${photo.file}" alt="${photo.title}" loading="lazy">
            <div class="card-body">
                <h3>${photo.title}</h3>
                <p>${photo.text}</p>
            </div>
        </article>
    `;
}

// открыть фото крупно
function openPhoto(event) {
    bigImage.src = event.target.src;
    bigImage.alt = event.target.alt;
    lightbox.showModal();
}

// показать все фотографии
function showGallery(photos) {
    grid.innerHTML = photos.map(photoCard).join('');

    grid.querySelectorAll('img').forEach(function (img) {
        img.onclick = openPhoto;
    });
}

// сообщение, если данные не загрузились
function showError() {
    grid.innerHTML = `
        <p class="error">
            Не удалось загрузить данные галереи.
            Откройте сайт через интернет (GitHub Pages) или через локальный сервер.
        </p>
    `;
}

fetch('data/gallery.json')
    .then(response => response.json())
    .then(showGallery)
    .catch(showError);

// закрыть фото по клику
lightbox.onclick = function () {
    lightbox.close();
};
