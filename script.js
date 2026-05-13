// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '70px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'rgba(5,8,16,0.97)';
  links.style.padding = '20px';
  links.style.gap = '20px';
  links.style.backdropFilter = 'blur(20px)';
});

// ===== TYPING EFFECT =====
const roles = ['Full Stack Developer', 'MERN Stack Dev', 'React Developer', 'Problem Solver', 'UI/UX Enthusiast'];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ===== PARTICLES =====
const particlesEl = document.getElementById('particles');
function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 4 + 2;
  p.style.cssText = `
    width:${size}px; height:${size}px;
    left:${Math.random() * 100}%;
    animation-duration:${Math.random() * 15 + 10}s;
    animation-delay:${Math.random() * -20}s;
    opacity:${Math.random() * 0.6 + 0.2};
    background: hsl(${Math.random() * 60 + 240}, 80%, 70%);
  `;
  particlesEl.appendChild(p);
}
for (let i = 0; i < 30; i++) createParticle();

// ===== SKILL BARS =====
const bars = document.querySelectorAll('.bar-fill');
const skillsSection = document.querySelector('.skills');
let barsAnimated = false;

function animateBars() {
  bars.forEach(bar => {
    bar.style.width = bar.dataset.pct + '%';
  });
  barsAnimated = true;
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .about-card, .project-card, .skill-category, .ach-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});

// Skill bars observer
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !barsAnimated) animateBars();
  });
}, { threshold: 0.3 });
if (skillsSection) skillObserver.observe(skillsSection);

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Sent! ✅';
    success.style.display = 'block';
    this.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message ✈️';
      btn.disabled = false;
      success.style.display = 'none';
    }, 3000);
  }, 1200);
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#fff' : '';
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, suffix='') {
  let start = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + suffix; clearInterval(timer); return; }
    el.textContent = (Number.isInteger(target) ? Math.floor(start) : start.toFixed(2)) + suffix;
  }, 16);
}

const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    setTimeout(() => {
      const stats = document.querySelectorAll('.stat-n');
      if (stats[0]) animateCounter(stats[0], 2, '+');
      if (stats[1]) animateCounter(stats[1], 8.09, '');
    }, 300);
    heroObserver.disconnect();
  }
}, { threshold: 0.5 });
const heroSection = document.querySelector('.hero');
if (heroSection) heroObserver.observe(heroSection);
