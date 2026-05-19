// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const mobileToggle = document.querySelector('.mobile-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-close');
mobileToggle?.addEventListener('click', () => mobileMenu.classList.add('active'));
mobileClose?.addEventListener('click', () => mobileMenu.classList.remove('active'));
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('active'));
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== ANIMATED COUNTERS =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
const counterEls = document.querySelectorAll('[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterObserver.observe(el));

// ===== TESTIMONIALS SLIDER =====
const track = document.querySelector('.testimonials-track');
const prevBtn = document.querySelector('.test-prev');
const nextBtn = document.querySelector('.test-next');
let testIndex = 0;
function getVisibleCards() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}
function updateSlider() {
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  const visible = getVisibleCards();
  const maxIndex = Math.max(0, cards.length - visible);
  testIndex = Math.min(testIndex, maxIndex);
  const gap = 24;
  const cardWidth = (track.parentElement.offsetWidth - gap * (visible - 1)) / visible;
  track.style.transform = `translateX(-${testIndex * (cardWidth + gap)}px)`;
}
prevBtn?.addEventListener('click', () => { testIndex = Math.max(0, testIndex - 1); updateSlider(); });
nextBtn?.addEventListener('click', () => {
  const cards = track?.querySelectorAll('.testimonial-card');
  const visible = getVisibleCards();
  const maxIndex = Math.max(0, cards.length - visible);
  testIndex = Math.min(maxIndex, testIndex + 1);
  updateSlider();
});
window.addEventListener('resize', updateSlider);
updateSlider();

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');
    // Close all
    document.querySelectorAll('.faq-item').forEach(fi => {
      fi.classList.remove('active');
      fi.querySelector('.faq-answer').style.maxHeight = '0';
    });
    // Open clicked if wasn't active
    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== HERO TYPING EFFECT =====
const heroTitle = document.querySelector('.typing-text');
if (heroTitle) {
  const words = ['Confident', 'Beautiful', 'Perfect', 'Radiant'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  function typeEffect() {
    const current = words[wordIndex];
    if (isDeleting) {
      heroTitle.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      heroTitle.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }
    if (!isDeleting && charIndex === current.length) {
      setTimeout(() => { isDeleting = true; typeEffect(); }, 1500);
      return;
    }
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
  typeEffect();
}

// ===== PAGE LOADED =====
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
