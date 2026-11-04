/* =========================================================
   PORTFOLIO JAVASCRIPT
   Kristofer Gerard B. Bayon-on
========================================================= */

// =========================================================
// CUSTOM CURSOR
// =========================================================
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth follower via RAF
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover effect
document.querySelectorAll('a, button, .skill-card, .project-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hovered');
    cursorFollower.classList.add('hovered');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hovered');
    cursorFollower.classList.remove('hovered');
  });
});

// =========================================================
// PARTICLES CANVAS
// =========================================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#6c63ff', '#a855f7', '#22d3ee', '#f472b6'];

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
    };
  }

  for (let i = 0; i < 90; i++) particles.push(createParticle());

  function drawLine(a, b) {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > 150) return;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(108,99,255,${0.08 * (1 - dist / 150)})`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;

      for (let j = i + 1; j < particles.length; j++) drawLine(p, particles[j]);
    });
    requestAnimationFrame(loop);
  }
  loop();
})();

// =========================================================
// NAVBAR SCROLL EFFECT
// =========================================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// =========================================================
// HAMBURGER MENU
// =========================================================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// =========================================================
// ACTIVE NAV LINK (SCROLL SPY)
// =========================================================
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-link[data-section]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => observer.observe(s));

// =========================================================
// REVEAL ANIMATIONS ON SCROLL
// =========================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const delay    = siblings.indexOf(entry.target) * 80;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =========================================================
// TYPEWRITER EFFECT
// =========================================================
const typewriterEl = document.getElementById('typewriter');
const words = [
  'Backend Developer',
  'Database Engineer',
  'IT Student',
  'Problem Solver',
  'Systems Thinker',
];
let wordIdx  = 0;
let charIdx  = 0;
let deleting = false;
let pausing  = false;

function typeLoop() {
  const word    = words[wordIdx];
  const display = deleting
    ? word.substring(0, charIdx--)
    : word.substring(0, charIdx++);

  typewriterEl.textContent = display;

  let speed = deleting ? 55 : 95;

  if (!deleting && charIdx > word.length) {
    if (!pausing) { pausing = true; speed = 1800; }
    else          { pausing = false; deleting = true; }
  } else if (deleting && charIdx < 0) {
    deleting = false;
    wordIdx  = (wordIdx + 1) % words.length;
    charIdx  = 0;
    speed    = 400;
  }

  setTimeout(typeLoop, speed);
}
typeLoop();

// =========================================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// =========================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =========================================================
// SKILL CARD — TILT ON HOVER
// =========================================================
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) / (rect.width  / 2);
    const dy     = (e.clientY - cy) / (rect.height / 2);
    const tiltX  = dy * -6;
    const tiltY  = dx *  6;
    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// =========================================================
// HERO PARALLAX
// =========================================================
const glows = document.querySelectorAll('.hero-bg-glow');
document.addEventListener('mousemove', (e) => {
  const mx = (e.clientX / window.innerWidth  - 0.5) * 2;
  const my = (e.clientY / window.innerHeight - 0.5) * 2;
  glows.forEach((g, i) => {
    const factor = (i + 1) * 12;
    g.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
  });
});

// =========================================================
// STAT COUNTER ANIMATION
// =========================================================
function animateCount(el, target, duration = 1200) {
  let start    = 0;
  const startTime = performance.now();
  const suffix = el.textContent.replace(/[0-9]/g, '');

  function update(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(el => {
        const raw    = el.textContent;
        const num    = parseInt(raw);
        const suffix = raw.replace(/[0-9]/g, '');
        el.textContent = '0' + suffix;
        animateCount(el, num, 1200);
      });
      statsObserver.disconnect();
    }
  });
});
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// =========================================================
// PAGE LOADED — remove loading state if any
// =========================================================
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
