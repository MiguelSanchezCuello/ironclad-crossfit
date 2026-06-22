/* ============================================================
   IRONCLAD CROSSFIT — script.js
   Description: Handles all interactive JS behaviour:
   mobile nav, tabs, FAQ accordion, form validation,
   coach carousel stub, and active nav highlighting.
   ============================================================ */

'use strict';

/* ── UTILITY ─────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── 1. MOBILE NAVIGATION ─────────────────────────────────── */
function initMobileNav() {
  const hamburger = $('.hamburger');
  const mobileNav = $('.nav-mobile');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on mobile link click
  $$('a', mobileNav).forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ── 2. ACTIVE NAV LINK ───────────────────────────────────── */
function initActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ── 3. CLASS SCHEDULE TABS ───────────────────────────────── */
function initScheduleTabs() {
  const tabBtns  = $$('.tab-btn');
  const tabPanels = $$('.tab-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Update buttons
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update panels
      tabPanels.forEach(panel => {
        const isTarget = panel.id === target;
        panel.classList.toggle('active', isTarget);
        panel.setAttribute('aria-hidden', !isTarget);
      });
    });

    // Keyboard navigation (arrow keys)
    btn.addEventListener('keydown', e => {
      const idx = tabBtns.indexOf(btn);
      if (e.key === 'ArrowRight' && idx < tabBtns.length - 1) {
        tabBtns[idx + 1].click();
        tabBtns[idx + 1].focus();
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        tabBtns[idx - 1].click();
        tabBtns[idx - 1].focus();
      }
    });
  });
}

/* ── 4. FAQ ACCORDION ─────────────────────────────────────── */
function initFaqAccordion() {
  const items = $$('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn    = $('.faq-question', item);
    const answer = $('.faq-answer', item);
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all
      items.forEach(i => {
        const b = $('.faq-question', i);
        const a = $('.faq-answer', i);
        if (b && a) {
          b.setAttribute('aria-expanded', 'false');
          a.classList.remove('open');
        }
      });

      // Open clicked (unless it was already open)
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });
}

/* ── 6. CONTACT FORM VALIDATION ───────────────────────────── */
function initContactForm() {
  const form = $('#contactForm');
  if (!form) return;

  const successMsg = form.nextElementSibling;

  function showError(fieldId, msg) {
    const field = $(`#${fieldId}`, form);
    const err   = $(`#${fieldId}Error`, form);
    if (!field || !err) return;
    field.classList.add('form-input-error');
    err.textContent = msg;
    err.classList.add('show');
  }

  function clearError(fieldId) {
    const field = $(`#${fieldId}`, form);
    const err   = $(`#${fieldId}Error`, form);
    if (!field || !err) return;
    field.classList.remove('form-input-error');
    err.classList.remove('show');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[\d\s\-\(\)\+]{7,}$/.test(phone);
  }

  // Real-time clear on input
  $$('input, select, textarea', form).forEach(el => {
    el.addEventListener('input', () => clearError(el.id));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    // First name
    const firstName = $('#firstName', form);
    if (firstName && !firstName.value.trim()) {
      showError('firstName', 'Please enter your first name.');
      valid = false;
    } else if (firstName) clearError('firstName');

    // Last name
    const lastName = $('#lastName', form);
    if (lastName && !lastName.value.trim()) {
      showError('lastName', 'Please enter your last name.');
      valid = false;
    } else if (lastName) clearError('lastName');

    // Email
    const email = $('#email', form);
    if (email) {
      if (!email.value.trim()) {
        showError('email', 'Please enter your email address.');
        valid = false;
      } else if (!validateEmail(email.value.trim())) {
        showError('email', 'Please enter a valid email address.');
        valid = false;
      } else clearError('email');
    }

    // Phone (optional but validate format if given)
    const phone = $('#phone', form);
    if (phone && phone.value.trim() && !validatePhone(phone.value.trim())) {
      showError('phone', 'Please enter a valid phone number.');
      valid = false;
    } else if (phone) clearError('phone');

    // Interest
    const interest = $('#interest', form);
    if (interest && !interest.value) {
      showError('interest', 'Please select an area of interest.');
      valid = false;
    } else if (interest) clearError('interest');

    // Message
    const message = $('#message', form);
    if (message && message.value.trim().length < 10) {
      showError('message', 'Please enter a message (at least 10 characters).');
      valid = false;
    } else if (message) clearError('message');

    if (valid) {
      // Simulate submission
      const submitBtn = $('button[type="submit"]', form);
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      setTimeout(() => {
        form.style.display = 'none';
        if (successMsg) successMsg.style.display = 'block';
      }, 900);
    }
  });
}

/* ── 7. SCROLL REVEAL (lightweight) ──────────────────────── */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = $$('.service-card, .coach-card, .testimonial-card, .value-card, .membership-card, .ig-item, .transformation-pair');
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
}

/* ── 8. PLAY BUTTON (video testimonial mock) ──────────────── */
function initPlayButtons() {
  $$('.play-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Video player coming soon! This is a portfolio mock-up.');
    });
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
}

/* ── 9. STICKY NAV SHADOW ON SCROLL ───────────────────────── */
function initNavScroll() {
  const navbar = $('.navbar');
  if (!navbar) return;

  const handler = () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  };

  window.addEventListener('scroll', handler, { passive: true });
}

/* ── 10. STAT COUNTER ANIMATION ───────────────────────────── */
function initCounters() {
  const statNumbers = $$('.stat-number[data-count]');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const start = performance.now();

      const tick = now => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

/* ── INIT ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveNav();
  initScheduleTabs();
  initFaqAccordion();
  initContactForm();
  initScrollReveal();
  initPlayButtons();
  initNavScroll();
  initCounters();
});
