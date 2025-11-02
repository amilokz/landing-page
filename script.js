/* script.js */

// Smooth scroll for navbar links
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
link.addEventListener('click', function(e){
e.preventDefault();
const targetId = this.getAttribute('href');
const targetSection = document.querySelector(targetId);
if (targetSection) {
targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});

// Optional: Sticky navbar on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
if (window.scrollY > 50) {
navbar.classList.add('sticky');
} else {
navbar.classList.remove('sticky');
}
});
