const form = document.querySelector('.surveyForm');
const rating = document.querySelector('.rating');
const ratingValue = document.querySelector('.ratingValue');
const nameError = document.querySelector('.nameError');
const emailError = document.querySelector('.emailError');
const result = document.querySelector('.result');

const dict = {
    required: val => val.trim().length > 0,
    email: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
};

const validators = [
    {
        field: 'userName',
        checkers: ['required'],
        errorElement: nameError,
        error: 'Введите имя пользователя!'
    },
    {
        field: 'userEmail',
        checkers: ['required', 'email'],
        errorElement: emailError,
        error: 'Введите корректный Email!'
    }
];

const info = {
    userName: 'Имя пользователя',
    userEmail: 'Email',
    gender: 'Пол',
    rating: 'Оценка сервиса',
    interest: 'Интересы',
    comments: 'Дополнительные комментарии'
};

rating.addEventListener('input', () => {
    ratingValue.textContent = rating.value;
});

form.addEventListener('submit', event => {
    event.preventDefault();

    validators.forEach(rule => {
        rule.errorElement.textContent = '';
    });

    const formData = new FormData(event.target);
    const objData = Object.fromEntries(formData.entries());

    for (const rule of validators) {
        const value = objData[rule.field] ?? '';
        const isValid = rule.checkers.every(checkerName => dict[checkerName](value));

        if (!isValid) {
            rule.errorElement.textContent = rule.error;
            return;
        }
    }

    const interests = formData.getAll('interest');
    const summaryData = {
        ...objData,
        userName: objData.userName.trim(),
        userEmail: objData.userEmail.trim(),
        gender: objData.gender || 'Не указан',
        interest: interests.length ? interests.join(', ') : 'Не выбраны',
        comments: objData.comments.trim() || 'Нет'
    };

    result.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = 'Результаты опроса';
    result.append(title);

    Object.entries(info).forEach(([key, label]) => {
        const item = document.createElement('p');
        item.textContent = `${label}: ${summaryData[key] ?? 'Не указано'}`;
        result.append(item);
    });
});
