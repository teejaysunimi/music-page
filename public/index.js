const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');


burger.addEventListener('click', () => {
    menu.classList.toggle("hidden")
    burger.classList.toggle("bg-white")
});