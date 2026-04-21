// ============================================================
//  SCRIPT-SERVICES.JS — SAF.Solutions Services Page
// ============================================================

// ── Calendly popup
function openCalendly() {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({
      url: 'https://calendly.com/subzalifadwani/growth-call'
    });
  }
}

// ── Hamburger / mobile nav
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

// ── Navbar scroll
(function () {
  const nb = document.getElementById('navbar');
  if (!nb) return;
  window.addEventListener('scroll', () => {
    nb.style.background = window.scrollY > 40
      ? 'rgba(0,0,0,0.97)'
      : 'rgba(0,0,0,0.92)';
  }, { passive: true });
})();

// ── Fade-in on scroll
(function () {
  const obs = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
})();

// ── Deliverable list: stagger each item in
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const items = entry.target.querySelectorAll('li');
      items.forEach((li, i) => {
        setTimeout(() => li.classList.add('del-visible'), i * 90);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.sv-deliverables ul').forEach(ul => obs.observe(ul));
})();

// ── Outcome metrics: flash animation when card enters view
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const metrics = entry.target.querySelectorAll('.sv-oc-metric');
      metrics.forEach((m, i) => {
        setTimeout(() => {
          m.classList.add('counted');
          setTimeout(() => m.classList.remove('counted'), 600);
        }, i * 120);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.sv-outcome-card').forEach(card => obs.observe(card));
})();

// ── Smooth scroll for pill nav anchors
document.querySelectorAll('.sv-pill').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Offset for fixed nav
      setTimeout(() => window.scrollBy(0, -80), 600);
    }
  });
});
