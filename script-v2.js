/* ============================================================
   NAVIGATION — scroll + mobile
   ============================================================ */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 40
    ? 'rgba(0,0,0,0.97)'
    : 'rgba(0,0,0,0.85)';
});

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
}

/* ============================================================
   SMOOTH ANCHOR SCROLL with offset
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   FADE-IN ON SCROLL
   ============================================================ */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => fadeObserver.observe(el));

/* ============================================================
   PROOF BAR — animated count-up on scroll
   ============================================================ */
function animateCounter(el) {
  const target  = parseInt(el.dataset.target, 10);
  const suffix  = el.dataset.suffix || '';
  const duration = 1800;
  const start    = performance.now();

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value    = Math.floor(easeOut(progress) * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

const counterEls = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
counterEls.forEach(el => counterObserver.observe(el));

/* ============================================================
   PROOF BAR — stagger entrance animation
   ============================================================ */
const proofItems = document.querySelectorAll('.proof-item');
const proofObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      proofItems.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity    = '1';
          item.style.transform  = 'translateY(0)';
        }, i * 100);
      });
      proofObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

// Set initial state
proofItems.forEach(item => {
  item.style.opacity   = '0';
  item.style.transform = 'translateY(16px)';
  item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});
if (proofItems.length) proofObserver.observe(document.querySelector('.proof-bar'));

/* ============================================================
   PROCESS STEPS — click to expand
   ============================================================ */
const processSteps = document.querySelectorAll('.process-step');

processSteps.forEach(step => {
  step.addEventListener('click', () => {
    const isActive = step.classList.contains('active');

    // Collapse all
    processSteps.forEach(s => s.classList.remove('active'));

    // Expand clicked (unless it was already open)
    if (!isActive) step.classList.add('active');
  });
});

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = btn.classList.contains('open');

    document.querySelectorAll('.faq-q').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));

    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

/* ============================================================
   CASE STUDY CARD CAROUSEL
   ============================================================ */
(function () {
  const track   = document.getElementById('cccTrack');
  const prevBtn = document.getElementById('cccPrev');
  const nextBtn = document.getElementById('cccNext');
  const dots    = document.querySelectorAll('.ccc-dot');
  if (!track) return;

  const cards      = track.querySelectorAll('.ccc-card');
  const total      = cards.length;
  const perView    = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
  const maxIdx     = total - perView;
  let   current    = 0;
  let   autoTimer  = null;
  let   cardW      = 0;
  let   gap        = 24;

  function getCardWidth() {
    if (cards[0]) {
      const rect = cards[0].getBoundingClientRect();
      cardW = rect.width + gap;
    }
  }

  function goTo(idx) {
    getCardWidth();
    current = Math.max(0, Math.min(idx, maxIdx));
    track.style.transform = `translateX(-${current * cardW}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current >= maxIdx ? 0 : current + 1), 4500);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.idx); startAuto(); }));

  // Touch swipe
  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  }, { passive: true });

  // Pause on hover
  const outer = document.querySelector('.ccc-outer');
  if (outer) {
    outer.addEventListener('mouseenter', () => clearInterval(autoTimer));
    outer.addEventListener('mouseleave', startAuto);
  }

  // Init after layout
  window.addEventListener('load', () => { getCardWidth(); goTo(0); startAuto(); });
  window.addEventListener('resize', () => { getCardWidth(); goTo(0); });
})();

/* ============================================================
   TESTIMONIAL CAROUSEL
   ============================================================ */
(function () {
  const track   = document.getElementById('tcTrack');
  const prevBtn = document.getElementById('tcPrev');
  const nextBtn = document.getElementById('tcNext');
  const dots    = document.querySelectorAll('.tc-dot');
  if (!track) return;

  const slides    = track.querySelectorAll('.tc-slide');
  const total     = slides.length;
  let   current   = 0;
  let   autoTimer = null;

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5500);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.idx); startAuto(); }));

  // Touch swipe
  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); startAuto(); }
  }, { passive: true });

  // Pause on hover
  const outer = document.querySelector('.tc-outer');
  if (outer) {
    outer.addEventListener('mouseenter', () => clearInterval(autoTimer));
    outer.addEventListener('mouseleave', startAuto);
  }

  startAuto();
})();

/* ============================================================
   ACTIVE NAV LINK ON SCROLL
   ============================================================ */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const match = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active-section', match);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => obs.observe(s));
})();

/* ============================================================
   HAMBURGER ANIMATED STATE
   ============================================================ */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.contains('open');
    btn.style.gap = isOpen ? '5px' : '0px';
  });
})();

/* ============================================================
   CALENDLY POPUP
   ============================================================ */
function openCalendly() {
  if (typeof Calendly !== 'undefined') {
    Calendly.initPopupWidget({ url: 'https://calendly.com/subzali-fadwani' });
  } else {
    window.open('https://calendly.com/subzali-fadwani', '_blank');
  }
  return false;
}
