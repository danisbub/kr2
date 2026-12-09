const grid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const bigImage = document.getElementById('lightbox-img');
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
function openPhoto(event) {
    bigImage.src = event.target.src;
    bigImage.alt = event.target.alt;
    lightbox.showModal();
}
function showGallery(photos) {
    grid.innerHTML = photos.map(photoCard).join('');

    grid.querySelectorAll('img').forEach(function (img) {
        img.onclick = openPhoto;
    });
}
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
lightbox.onclick = function () {
    lightbox.close();
};
