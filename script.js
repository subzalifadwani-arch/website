/* =============================================
   SUBZALI FADWANI — PERSONAL BRAND WEBSITE
   script.js
   ============================================= */

'use strict';

/* =============================================
   1. LOADING SCREEN
   ============================================= */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  // Allow loader animation to play (~2.3s), then fade out
  setTimeout(() => loader.classList.add('hidden'), 2300);
});

/* =============================================
   2. CUSTOM CURSOR
   ============================================= */
(function initCursor() {
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0;   // mouse target
  let rx = 0, ry = 0;   // ring current (lagged)

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  // Smooth-follow ring via rAF
  (function lerpRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerpRing);
  })();

  // Expand ring on interactive elements
  const interactives = 'a, button, .service-card, .flip-card, .tool-pill, .pillar, .t-dot, .t-btn, .social-link, select, input, textarea';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

/* =============================================
   3. NAVBAR — SCROLL BEHAVIOUR & ACTIVE LINKS
   ============================================= */
(function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu= document.getElementById('mobile-menu');
  if (!navbar) return;

  // Sticky style
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
    toggleScrollTopBtn();
  }, { passive: true });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open', isOpen);
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // Highlight active nav link
  const sections    = Array.from(document.querySelectorAll('section[id]'));
  const navAnchors  = document.querySelectorAll('.nav-links a, .mobile-menu a');
  function updateActiveLink() {
    const scrollY = window.scrollY + navbar.offsetHeight + 80;
    let current = '';
    sections.forEach(s => { if (scrollY >= s.offsetTop) current = s.id; });
    navAnchors.forEach(a => {
      a.classList.toggle('nav-active', a.getAttribute('href') === '#' + current);
    });
  }
  updateActiveLink();
})();

/* =============================================
   4. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar')?.offsetHeight || 0;
    window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
  });
});

/* =============================================
   5. PARTICLE BACKGROUND (HERO CANVAS)
   ============================================= */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); initPool(); }, { passive: true });

  // Mouse parallax
  let mx = canvas.width / 2, my = canvas.height / 2;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

  class Particle {
    constructor() { this.init(); }
    init() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r  = Math.random() * 1.8 + 0.4;
      this.alpha = Math.random() * 0.45 + 0.08;
      this.red   = Math.random() > 0.82;
    }
    update() {
      // Subtle mouse pull
      const dx = (mx - this.x) * 0.000025;
      const dy = (my - this.y) * 0.000025;
      this.vx += dx; this.vy += dy;
      this.vx *= 0.998; this.vy *= 0.998;
      this.x += this.vx;
      this.y += this.vy;
      // Wrap
      if (this.x < -10) this.x = canvas.width  + 10;
      if (this.x > canvas.width  + 10) this.x = -10;
      if (this.y < -10) this.y = canvas.height + 10;
      if (this.y > canvas.height + 10) this.y = -10;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle   = this.red ? '#cc0000' : '#ffffff';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  let pool = [];
  function initPool() {
    const density = (canvas.width * canvas.height) / 11000;
    const count   = Math.min(Math.floor(density), 140);
    pool = Array.from({ length: count }, () => new Particle());
  }
  initPool();

  // Draw connecting lines
  function drawLines() {
    const maxDist = 110;
    for (let i = 0; i < pool.length; i++) {
      for (let j = i + 1; j < pool.length; j++) {
        const dx   = pool[i].x - pool[j].x;
        const dy   = pool[i].y - pool[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const a = (1 - dist / maxDist) * 0.1;
          ctx.save();
          ctx.globalAlpha = a;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth   = 0.6;
          ctx.beginPath();
          ctx.moveTo(pool[i].x, pool[i].y);
          ctx.lineTo(pool[j].x, pool[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  (function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pool.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  })();
})();

/* =============================================
   6. ANIMATED COUNTERS
   ============================================= */
(function initCounters() {
  const grid = document.querySelector('.counters-grid');
  if (!grid) return;
  let done = false;

  function runCounters() {
    grid.querySelectorAll('.counter-num').forEach(el => {
      const target   = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const fps      = 60;
      const steps    = duration / (1000 / fps);
      const inc      = target / steps;
      let   current  = 0;

      const tick = setInterval(() => {
        current += inc;
        if (current >= target) {
          el.textContent = target;
          clearInterval(tick);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 1000 / fps);
    });
  }

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !done) {
      done = true;
      runCounters();
      obs.disconnect();
    }
  }, { threshold: 0.25 });
  obs.observe(grid);
})();

/* =============================================
   7. TESTIMONIAL CAROUSEL
   ============================================= */
(function initTestimonials() {
  const slides    = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dotsWrap  = document.getElementById('tDots');
  const prevBtn   = document.getElementById('tPrev');
  const nextBtn   = document.getElementById('tNext');
  if (!slides.length || !dotsWrap) return;

  let current   = 0;
  let autoTimer = null;

  // Build dots
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.classList.add('t-dot');
    if (i === 0) d.classList.add('active');
    d.addEventListener('click', () => { goTo(i); resetAuto(); });
    dotsWrap.appendChild(d);
  });

  function goTo(idx) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = ((idx % slides.length) + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
  }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() { autoTimer = setInterval(next, 5500); }
  function resetAuto()  { clearInterval(autoTimer); startAuto(); }

  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetAuto(); });

  // Touch/swipe
  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    let touchStartX = 0;
    slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend',   e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); resetAuto(); }
    });
  }

  startAuto();
  // Ensure first slide active
  slides[0].classList.add('active');
})();

