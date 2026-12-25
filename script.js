const btn = document.querySelector('.menu');
const nav = document.querySelector('.header nav');

btn.addEventListener('click', () => {
    nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});

document.querySelector('#year').textContent = new Date().getFullYear();
