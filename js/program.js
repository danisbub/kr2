// ==========================================================
// Страница «Я и моя образовательная программа».
// Все данные читаем из файла data/program.json.
// ==========================================================

// Карточка человека (студент, руководитель, менеджер)
function personCard(person) {
    var html = '<img src="' + person.photo + '" alt="' + person.fio + '">';
    html += '<p class="role">' + person.role + '</p>';
    html += '<h3>' + person.fio + '</h3>';
    html += '<p>' + person.text + '</p>';
    html += '<p><a href="mailto:' + person.email + '">' + person.email + '</a></p>';
    html += '<div class="buttons">';
    for (var i = 0; i < person.links.length; i++) {
        html += '<a class="btn" href="' + person.links[i].url + '" target="_blank">' + person.links[i].title + '</a>';
    }
    html += '</div>';

    var card = document.createElement("div");
    card.className = "person";
    card.innerHTML = html;
    return card;
}

fetch("data/program.json")
    .then(function (answer) {
        return answer.json();
    })
    .then(function (data) {
        // --- описание образовательной программы ---
        var program = data.program;
        var html = '<h3>' + program.name + '</h3>';
        for (var i = 0; i < program.description.length; i++) {
            html += '<p>' + program.description[i] + '</p>';
        }
        html += '<dl class="facts">';
        for (var j = 0; j < program.facts.length; j++) {
            html += '<dt>' + program.facts[j].label + '</dt><dd>' + program.facts[j].value + '</dd>';
        }
        html += '</dl>';
        html += '<a class="btn btn-light" href="' + program.site + '" target="_blank">Сайт образовательной программы</a>';
        document.getElementById("program-box").innerHTML = html;

        // --- студент, руководитель, менеджер ---
        document.getElementById("student-box").appendChild(personCard(data.student));
        document.getElementById("head-box").appendChild(personCard(data.head));
        document.getElementById("manager-box").appendChild(personCard(data.manager));
    })
    .catch(function () {
        document.getElementById("program-box").innerHTML = '<p class="error">Не удалось загрузить данные. ' +
            'Откройте сайт через интернет (GitHub Pages) или через локальный сервер.</p>';
    });
