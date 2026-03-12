/* ============================================
   main.js — KaroPitch JavaScript
   ============================================ */

/* ─────────────────────────────────────────
   1. SCROLL REVEAL
   Adds .on class to .rv elements when visible
───────────────────────────────────────── */
const revealElements = document.querySelectorAll('.rv');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        revealObserver.unobserve(entry.target); // animate once
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ─────────────────────────────────────────
   2. ACTIVE NAV HIGHLIGHT
   Highlights nav link for current section
───────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links-row a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 100) {
      currentSection = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.style.color =
      link.getAttribute('href') === '#' + currentSection
        ? '#ffffff'
        : '';
  });
}, { passive: true });


/* ─────────────────────────────────────────
   3. MOBILE HAMBURGER MENU
───────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger?.contains(e.target) && !mobileMenu?.contains(e.target)) {
    hamburger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
  }
});

// Close mobile menu — called from HTML onclick
function closeMobileMenu() {
  hamburger?.classList.remove('open');
  mobileMenu?.classList.remove('open');
}


/* ─────────────────────────────────────────
   4. NAVBAR SCROLL SHADOW
   Adds shadow/border emphasis on scroll
───────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 2px 40px rgba(0,0,0,0.6)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });


/* ─────────────────────────────────────────
   5. SMOOTH SCROLL for anchor links
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
