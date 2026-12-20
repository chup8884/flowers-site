// ---------- бургер-меню ----------
const burger = document.querySelector('#burger');
const nav = document.querySelector('#nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
});

// закрываем меню после перехода по ссылке
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('nav--open'));
});

// ---------- аккордеон ----------
const questions = document.querySelectorAll('.faq__question');

questions.forEach(question => {
    question.addEventListener('click', () => {
        question.nextElementSibling.classList.toggle('faq__answer--open');
    });
});
// ---------- форма заявки ----------
const form = document.querySelector('#request-form');
const message = document.querySelector('#form-message');

form.addEventListener('submit', (event) => {
    event.preventDefault(); // чтобы страница не перезагружалась

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const occasion = form.elements.occasion.value.trim();

    // Простая проверка полей
    if (name.length < 2) {
        message.textContent = 'Имя должно содержать минимум 2 символа';
        message.style.color = 'red';
        return;
    }

    const at = email.indexOf('@');
    const dot = email.lastIndexOf('.');
    if (at < 1 || dot < at + 2 || dot === email.length - 1) {
        message.textContent = 'Введите корректный e-mail';
        message.style.color = 'red';
        return;
    }

    if (occasion.length < 3) {
        message.textContent = 'Опишите повод: минимум 3 символа';
        message.style.color = 'red';
        return;
    }

    // Сохраняем в localStorage
    const request = {
        name: name,
        email: email,
        occasion: occasion,
        date: new Date().toLocaleString()
    };
    localStorage.setItem('request', JSON.stringify(request));

    message.textContent = 'Заявка сохранена! Мы свяжемся с вами.';
    message.style.color = '#ca4ade';
    form.reset();
});
// ---------- переключатель темы ----------
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Проверяем, какая тема сохранена с прошлого раза
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-theme');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');

    if (body.classList.contains('light-theme')) {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '☀️';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '🌙';
    }
});
