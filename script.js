// script.js
const alertButton = document.getElementById('contact-alert');
const modeToggle = document.getElementById('mode-toggle');
const scrollLinks = document.querySelectorAll('a[href^="#"]');

alertButton.addEventListener('click', () => {
  alert('Thank you for visiting A. GANESH RAJU\'s portfolio! Let\'s create something amazing together.');
});

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  modeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});

scrollLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const section = document.querySelector(link.getAttribute('href'));
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate-on-scroll').forEach((element) => {
  observer.observe(element);
});
