const fioRegex = /^[А-ЯЁA-Z][а-яёa-z]+\s[А-ЯЁA-Z][а-яёa-z]+(\s[А-ЯЁA-Z][а-яёa-z]+)?$/;
const phoneRegex = /^(\+996|\+7|0)[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{3}$|^(\+996|\+7|0)[\s-]?\(?\d{3}\)?[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}$/;
const emailRegex = /^[\w.-]+@[\w.-]+\.[a-z]{2,6}$/i;

const form = document.getElementById('register-form');

const fioInput = document.getElementById('fio');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');

const fioError = document.getElementById('fio-error');
const phoneError = document.getElementById('phone-error');
const emailError = document.getElementById('email-error');

function setError(input, errorSpan, message) {
    errorSpan.textContent = message;
    input.style.borderColor = '#ff4d4d';
}

function setSuccess(input, errorSpan) {
    errorSpan.textContent = '';
    input.style.borderColor = '#28a745';
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const fioValue = fioInput.value.trim();
    const phoneValue = phoneInput.value.trim();
    const emailValue = emailInput.value.trim();

    let isValid = true;

    if (!fioRegex.test(fioValue)) {
        setError(fioInput, fioError, '[ОШИБКА] ФИО должно содержать 2 или 3 слова (например, Иванов Иван Иванович)');
        isValid = false;
    } else {
        setSuccess(fioInput, fioError);
    }

    if (!phoneRegex.test(phoneValue)) {
        setError(phoneInput, phoneError, '[ОШИБКА] Номер телефона должен быть в формате +996 555 123 456');
        isValid = false;
    } else {
        setSuccess(phoneInput, phoneError);
    }

    if (!emailRegex.test(emailValue)) {
        setError(emailInput, emailError, '[ОШИБКА] Email должен содержать символы @ и домен (например, ghost@taskforce141.net)');
        isValid = false;
    } else {
        setSuccess(emailInput, emailError);
    }

    if (!isValid) {
        return;
    }

    // Все поля правильные - открываем модальное окно успеха
    window.location.hash = 'reg-success';

    // Формы и цвета формочек
    form.reset();
    fioInput.style.borderColor = '';
    phoneInput.style.borderColor = '';
    emailInput.style.borderColor = '';
    fioError.textContent = '';
    phoneError.textContent = '';
    emailError.textContent = '';
});
