/* ==========================================================================
   Ranjeet Rajpurohit — Interactive Poster 3D Depth & Portfolio Logic
   ========================================================================== */

(function () {
  'use strict';

  const OWNER_EMAIL = 'ranjeetrajpurohit310@gmail.com';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS = {
    fabula: {
      kicker: 'Spec Ad · Beverage & Wellness · 00:30',
      title: 'Fabula Organic Coffee',
      desc: 'A 30-second vertical spec ad showing how I structure problem-to-swap coffee ads: clear opener, glass-mug pour, clean proof badges, and a simple end card.',
      image: 'assets/work-coffee.jpg',
      driveId: '1tcDVEH_RgxXWHNnCKiK9VmFxbHxg7ZFA',
      driveUrl: 'https://drive.google.com/file/d/1tcDVEH_RgxXWHNnCKiK9VmFxbHxg7ZFA/view?usp=drivesdk',
      isPublic: true,
      category: 'Beverage & Wellness',
      note: 'Google Drive sometimes takes 2–3 seconds to buffer into HD. Client deliveries are sharp 1080p MP4.',
      beats: [
        ['01 Hook', 'Simple stomach-discomfort coffee opener in the first 3 seconds.'],
        ['02 Swap', 'Clean pour into a clear double-walled glass mug with natural grip.'],
        ['03 Proof', 'Short readable badge layer: Organic, Mold-Free, Low-Acid, Lab Tested.'],
        ['04 End', 'Smiling sip reaction leading into a clean splash end card.']
      ]
    },
    sink: {
      kicker: 'Sample Cut · Home & Kitchen · 9:16',
      title: 'Kitchen Sink Organizer',
      desc: 'A vertical problem-solution sample cut built for everyday Shopify and Amazon kitchen gadgets. Focused on quick visual clarity instead of loud hype.',
      image: 'assets/work-sink.jpg',
      driveId: '1LnOSd95UK40Uj-Flic9lYdNGo0f_dx-j',
      driveUrl: 'https://drive.google.com/file/d/1LnOSd95UK40Uj-Flic9lYdNGo0f_dx-j/view?usp=drivesdk',
      isPublic: true,
      category: 'Home, Kitchen & Gadgets',
      note: 'Public sample link ready to stream here or open directly in Google Drive.',
      beats: [
        ['01 Hook', 'Instant clutter-to-clean contrast right at the sink basin.'],
        ['02 Demo', 'Close-up utility shots highlighting brush storage and drainage.'],
        ['03 Fit', 'Grounded kitchen lighting designed to feel natural on mobile.'],
        ['04 Cut', 'Tight vertical framing made for Reels, TikTok, and Shorts.']
      ]
    },
    bmw: {
      kicker: 'Concept Edit · Automotive VFX · 16:9',
      title: 'BMW M4 GTS — AI VFX',
      desc: 'A personal concept edit exploring dark tunnel lighting, atmospheric fog, speed-ramped transitions, and bass-synced pacing.',
      image: 'assets/work-bmw.jpg',
      driveId: '1WSTRZxL6lpLn_8btNNorAthEq1Yp0Uyr',
      driveUrl: 'https://drive.google.com/file/d/1WSTRZxL6lpLn_8btNNorAthEq1Yp0Uyr/view?usp=drivesdk',
      isPublic: false,
      category: 'Automotive / VFX Edit',
      note: 'Currently set to private in Drive. Email me directly if you want to view the raw link.',
      beats: [
        ['01 Mood', 'Dark concrete tunnel setting with warm amber & crimson highlights.'],
        ['02 Rhythm', 'Speed-ramped camera pushes synced tightly to audio cues.'],
        ['03 VFX', 'AI-assisted mist, reflections, and subtle light polish.'],
        ['04 Grade', 'Matte charcoal shadows with clean metallic contrast.']
      ]
    },
    concept: {
      kicker: 'Spec Study · Edit & Script Rewrite',
      title: 'Pacing & Hook Rewrite',
      desc: 'A concept edit paired with a written hook rewrite (Idea Soup spec script) testing curiosity-gap openings, J-cut risers, and clean pattern breaks.',
      image: 'assets/work-concept.jpg',
      driveId: '1yemZSofb-NoK_RTmDwL5DNEu4f_xCf6y',
      driveUrl: 'https://drive.google.com/file/d/1yemZSofb-NoK_RTmDwL5DNEu4f_xCf6y/view?usp=drivesdk',
      isPublic: true,
      category: 'Script & Concept Edit',
      note: 'Public concept reel. Ask via email if you would like to read the accompanying script rewrite.',
      beats: [
        ['01 Angles', 'Three title ideas drafted before locking the edit opening.'],
        ['02 Hook', '0:00–0:13 tight spoken opener with crisp visual interrupt.'],
        ['03 Bridge', '0:13–0:25 black-frame J-cut and riser to hold curiosity.'],
        ['04 Drop', 'Music mute cue transitioning smoothly into the main point.']
      ]
    }
  };

  /* Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* Sticky Header & Single-Active Scrollspy */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function syncNav() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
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
    }, { threshold: 0.12 });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* Hero Interactive 3D Depth Parallax (Floating Lens + Background Poster Word) */
  const heroPoster = document.getElementById('hero-poster');
  const heroCenter = document.getElementById('hero-center-3d');
  const heroBgWord = document.getElementById('hero-bg-word');

  if (heroPoster && heroCenter && heroBgWord && !REDUCED_MOTION) {
    heroPoster.addEventListener('pointermove', (e) => {
      const rect = heroPoster.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroCenter.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg) translate3d(${(nx * 12).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      heroBgWord.style.transform = `translate(calc(-50% + ${(-nx * 24).toFixed(1)}px), calc(-56% + ${(-ny * 12).toFixed(1)}px)) translateZ(-40px)`;
    });
    heroPoster.addEventListener('pointerleave', () => {
      heroCenter.style.transform = 'rotateY(0deg) rotateX(0deg)';
      heroBgWord.style.transform = 'translate(-50%, -56%) translateZ(-40px)';
    });
  }

  /* Project Filters */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      projectCards.forEach(card => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  /* 3D Card Tilt + Moving Ember Glare */
  document.querySelectorAll('.project-tilt').forEach(tilt => {
    tilt.addEventListener('pointermove', (e) => {
      if (REDUCED_MOTION) return;
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const ry = (px - 0.5) * 8;
      const rx = (0.5 - py) * 6;
      tilt.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      tilt.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      tilt.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
    tilt.addEventListener('pointerleave', () => {
      tilt.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    });
    tilt.addEventListener('click', () => openModal(tilt.dataset.project));
    tilt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(tilt.dataset.project);
      }
    });
  });

  /* Modal */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalPlayer = document.getElementById('modal-player');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalBeats = document.getElementById('modal-beats');
  const modalDriveLink = document.getElementById('modal-drive-link');
  const modalDriveText = document.getElementById('modal-drive-text');
  const modalNote = document.getElementById('modal-note');
  const modalSimilarBtn = document.getElementById('modal-similar-btn');
  let activeProject = null;

  function openModal(key) {
    const p = PROJECTS[key];
    if (!p) return;
    activeProject = p;

    modalKicker.textContent = p.kicker;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalNote.textContent = p.note;

    if (p.isPublic) {
      modalDriveLink.href = p.driveUrl;
      modalDriveLink.setAttribute('target', '_blank');
      modalDriveText.textContent = 'Open Video in Drive';
    } else {
      modalDriveLink.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Link request: ' + p.title)}`;
      modalDriveLink.removeAttribute('target');
      modalDriveText.textContent = 'Request Private Link';
    }

    modalBeats.innerHTML = '';
    p.beats.forEach(([label, text]) => {
      const row = document.createElement('div');
      row.className = 'modal-beat-row';
      row.innerHTML = `<span>${label}</span><span>${text}</span>`;
      modalBeats.appendChild(row);
    });

    modalPlayer.innerHTML = '';
    const bg = document.createElement('img');
    bg.src = p.image;
    bg.alt = p.title;
    modalPlayer.appendChild(bg);

    if (p.isPublic) {
      const scrim = document.createElement('div');
      scrim.className = 'modal-loading-scrim';
      scrim.innerHTML = `<span class="modal-loading-badge">Loading preview&hellip;</span>`;
      modalPlayer.appendChild(scrim);

      const iframe = document.createElement('iframe');
      iframe.src = `https://drive.google.com/file/d/${p.driveId}/preview`;
      iframe.title = `${p.title} preview`;
      iframe.allow = 'autoplay; fullscreen';
      iframe.loading = 'lazy';
      iframe.addEventListener('load', () => {
        iframe.classList.add('is-loaded');
        scrim.style.display = 'none';
      });
      modalPlayer.appendChild(iframe);
    } else {
      const box = document.createElement('div');
      box.className = 'modal-private-box';
      box.innerHTML = `
        <h4>Private Cut</h4>
        <p>This clip is currently restricted on Drive. Email me directly for the link.</p>
        <a href="mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Link request: ' + p.title)}" class="pill-cta is-ember" style="justify-content:center;padding:9px 18px;">Ask for Link</a>
      `;
      modalPlayer.appendChild(box);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modalPlayer.innerHTML = '';
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  modalSimilarBtn.addEventListener('click', () => {
    if (activeProject) {
      document.getElementById('brief-category').value = activeProject.category;
      const notes = document.getElementById('brief-notes');
      if (!notes.value.trim()) notes.value = `Interested in a cut similar to "${activeProject.title}".`;
    }
    closeModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  /* Pricing Pre-selection */
  document.querySelectorAll('.price-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const select = document.getElementById('brief-package');
      if (btn.dataset.package) select.value = btn.dataset.package;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      showToast(`${btn.dataset.package} selected`);
    });
  });

  /* Copy Email */
  const copyEmailBtn = document.getElementById('copy-email-btn');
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

  /* Brief Form */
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
      subject: `Project note from ${name || url || 'new contact'}`,
      body: [
        `Hi Ranjeet,`,
        ``,
        `Name: ${name || '-'}`,
        `Email: ${email || '-'}`,
        `Product URL: ${url || '-'}`,
        `Category: ${category}`,
        `Scope: ${pkg}`,
        ``,
        `Notes:`,
        notes || '-'
      ].join('\n')
    };
  }

  copyBriefBtn.addEventListener('click', async () => {
    const b = getBrief();
    try {
      await navigator.clipboard.writeText(`Subject: ${b.subject}\n\n${b.body}`);
      showToast('Brief copied to clipboard');
      formStatus.textContent = 'Copied. You can paste it into any email app.';
    } catch {
      showToast('Please copy manually.');
    }
  });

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
})();
