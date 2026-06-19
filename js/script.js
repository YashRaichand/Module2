/* ============================================================
   TASK 2 — Shared JS
   Theme · Mobile menu · Scroll-reveal · Scroll-top · Form
   ============================================================ */

(function () {
  'use strict';

  /* ── THEME ───────────────────────────────────────────────── */
  const html    = document.documentElement;
  const stored  = localStorage.getItem('theme');
  const initial = stored || 'dark';
  html.setAttribute('data-theme', initial);

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    document.querySelectorAll('.toggle-icon').forEach(el => {
      el.textContent = theme === 'dark' ? '☀' : '☾';
    });
    document.querySelectorAll('.toggle-label').forEach(el => {
      el.textContent = theme === 'dark' ? 'Light' : 'Dark';
    });
  }

  applyTheme(initial);

  document.addEventListener('click', function (e) {
    if (e.target.closest('.theme-toggle')) {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    }
  });

  /* ── MOBILE MENU ─────────────────────────────────────────── */
  const menuBtn   = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── SCROLL-REVEAL ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ── SCROLL-TO-TOP ───────────────────────────────────────── */
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 450);
    }, { passive: true });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── CONTACT FORM ────────────────────────────────────────── */
  const form   = document.querySelector('.contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = form.querySelector('#name').value.trim();
      const email   = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        status.className = 'form-status error';
        status.textContent = 'Please fill in all required fields.';
        status.focus();
        return;
      }

      /* Simulated send — swap this for a real endpoint */
      status.className = 'form-status success';
      status.textContent = 'Message sent — I\'ll get back to you soon.';
      status.focus();
      form.reset();
    });
  }

})();
