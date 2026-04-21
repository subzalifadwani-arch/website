/* ============================================================
   script-cases.js — Case Studies Page JavaScript
   SubzAli Fadwani · Growth Operator
   ============================================================ */

/* ── Calendly popup ───────────────────────────────────────── */
function openCalendly() {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/subzali-fadwani'
    });
  } else {
    window.open('https://calendly.com/subzali-fadwani', '_blank');
  }
}

/* ── Navbar: background on scroll ────────────────────────── */
(function () {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  function onScroll() {
    nav.style.background = window.scrollY > 40
      ? 'rgba(0,0,0,0.97)'
      : 'rgba(0,0,0,0.92)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile nav toggle ────────────────────────────────────── */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => nav.classList.toggle('open'));
})();

function closeMobileNav() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.remove('open');
}

/* ── Filter bar ───────────────────────────────────────────── */
(function () {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const csBlocks    = document.querySelectorAll('.cs-block');
  const miniCards   = document.querySelectorAll('.mini-case');
  const miniSection = document.querySelector('#more-results');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Filter full case study blocks
      csBlocks.forEach(block => {
        const cat = block.dataset.category || '';
        if (filter === 'all' || cat === filter) {
          block.classList.remove('filtered-out');
        } else {
          block.classList.add('filtered-out');
        }
      });

      // Filter mini cards
      let visibleMini = 0;
      miniCards.forEach(card => {
        const cat = card.dataset.category || '';
        if (filter === 'all' || cat === filter) {
          card.classList.remove('filtered-out');
          visibleMini++;
        } else {
          card.classList.add('filtered-out');
        }
      });

      // Hide mini section heading if no mini cards visible
      if (miniSection) {
        miniSection.style.display = visibleMini === 0 ? 'none' : '';
      }
    });
  });
})();

/* ── General .fade-in observer ───────────────────────────── */
(function () {
  const fadeEls = document.querySelectorAll('.fade-in');
  if (!fadeEls.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => obs.observe(el));
})();

/* ── Scroll fade-in via IntersectionObserver ─────────────── */
(function () {
  const targets = document.querySelectorAll(
    '.cs-block, .mini-case, .cs-hero-inner, #cs-cta .cta-inner, .filter-bar'
  );

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
})();

/* ── Count-up animation for metrics ──────────────────────── */
(function () {
  const counters = document.querySelectorAll('.cs-metric-value[data-target]');
  if (!counters.length) return;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = easeOut(progress) * target;
      el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.floor(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => counterObserver.observe(el));
})();

/* ── Smooth scroll for anchor links ──────────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ── Active nav link highlight on scroll ─────────────────── */
(function () {
  const sections = document.querySelectorAll('section[id], article[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(s => observer.observe(s));
})();
