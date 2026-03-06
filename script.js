// script.js

// Функция, вызываемая при нажатии на кнопку "создать"
function generate() {
    // Получаем значения из полей ввода
    const nameInput = document.getElementById('name');
    const roleSelect = document.getElementById('role');
    const outputDiv = document.getElementById('output');

    // Берём имя, убираем лишние пробелы
    let name = nameInput.value.trim();

    // Если имя не введено, используем нейтральное обращение
    if (name === '') {
        name = 'незнакомка';
    }

    // Формируем начало поздравления (всегда одинаковое)
    let greeting = `С 8 марта, ${name}! `;

    // В зависимости от выбранной роли добавляем текст
    if (roleSelect.value === 'мама') {
        // Тёплые слова для мамы
        greeting += 'Ты самая заботливая и любимая мамочка! Желаю тебе здоровья, счастья и весеннего настроения! Спасибо за всё! 💐';
    } else {
        // Для всех остальных вариантов (кирюша, бориска, хисмитулинка) — хоррор
        const horrorMessages = [
            'Ты обречён(а)! Добро пожаловать в мир кошмаров... Приготовься к встрече с темнотой.',
            'Скоро полночь, и твои страхи станут реальностью. Не оглядывайся...',
            'Ты думал(а), что это просто поздравление? Нет, это начало твоего кошмара. С 8 марта, жертва.',
            'За тобой уже вышли. Беги, пока можешь...',
            'Твои друзья исчезнут один за другим. С праздником!',
            'В этот день оживают не только цветы, но и древние ужасы. Ты следующий.'
        ];
        // Выбираем случайное сообщение
        const randomHorror = horrorMessages[Math.floor(Math.random() * horrorMessages.length)];
        greeting += randomHorror;
    }

    // Выводим текст в блок (используем textContent для безопасности)
    outputDiv.textContent = greeting;

    // Запускаем конфетти (если подключена библиотека canvas-confetti)
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#ff9a9e', '#fad0c4', '#a1c4fd', '#c2e9fb', '#ff6f91']
        });
    } else {
        // Если библиотека не загружена, просто сообщаем в консоли
        console.log('Хотели запустить конфетти, но библиотека не найдена. Подключите canvas-confetti для эффекта!');
    }
}

// Автоматический фокус на поле ввода при загрузке страницы
window.addEventListener('load', function() {
    document.getElementById('name').focus();
});