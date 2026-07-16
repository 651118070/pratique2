const menu = document.querySelector('.menu')
const navbar = document.querySelector('.navbar')

menu.addEventListener('click', () => {
  menu.classList.toggle('active')
  navbar.classList.toggle('translate-y-0')
  navbar.classList.toggle('-translate-y-full')
})