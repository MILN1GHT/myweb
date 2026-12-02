document.addEventListener('DOMContentLoaded', () => {

    const showMoreBtn = document.querySelector('#showMore');
    const moreText = document.querySelector('#moreText');

    if (showMoreBtn && moreText) {
        showMoreBtn.addEventListener('click', () => {
            // Переключаем класс d-none (скрыть/показать)
            moreText.classList.toggle('d-none');
            
            // Меняем текст на кнопке в зависимости от состояния
            if (moreText.classList.contains('d-none')) {
                showMoreBtn.textContent = 'Подробнее';
            } else {
                showMoreBtn.textContent = 'Скрыть';
            }
        });
    }


    const contactForm = document.querySelector('#contactForm');
    const formMessage = document.querySelector('#formMessage');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Отменяем перезагрузку страницы

            // Получаем значения полей и убираем пробелы по краям
            const name = document.querySelector('#name').value.trim();
            const email = document.querySelector('#email').value.trim();
            const comment = document.querySelector('#comment').value.trim();

            // Проверка: поля не пустые и в email есть @
            if (!name || !email.includes('@') || !comment) {
                formMessage.textContent = 'Заполни все поля и проверь email';
                formMessage.className = 'text-danger'; // Красный цвет
                return;
            }

            // Если проверка пройдена
            formMessage.textContent = 'Спасибо, ' + name + '!';
            formMessage.className = 'text-success'; // Зелёный цвет
            contactForm.reset(); // Очищаем форму
        });
    }

    const projectsList = document.querySelector('#projects');

    if (projectsList) {
        // ВАЖНО: путь должен совпадать с тем, куда ты положил JSON
        // Если файл лежит в папке data, путь './data/projects.json'
        fetch('./data/projects.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Ошибка сети: ' + response.status);
                }
                return response.json();
            })
            .then(projects => {
                // Рендерим карточки из полученных данных
                projectsList.innerHTML = projects.map(project => `
                    <article class="card p-3">
                        <h3>${project.title}</h3>
                        <p>${project.tech}</p>
                    </article>
                `).join('');
            })
            .catch(error => {
                console.error('Ошибка загрузки:', error);
                projectsList.innerHTML = '<p class="text-danger">Не удалось загрузить проекты. Проверьте, запущен ли Live Server.</p>';
            });
    }
});