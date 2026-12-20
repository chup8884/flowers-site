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