/* =============================================
   8. FLIP CARD MOBILE EXPAND (tap to reveal)
   ============================================= */
(function initFlipCards() {
  // Only activate on touch / small screens
  const isTouchOrSmall = () => window.innerWidth <= 1024 || window.matchMedia('(hover: none)').matches;
  if (!isTouchOrSmall()) return;

  document.querySelectorAll('.flip-card').forEach(card => {
    // Add a tap hint label
    const front = card.querySelector('.flip-card-front');
    if (front) {
      const hint = document.createElement('p');
      hint.className    = 'tap-hint';
      hint.textContent  = 'Tap to see full breakdown';
      hint.style.cssText = 'font-size:0.72rem;color:#777;margin-top:14px;letter-spacing:.05em;';
      front.appendChild(hint);
    }
    card.addEventListener('click', () => card.classList.toggle('expanded'));
  });
})();

/* =============================================
   9. CONTACT FORM
   ============================================= */
(function initContactForm() {
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const success   = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const name    = document.getElementById('nameInput')?.value.trim();
    const email   = document.getElementById('emailInput')?.value.trim();
    const message = document.getElementById('messageInput')?.value.trim();
    if (!name || !email || !message) return;

    // Simulate sending
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled    = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent!';
      success.classList.add('show');
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        submitBtn.disabled  = false;
        submitBtn.style.opacity = '1';
        success.classList.remove('show');
      }, 4500);
    }, 1400);
  });
})();

/* =============================================
   10. SCROLL-TO-TOP BUTTON
   ============================================= */
(function initScrollTop() {
  // Inject button
  const btn = document.createElement('button');
  btn.id          = 'scrollTop';
  btn.title       = 'Back to top';
  btn.innerHTML   = '<i class="fa-solid fa-chevron-up"></i>';
  btn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(btn);

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Hover ring expand
  btn.addEventListener('mouseenter', () => document.querySelector('.cursor-ring')?.classList.add('hovered'));
  btn.addEventListener('mouseleave', () => document.querySelector('.cursor-ring')?.classList.remove('hovered'));
})();

function toggleScrollTopBtn() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 600);
}

/* =============================================
   11. AOS INIT
   ============================================= */
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration : 820,
    easing   : 'ease-out-cubic',
    once     : true,
    offset   : 90,
    delay    : 0,
  });
}

/* =============================================
   12. TOOLS TRACK — PAUSE ON HOVER (already in CSS,
       but ensure JS re-registers if pills are hovered
       via cursor ring expansion)
   ============================================= */
document.querySelectorAll('.tool-pill').forEach(pill => {
  pill.addEventListener('mouseenter', () => document.querySelector('.cursor-ring')?.classList.add('hovered'));
  pill.addEventListener('mouseleave', () => document.querySelector('.cursor-ring')?.classList.remove('hovered'));
});

/* =============================================
   13. SUBTLE HERO SCROLL PARALLAX
   ============================================= */
(function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroContent.style.transform = `translateY(${y * 0.25}px)`;
      heroContent.style.opacity   = 1 - y / (window.innerHeight * 0.75);
    }
  }, { passive: true });
})();

/* =============================================
   14. SERVICE CARD — TILT EFFECT (desktop only)
   ============================================= */
(function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const cx    = rect.left + rect.width  / 2;
      const cy    = rect.top  + rect.height / 2;
      const dx    = (e.clientX - cx) / (rect.width  / 2);
      const dy    = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-8px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();
