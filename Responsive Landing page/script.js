const navbar = document.getElementById('navbar');
const links = document.querySelectorAll('.nav-links a');

function updateNavbarState() {
  const scrolled = window.scrollY > 50;
  navbar.classList.toggle('scrolled', scrolled);
}

updateNavbarState();
window.addEventListener('scroll', updateNavbarState);

links.forEach((link) => {
  link.addEventListener('mouseenter', () => {
    navbar.classList.add('hovered');
  });

  link.addEventListener('mouseleave', () => {
    navbar.classList.remove('hovered');
  });
});
