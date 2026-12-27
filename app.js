/* ==========================================================================
   Ranjeet Rajpurohit — Minimal Editorial Portfolio Logic (Request-Only Samples)
   ========================================================================== */

(function () {
  'use strict';

  const OWNER_EMAIL = 'ranjeetrajpurohit310@gmail.com';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  /* Sticky Header & Scrollspy */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function syncNav() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
    const probe = window.scrollY + window.innerHeight * 0.35;
    let active = '';
    for (const s of sections) {
      if (s.offsetTop <= probe) active = s.id;
    }
    navLinks.forEach(a => a.classList.toggle('is-current', Boolean(active) && a.getAttribute('href') === `#${active}`));
  }
  syncNav();
  window.addEventListener('scroll', syncNav, { passive: true });

  /* Mobile Menu */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('is-open', !open);
    });
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
      });
    });
  }

  /* Reveal Observer */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !REDUCED_MOTION) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          o.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* Subtle Lens Parallax Inside P[O]RTFOLIO Wordmark */
  const heroPoster = document.getElementById('hero-poster');
  const heroLensO = document.getElementById('hero-o-lens');
  if (heroPoster && heroLensO && !REDUCED_MOTION) {
    heroPoster.addEventListener('pointermove', (e) => {
      const rect = heroPoster.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroLensO.style.transform = `translate(${(nx * 5).toFixed(1)}px, ${(ny * 3).toFixed(1)}px) rotate(${(nx * 7).toFixed(1)}deg)`;
    });
    heroPoster.addEventListener('pointerleave', () => {
      heroLensO.style.transform = 'translate(0, 0) rotate(0deg)';
    });
  }

  /* Request-Sample Concept Cards -> Smooth Scroll & Pre-Fill Form */
  document.querySelectorAll('.concept-card').forEach(card => {
    card.addEventListener('click', () => {
      const sample = card.dataset.sample || 'Spec video sample';
      const category = card.dataset.category;
      const pkg = document.getElementById('brief-package');
      const cat = document.getElementById('brief-category');
      const notes = document.getElementById('brief-notes');
      if (pkg) pkg.value = 'Request full video sample reel';
      if (cat && category) cat.value = category;
      if (notes) notes.value = `Hi Ranjeet, could you share the full video for the ${sample}?`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      showToast('Sample request pre-filled below');
      setTimeout(() => document.getElementById('brief-email')?.focus(), 450);
    });
  });

  /* Pricing Pre-selection */
  document.querySelectorAll('.price-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const select = document.getElementById('brief-package');
      if (btn.dataset.package && select) select.value = btn.dataset.package;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      showToast(`${btn.dataset.package} selected`);
    });
  });

  /* Copy Email */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
        copyEmailBtn.textContent = 'Copied';
        showToast('Email copied');
        setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 1800);
      } catch {
        showToast(OWNER_EMAIL);
      }
    });
  }

  /* Sample Request / Brief Form */
  const form = document.getElementById('brief-form');
  const formStatus = document.getElementById('form-status');
  const copyBriefBtn = document.getElementById('copy-brief-btn');

  function getBrief() {
    const name = document.getElementById('brief-name').value.trim();
    const email = document.getElementById('brief-email').value.trim();
    const url = document.getElementById('brief-url').value.trim();
    const category = document.getElementById('brief-category').value;
    const pkg = document.getElementById('brief-package').value;
    const notes = document.getElementById('brief-notes').value.trim();
    return {
      name,
      email,
      subject: pkg === 'Request full video sample reel'
        ? `Sample request from ${name || url || 'new contact'}`
        : `Project note from ${name || url || 'new contact'}`,
      body: [
        `Hi Ranjeet,`,
        ``,
        `Name: ${name || '-'}`,
        `Email: ${email || '-'}`,
        `Brand / Agency: ${url || '-'}`,
        `Category: ${category}`,
        `Request: ${pkg}`,
        ``,
        `Notes:`,
        notes || '-'
      ].join('\n')
    };
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const b = getBrief();
      try {
        await navigator.clipboard.writeText(`Subject: ${b.subject}\n\n${b.body}`);
        showToast('Request copied to clipboard');
        formStatus.textContent = 'Copied. Paste it into any email app.';
      } catch {
        showToast('Please copy manually.');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const b = getBrief();
      if (!b.name || !b.email) {
        formStatus.textContent = 'Please add your name and email.';
        return;
      }
      window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(b.subject)}&body=${encodeURIComponent(b.body)}`;
      formStatus.textContent = `Opening your email draft to ${OWNER_EMAIL}.`;
      showToast('Email draft opened');
    });
  }
})();
