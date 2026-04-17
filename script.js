// Navbar effect on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');

  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.75)';
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.35)';
    navbar.style.boxShadow = 'none';
  }
});

// Reveal animation
const revealElements = document.querySelectorAll(
  '.section-header, .about-text, .about-card, .skill-card, .project-card, .contact-card'
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const revealTop = element.getBoundingClientRect().top;

    if (revealTop < windowHeight - 120) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Typing Effect
const words = [
  '3D Artist',
  'Environment Designer',
  'Unreal Creator',
  'Blender Artist'
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = '';
let currentLetters = '';

const typingText = document.querySelector('.typing-text');

function type() {
  if (wordIndex < words.length) {
    currentWord = words[wordIndex];
    currentLetters = currentWord.slice(0, letterIndex + 1);

    typingText.textContent = currentLetters;
    letterIndex++;

    if (letterIndex === currentWord.length) {
      setTimeout(() => {
        letterIndex = 0;
        wordIndex++;

        if (wordIndex === words.length) {
          wordIndex = 0;
        }
      }, 1500);
    }
  }
}

setInterval(type, 150);

// Progress Bar
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / scrollHeight) * 100;

  document.querySelector('.progress-bar').style.width = scrollPercent + '%';
});

// Mobile Menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
// Loader
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrapper');

  setTimeout(() => {
    loader.classList.add('hidden');
  }, 1200);
});

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  cursorOutline.style.left = `${posX}px`;
  cursorOutline.style.top = `${posY}px`;
});