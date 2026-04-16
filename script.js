const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  heroImg.onerror = () => {
    heroImg.style.background = '#e2e8f0';
    heroImg.removeAttribute('src');
  };
}

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});
