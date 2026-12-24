/* ==========================================================================
   Ranjeet Rajpurohit — Interactive 3D Engine & Studio Logic
   Zero external CDN runtime dependencies (custom 3D projection renderer + CSS 3D)
   ========================================================================== */

(function () {
  'use strict';

  const OWNER_EMAIL = 'ranjeetrajpurohit310@gmail.com';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS = {
    fabula: {
      kicker: 'AI UGC Performance Ad · 00:30',
      title: 'Fabula Organic Coffee',
      desc: 'Full 30-second vertical spec ad built for founder-led functional beverage brands. Moves cleanly from morning acidity frustration into product swap, trust proof badges, and a natural smiling sip reaction.',
      image: 'assets/fabula-coffee.jpg',
      driveId: '1tcDVEH_RgxXWHNnCKiK9VmFxbHxg7ZFA',
      driveUrl: 'https://drive.google.com/file/d/1tcDVEH_RgxXWHNnCKiK9VmFxbHxg7ZFA/view?usp=drivesdk',
      isPublic: true,
      note: 'Google Drive sometimes takes 2–3 seconds to buffer into HD. Client masters are delivered as sharp 1080p MP4.',
      niche: 'Beverage & Wellness',
      beats: [
        ['Hook', 'Relatable coffee acidity discomfort opener in first 3 seconds.'],
        ['Swap', 'Smooth pour into clear double-walled glass mug with natural handle grip.'],
        ['Proof', 'USDA Organic, Mold-Free, Low-Acid pH, and Lab Tested badge sequence.'],
        ['Payoff', 'Smiling lifestyle reaction dissolving into a crisp splash end card.']
      ]
    },
    sink: {
      kicker: 'DTC Home & Kitchen Ad · 9:16',
      title: 'Kitchen Sink Organizer',
      desc: 'Problem-solution short-form ad structured for Shopify and Amazon paid social. Highlights visual decluttering, material finish, and effortless everyday utility right around the sink basin.',
      image: 'assets/sink-organizer.jpg',
      driveId: '1LnOSd95UK40Uj-Flic9lYdNGo0f_dx-j',
      driveUrl: 'https://drive.google.com/file/d/1LnOSd95UK40Uj-Flic9lYdNGo0f_dx-j/view?usp=drivesdk',
      isPublic: true,
      note: 'Public portfolio sample ready to stream directly above or open full-screen in Drive.',
      niche: 'Home, Kitchen & Gadgets',
      beats: [
        ['Hook', 'Instant visual clutter contrast that earns the first swipe pause.'],
        ['Demo', 'Close-up matte hardware, brush storage, and drainage utility beats.'],
        ['Fit', 'Grounded dark kitchen lighting that feels filmed on a phone in a real home.'],
        ['CTA', 'Tight vertical framing made for Reels, TikTok, and Amazon video slots.']
      ]
    },
    bmw: {
      kicker: 'Automotive AI Edit & VFX · 16:9',
      title: 'BMW M4 GTS — AI VFX Edit',
      desc: 'High-contrast automotive showcase blending AI-enhanced atmosphere, volumetric light rays, dramatic pacing, and sound-synced speed ramps inside a dark industrial aesthetic.',
      image: 'assets/bmw-m4-vfx.jpg',
      driveId: '1WSTRZxL6lpLn_8btNNorAthEq1Yp0Uyr',
      driveUrl: 'https://drive.google.com/file/d/1WSTRZxL6lpLn_8btNNorAthEq1Yp0Uyr/view?usp=drivesdk',
      isPublic: false,
      note: 'This edit is currently set to private in Google Drive. Ask Ranjeet for direct access or toggle link sharing when publishing.',
      niche: 'Automotive / VFX Edit',
      beats: [
        ['Mood', 'Dark wet-asphalt tunnel framing with warm amber light continuity.'],
        ['Motion', 'Speed-ramped camera pushes synced tightly to bass and riser cues.'],
        ['VFX', 'AI-styled atmospheric mist, reflection depth, and lens polish.'],
        ['Grade', 'Rich obsidian shadow roll-off with warm metallic highlights.']
      ]
    },
    concept: {
      kicker: 'Concept Edit & Spec Hook Rewrite',
      title: 'Visual Pacing & Storytelling',
      desc: 'Retention-focused concept edit paired with the Idea Soup spec script rewrite, demonstrating curiosity-gap hooks, J-cut audio tension, visual pattern breaks, and tight narrative momentum.',
      image: 'assets/concept-edit.jpg',
      driveId: '1yemZSofb-NoK_RTmDwL5DNEu4f_xCf6y',
      driveUrl: 'https://drive.google.com/file/d/1yemZSofb-NoK_RTmDwL5DNEu4f_xCf6y/view?usp=drivesdk',
      isPublic: true,
      note: 'Public concept reel. Ask via email if you would also like the accompanying Idea Soup spec script breakdown.',
      niche: 'Concept Script & Editing',
      beats: [
        ['Titles', '3 curiosity-driven packaging angles tested before locking the edit.'],
        ['Opener', '0:00–0:13 rapid hook with visual meme interrupt for instant retention.'],
        ['Bridge', '0:13–0:25 plain black J-cut + riser building anticipation.'],
        ['Pivot', 'Music drop cue leading smoothly into the core story beat.']
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Utility: Toast Feedback
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------------------------------------------------
     Custom Pure-JS 3D Ambient Sculptural Prism Renderer (Canvas 2D Projection)
     Draws dark smoked-glass beveled cinema octahedrons & brushed gold rings
     with real 3D rotation, depth sorting, and warm specular studio shading.
     ------------------------------------------------------------------------ */
  function initSculptureCanvas() {
    const canvas = document.getElementById('sculpture-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollY = window.scrollY || 0;
    let animId = null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', () => { scrollY = window.scrollY || 0; }, { passive: true });
    window.addEventListener('pointermove', (e) => {
      pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    }, { passive: true });

    // Create faceted octahedron / crystal prism geometry
    function makePrism(scaleX, scaleY, scaleZ) {
      const verts = [
        [0, 1.35 * scaleY, 0],
        [1 * scaleX, 0, 0],
        [0, 0, 1 * scaleZ],
        [-1 * scaleX, 0, 0],
        [0, 0, -1 * scaleZ],
        [0, -1.35 * scaleY, 0]
      ];
      const faces = [
        [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
        [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
      ];
      return { verts, faces };
    }

    const objects = [
      { geom: makePrism(128, 142, 128), x: 0.49, y: 0.25, z: 260, rx: 0.42, ry: 0.28, sx: 0.0018, sy: 0.0032, alpha: 0.36 },
      { geom: makePrism(74, 82, 74), x: 0.09, y: 0.72, z: 300, rx: 0.85, ry: 1.05, sx: -0.0026, sy: 0.0021, alpha: 0.30 },
      { geom: makePrism(52, 60, 52), x: 0.91, y: 0.78, z: 230, rx: 1.15, ry: 0.55, sx: 0.0032, sy: -0.0028, alpha: 0.28 }
    ];

    // Subtle floating gold dust motes
    const motes = Array.from({ length: 28 }, (_, i) => ({
      x: (Math.sin(i * 78.233) * 0.5 + 0.5),
      y: (Math.cos(i * 45.164) * 0.5 + 0.5),
      r: 0.9 + (i % 3) * 0.75,
      speed: 0.00012 + (i % 5) * 0.00004,
      phase: i * 1.37
    }));

    function rot3(v, rx, ry) {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const x1 = v[0] * cy - v[2] * sy;
      const z1 = v[0] * sy + v[2] * cy;
      const y2 = v[1] * cx - z1 * sx;
      const z2 = v[1] * sx + z1 * cx;
      return [x1, y2, z2];
    }

    function normalize(v) {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    }

    const lightDir = normalize([0.55, -0.65, 0.75]);

    function render(time) {
      ctx.clearRect(0, 0, width, height);

      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      // Subtle atmospheric golden orbital arcs
      ctx.save();
      ctx.strokeStyle = 'rgba(223, 190, 138, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        width * 0.52 - smoothX * 26,
        height * 0.36 - smoothY * 18 - scrollY * 0.12,
        Math.min(width * 0.42, 520),
        Math.min(width * 0.18, 190),
        -0.24 + smoothX * 0.05,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();

      // Dust motes
      for (const m of motes) {
        const mx = (m.x * width + Math.sin(time * m.speed * 4 + m.phase) * 28 - smoothX * 16);
        const my = ((m.y * height - scrollY * 0.08 * m.r + Math.cos(time * m.speed * 3 + m.phase) * 18) % height + height) % height;
        const opacity = 0.2 + 0.16 * Math.sin(time * 0.001 + m.phase);
        ctx.fillStyle = `rgba(237, 211, 166, ${opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3D smoked-glass & champagne-gold prisms
      for (const obj of objects) {
        const rx = obj.rx + time * obj.sx + smoothY * 0.28 + scrollY * 0.0005;
        const ry = obj.ry + time * obj.sy + smoothX * 0.36;
        const cx = obj.x * width - smoothX * 26;
        const cy = obj.y * height - smoothY * 18 - scrollY * 0.14;
        const fov = 720;

        // Soft warm caustic halo behind each prism
        const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, 180 * obj.alpha);
        halo.addColorStop(0, `rgba(223, 190, 138, ${(obj.alpha * 0.16).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(223, 190, 138, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, 180 * obj.alpha, 0, Math.PI * 2);
        ctx.fill();

        const transformed = obj.geom.verts.map(v => rot3(v, rx, ry));
        const faceList = obj.geom.faces.map(f => {
          const a = transformed[f[0]];
          const b = transformed[f[1]];
          const c = transformed[f[2]];
          const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
          const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
          const n = normalize([uz * vy - uy * vz, ux * vz - uz * vx, uy * vx - ux * vy]);
          const avgZ = (a[2] + b[2] + c[2]) / 3;
          return { pts: [a, b, c], n, avgZ };
        }).sort((p, q) => p.avgZ - q.avgZ);

        for (const face of faceList) {
          // Ensure normal faces outward from origin before backface check
          const cxFace = (face.pts[0][0] + face.pts[1][0] + face.pts[2][0]) / 3;
          const cyFace = (face.pts[0][1] + face.pts[1][1] + face.pts[2][1]) / 3;
          const czFace = (face.pts[0][2] + face.pts[1][2] + face.pts[2][2]) / 3;
          const dotOut = face.n[0] * cxFace + face.n[1] * cyFace + face.n[2] * czFace;
          const fn = dotOut >= 0 ? face.n : [-face.n[0], -face.n[1], -face.n[2]];

          // Perspective projection (z positive = further away, so camera looks toward +z, front faces have fn[2] < 0)
          const diff = Math.max(0, fn[0] * lightDir[0] + fn[1] * lightDir[1] + fn[2] * -lightDir[2]);
          const spec = Math.pow(diff, 3);
          const proj = face.pts.map(p => {
            const s = fov / (fov + p[2] + obj.z);
            return [cx + p[0] * s, cy + p[1] * s];
          });

          const isFront = fn[2] < 0.05;
          ctx.beginPath();
          ctx.moveTo(proj[0][0], proj[0][1]);
          ctx.lineTo(proj[1][0], proj[1][1]);
          ctx.lineTo(proj[2][0], proj[2][1]);
          ctx.closePath();

          if (isFront) {
            const r = Math.floor(34 + diff * 130 + spec * 88);
            const g = Math.floor(26 + diff * 102 + spec * 76);
            const b = Math.floor(18 + diff * 62 + spec * 48);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(obj.alpha * (0.18 + diff * 0.44)).toFixed(3)})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(241, 217, 173, ${(obj.alpha * (0.42 + spec * 0.56)).toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          } else {
            ctx.strokeStyle = `rgba(223, 190, 138, ${(obj.alpha * 0.14).toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      if (!REDUCED_MOTION) {
        animId = requestAnimationFrame(render);
      }
    }

    render(0);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !REDUCED_MOTION && !animId) {
        animId = requestAnimationFrame(render);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const trackedSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 28);

    const probe = window.scrollY + window.innerHeight * 0.34;
    let currentId = '';
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probe) {
        currentId = sec.id;
      }
    }
    navLinks.forEach(link => {
      link.classList.toggle('is-current', Boolean(currentId) && link.getAttribute('href') === `#${currentId}`);
    });
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('is-open', !open);
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !REDUCED_MOTION) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Hero Interactive 3D Turntable Stage (Orbit, Drag & Click-to-Play)
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById('hero-3d-stage');
  const stageOrbit = document.getElementById('stage-orbit');
  const stageCards = Array.from(document.querySelectorAll('.stage-card'));
  const stageTabs = Array.from(document.querySelectorAll('.stage-tab'));
  let activeStage = 0;
  let stageAutoTimer = null;
  let isDraggingStage = false;
  let dragStartX = 0;

  function setStage(index) {
    const total = stageCards.length;
    activeStage = ((index % total) + total) % total;
    stageCards.forEach((card, idx) => {
      const slot = (idx - activeStage + total) % total;
      card.setAttribute('data-slot', String(slot));
      card.classList.toggle('is-active', slot === 0);
    });
    stageTabs.forEach((tab, idx) => {
      const active = idx === activeStage;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function restartStageAuto() {
    clearInterval(stageAutoTimer);
    if (REDUCED_MOTION) return;
    stageAutoTimer = setInterval(() => {
      if (!isDraggingStage && !document.hidden && !modalOpen) {
        setStage(activeStage + 1);
      }
    }, 5200);
  }

  stageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setStage(Number(tab.dataset.stage));
      restartStageAuto();
    });
  });

  stageCards.forEach(card => {
    const activate = () => {
      const idx = Number(card.dataset.index);
      if (idx === activeStage) {
        openModal(card.dataset.project);
      } else {
        setStage(idx);
        restartStageAuto();
      }
    };
    card.addEventListener('click', () => {
      if (didDragMove) return;
      activate();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  let didDragMove = false;
  if (heroStage && stageOrbit) {
    heroStage.addEventListener('pointermove', (e) => {
      if (REDUCED_MOTION) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      stageOrbit.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg)`;
      if (isDraggingStage && Math.abs(e.clientX - dragStartX) > 10) {
        didDragMove = true;
      }
    });

    heroStage.addEventListener('pointerleave', () => {
      stageOrbit.style.transform = 'rotateY(0deg) rotateX(0deg)';
      isDraggingStage = false;
    });

    heroStage.addEventListener('pointerdown', (e) => {
      isDraggingStage = true;
      didDragMove = false;
      dragStartX = e.clientX;
    });

    window.addEventListener('pointerup', (e) => {
      if (!isDraggingStage) return;
      const delta = e.clientX - dragStartX;
      if (Math.abs(delta) > 48) {
        setStage(delta < 0 ? activeStage + 1 : activeStage - 1);
        restartStageAuto();
      }
      isDraggingStage = false;
      setTimeout(() => { didDragMove = false; }, 60);
    });
  }

  restartStageAuto();

  /* ------------------------------------------------------------------------
     Work Filter Bar & 3D Card Tilt with Moving Specular Glare
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const workGrid = document.querySelector('.work-grid');
  const workCards = Array.from(document.querySelectorAll('.work-card'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      let visibleCount = 0;
      filterBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      workCards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
          visibleCount += 1;
        }
      });
      if (workGrid) {
        workGrid.classList.toggle('is-filtered-two', visibleCount === 2);
      }
    });
  });

  document.querySelectorAll('.work-tilt').forEach(tilt => {
    tilt.addEventListener('pointermove', (e) => {
      if (REDUCED_MOTION) return;
      const rect = tilt.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 9;
      const rx = (0.5 - py) * 7;
      tilt.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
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

  /* ------------------------------------------------------------------------
     Interactive Exploded 3D Ad Anatomy Switcher
     ------------------------------------------------------------------------ */
  const anatomySteps = Array.from(document.querySelectorAll('.anatomy-step'));
  const anatomyStack = document.getElementById('anatomy-stack');
  const anatomyLayers = Array.from(document.querySelectorAll('.anatomy-layer'));

  anatomySteps.forEach(step => {
    step.addEventListener('click', () => {
      const idx = step.dataset.layer;
      anatomySteps.forEach(s => {
        const active = s === step;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-selected', String(active));
      });
      if (anatomyStack) anatomyStack.setAttribute('data-focus', idx);
      anatomyLayers.forEach(layer => {
        layer.classList.toggle('is-highlighted', layer.dataset.layer === idx);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Cinema Reel Modal (with Live Google Drive Preview Embed)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('reel-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPlayer = document.getElementById('modal-player');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalBeats = document.getElementById('modal-beats');
  const modalDriveLink = document.getElementById('modal-drive-link');
  const modalNote = document.getElementById('modal-note');
  const modalRequestSimilar = document.getElementById('modal-request-similar');
  let modalOpen = false;
  let currentProject = null;

  function openModal(projectKey) {
    const p = PROJECTS[projectKey];
    if (!p || !modal) return;
    currentProject = p;
    modalOpen = true;

    modalKicker.textContent = p.kicker;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalNote.textContent = p.note;
    modalDriveLink.href = p.driveUrl;
    modalDriveLink.textContent = p.isPublic ? 'Open Full Video in Drive' : 'Request Video Access';
    if (!p.isPublic) {
      modalDriveLink.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Access request: ' + p.title)}`;
      modalDriveLink.removeAttribute('target');
    } else {
      modalDriveLink.setAttribute('target', '_blank');
    }

    modalBeats.innerHTML = '';
    p.beats.forEach(([label, text]) => {
      const row = document.createElement('div');
      row.className = 'modal-beat-row';
      row.innerHTML = `<span>${label}</span><span>${text}</span>`;
      modalBeats.appendChild(row);
    });

    modalPlayer.innerHTML = '';
    const bgImg = document.createElement('img');
    bgImg.src = p.image;
    bgImg.alt = p.title;
    modalPlayer.appendChild(bgImg);

    if (p.isPublic) {
      const scrim = document.createElement('div');
      scrim.className = 'modal-loading-scrim';
      scrim.innerHTML = `<span class="modal-loading-badge">Loading Drive preview&hellip;</span>`;
      modalPlayer.appendChild(scrim);

      const iframe = document.createElement('iframe');
      iframe.src = `https://drive.google.com/file/d/${p.driveId}/preview`;
      iframe.title = `${p.title} video preview`;
      iframe.allow = 'autoplay; fullscreen';
      iframe.loading = 'lazy';
      iframe.addEventListener('load', () => {
        iframe.classList.add('is-loaded');
        scrim.style.display = 'none';
      });
      modalPlayer.appendChild(iframe);
    } else {

      const overlay = document.createElement('div');
      overlay.className = 'modal-private-overlay';
      overlay.innerHTML = `
        <h4>Private Cut Preview</h4>
        <p>This reel is currently restricted in Drive. Email me directly for the unwatermarked 1080p link.</p>
        <a href="mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Send BMW M4 GTS AI Edit link')}" class="btn-primary" style="padding:11px 20px;font-size:0.84rem;">Ask for Private Link</a>
      `;
      modalPlayer.appendChild(overlay);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modalOpen = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modalPlayer.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOpen) closeModal();
  });

  if (modalRequestSimilar) {
    modalRequestSimilar.addEventListener('click', () => {
      if (currentProject) {
        const nicheSelect = document.getElementById('brief-niche');
        const notesInput = document.getElementById('brief-notes');
        if (nicheSelect) nicheSelect.value = currentProject.niche;
        if (notesInput && !notesInput.value.trim()) {
          notesInput.value = `Interested in a cut similar to "${currentProject.title}".`;
        }
      }
      closeModal();
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Package Pre-Selection
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.package-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const select = document.getElementById('brief-package');
      if (select && btn.dataset.package) {
        for (const opt of select.options) {
          if (opt.value === btn.dataset.package) {
            select.value = opt.value;
            break;
          }
        }
      }
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      showToast(`${btn.dataset.package} selected below`);
    });
  });

  /* ------------------------------------------------------------------------
     Copy Email & Project Brief Form
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(OWNER_EMAIL);
        copyEmailBtn.textContent = 'Copied';
        showToast('Email copied to clipboard');
        setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 2000);
      } catch {
        showToast(OWNER_EMAIL);
      }
    });
  }

  const form = document.getElementById('project-brief-form');
  const formStatus = document.getElementById('form-status');
  const copyBriefBtn = document.getElementById('copy-brief-btn');

  function buildBriefText() {
    const name = document.getElementById('brief-name').value.trim();
    const email = document.getElementById('brief-email').value.trim();
    const brand = document.getElementById('brief-brand').value.trim();
    const niche = document.getElementById('brief-niche').value;
    const pkg = document.getElementById('brief-package').value;
    const notes = document.getElementById('brief-notes').value.trim();

    return {
      name,
      email,
      brand,
      subject: `Project brief from ${name || brand || 'new client'}`,
      body: [
        `Hey Ranjeet,`,
        ``,
        `Name: ${name || '-'}`,
        `Reply Email: ${email || '-'}`,
        `Brand / Product URL: ${brand || '-'}`,
        `Category: ${niche}`,
        `Package: ${pkg}`,
        ``,
        `Goal / Notes:`,
        notes || '(No extra notes yet)'
      ].join('\n')
    };
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const brief = buildBriefText();
      try {
        await navigator.clipboard.writeText(`Subject: ${brief.subject}\n\n${brief.body}`);
        showToast('Brief copied. Paste into any email client.');
        if (formStatus) formStatus.textContent = 'Brief copied to your clipboard.';
      } catch {
        showToast('Could not copy automatically. Please select text manually.');
      }
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const brief = buildBriefText();
      if (!brief.name || !brief.email) {
        if (formStatus) formStatus.textContent = 'Please add your name and email before sending.';
        return;
      }
      const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
      window.location.href = mailto;
      if (formStatus) {
        formStatus.textContent = `Opening your email draft to ${OWNER_EMAIL}. Prefer to paste? Click Copy Brief Text.`;
      }
      showToast('Email draft ready to send');
    });
  }

  initSculptureCanvas();
})();
