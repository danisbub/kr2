const programBox = document.getElementById('program-box');
function linkButton(link) {
    return `
        <a class="btn" href="${link.url}" target="_blank">${link.title}</a>
    `;
}
function personCard(person) {
    return `
        <div class="person">
            <img src="${person.photo}" alt="${person.fio}">
            <p class="role">${person.role}</p>
            <h3>${person.fio}</h3>
            <p>${person.text}</p>
            <p>
                <a href="mailto:${person.email}">${person.email}</a>
            </p>
            <div class="buttons">
                ${person.links.map(linkButton).join('')}
            </div>
        </div>
    `;
}
function paragraph(text) {
    return `<p>${text}</p>`;
}
function factRow(fact) {
    return `
        <dt>${fact.label}</dt>
        <dd>${fact.value}</dd>
    `;
}
function showProgram(data) {
    const program = data.program;

    programBox.innerHTML = `
        <h3>${program.name}</h3>
        ${program.description.map(paragraph).join('')}
        <dl class="facts">
            ${program.facts.map(factRow).join('')}
        </dl>
        <a class="btn btn-light" href="${program.site}" target="_blank">
            Сайт образовательной программы
        </a>
    `;

    document.getElementById('student-box').innerHTML = personCard(data.student);
    document.getElementById('head-box').innerHTML = personCard(data.head);
    document.getElementById('manager-box').innerHTML = personCard(data.manager);
}
function showError() {
    programBox.innerHTML = `
        <p class="error">
            Не удалось загрузить данные.
            Откройте сайт через интернет (GitHub Pages) или через локальный сервер.
        </p>
    `;
}

fetch('data/program.json')
    .then(response => response.json())
    .then(showProgram)
    .catch(showError);
