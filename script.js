/* ============================================
   FIROMSA ABDULJABER — Portfolio JavaScript
   ============================================ */

/* ---------- 1. HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // Animate the 3 bars into an X
  hamburger.classList.toggle('active');
});

// Close menu when a nav link is clicked (mobile UX)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

/* ---------- 2. NAVBAR SCROLL SHADOW ---------- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    navbar.style.borderBottomColor = '#222';
  } else {
    navbar.style.background = 'rgba(10, 10, 10, 0.85)';
    navbar.style.borderBottomColor = '#222';
  }
});

/* ---------- 3. ACTIVE NAV LINK ON SCROLL ---------- */
const sections   = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('.nav-links a');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px', // trigger when section is in middle of screen
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ---------- 4. SCROLL-TRIGGERED FADE-IN ANIMATIONS ---------- */
// Add .fade-in class to elements we want to animate
const animateTargets = document.querySelectorAll(
  '.skill-card, .project-card, .about-grid, .contact-item, .hero-content'
);

animateTargets.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target); // animate once only
    }
  });
}, { threshold: 0.15 });

animateTargets.forEach(el => fadeObserver.observe(el));

/* ---------- 5. TYPING EFFECT ON HERO TAGLINE ---------- */
const tagline  = document.querySelector('.hero-tagline');
const fullText = tagline.textContent.trim();
tagline.textContent = '';
tagline.style.minHeight = '3rem';

let charIndex = 0;

// Small delay so page loads first, then typing begins
setTimeout(() => {
  const typeInterval = setInterval(() => {
    tagline.textContent += fullText[charIndex];
    charIndex++;
    if (charIndex >= fullText.length) clearInterval(typeInterval);
  }, 28); // speed: ms per character
}, 700);

/* ---------- 6. SMOOTH SCROLL FOR ALL ANCHOR LINKS ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---------- 7. YEAR IN FOOTER ---------- */
const footerYear = document.querySelector('.footer strong');
if (footerYear) {
  const footer = document.querySelector('.footer p');
  footer.innerHTML = `Designed &amp; built by <strong>Firomsa Abduljaber</strong> · ${new Date().getFullYear()}`;
}

console.log('Portfolio loaded ✅ — Firomsa Abduljaber');