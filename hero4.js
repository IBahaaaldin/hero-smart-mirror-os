/**
 * Hero 4: Futuristic Smart Mirror OS
 * Interactive 3D Orbit Engine with Front/Back Layering around Bahaa
 */

(function () {
  'use strict';

  // --- Crisp Vector SVG Icons for Orbit Modules ---
  const ORBIT_ICONS = {
    summary: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
    performance: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    battery: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/></svg>`,
    rest: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    hydration: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    nutrition: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  };

  // --- 6 Orbit Modules Data ---
  const ORBIT_ITEMS = [
    {
      id: 'summary',
      nameEn: 'Summary',
      nameAr: 'الملخص',
      iconSvg: ORBIT_ICONS.summary,
      bgClass: 'orbit-icon-blue',
      modal: 'about',
      detailEn: 'Full-Stack Product Engineer in Dubai building high-scale marketplaces and AI systems.',
      detailAr: 'مهندس منتجات متكامل في دبي يبني أسواقاً إلكترونية وأنظمة ذكاء اصطناعي.'
    },
    {
      id: 'performance',
      nameEn: 'Performance',
      nameAr: 'الأداء',
      iconSvg: ORBIT_ICONS.performance,
      bgClass: 'orbit-icon-purple',
      modal: 'ai',
      detailEn: '5x–10x velocity acceleration using autonomous agentic pipelines and automated test harnesses.',
      detailAr: 'مضاعفة سرعة التسليم 5 إلى 10 أضعاف باستخدام الذكاء الاصطناعي وهندسة الاختبارات.'
    },
    {
      id: 'battery',
      nameEn: 'Core Systems',
      nameAr: 'الأنظمة',
      iconSvg: ORBIT_ICONS.battery,
      bgClass: 'orbit-icon-dark',
      modal: 'platforms',
      detailEn: 'CarzUAE (12.4k users), Designers Puzzle (AED 1.8M/mo), and high-availability cloud APIs.',
      detailAr: 'كارز الإمارات (12.4 ألف مستخدم)، وديزاينرز بازل (1.8 مليون درهم شهرياً)، وأنظمة سحابية.'
    },
    {
      id: 'rest',
      nameEn: 'Status',
      nameAr: 'الحالة',
      iconSvg: ORBIT_ICONS.rest,
      bgClass: 'orbit-icon-emerald',
      modal: 'contact',
      detailEn: 'Available for Q3/Q4 Enterprise Architecture, SaaS builds, and Full-Stack Contracts.',
      detailAr: 'متاح للتعاقد وبناء المنصات البرمجية والمشاريع الكبرى في دبي وعالمياً.'
    },
    {
      id: 'hydration',
      nameEn: 'Client Works',
      nameAr: 'أعمال العملاء',
      iconSvg: ORBIT_ICONS.hydration,
      bgClass: 'orbit-icon-amber',
      modal: 'client-work',
      detailEn: '26+ delivered web platforms across real estate, hospitality, automotive, and luxury retail.',
      detailAr: 'أكثر من 26 منصة وموقع عملاء في قطاعات العقارات والضيافة والسيارات والتجارة.'
    },
    {
      id: 'nutrition',
      nameEn: 'Tech Stack',
      nameAr: 'التقنيات',
      iconSvg: ORBIT_ICONS.nutrition,
      bgClass: 'orbit-icon-white',
      modal: 'about',
      detailEn: 'TypeScript, Next.js, React, Node.js, Python, PostgreSQL, Redis, Docker, and Cloud Native.',
      detailAr: 'تايب سكريبت، نكست، رياكت، نود، بايثون، بوستجريس، دوكر، والبنية التحتية السحابية.'
    }
  ];

  // DOM Elements
  const orbitLayerBack = document.getElementById('orbitLayerBack');
  const orbitLayerFront = document.getElementById('orbitLayerFront');
  const previewIconBox = document.getElementById('previewIconBox');
  const previewIcon = document.getElementById('previewIcon');
  const previewEyebrow = document.getElementById('previewEyebrow');
  const previewName = document.getElementById('previewName');
  const previewText = document.getElementById('previewText');
  const previewBtnAction = document.getElementById('previewBtnAction');

  const btnOrbitPause = document.getElementById('btnOrbitPause');
  const pauseIcon = document.getElementById('pauseIcon');
  const pauseLabel = document.getElementById('pauseLabel');
  const btnOrbitReverse = document.getElementById('btnOrbitReverse');
  const btnOrbitSpeed = document.getElementById('btnOrbitSpeed');
  const speedVal = document.getElementById('speedVal');

  const btnLangToggle = document.getElementById('btnLangToggle');
  const langTag = document.getElementById('langTag');
  const langLabel = document.getElementById('langLabel');
  const hudClock = document.getElementById('hudClock');

  let isArabic = false;
  let isPaused = false;
  let orbitDirection = 1; // 1 = clockwise, -1 = counter-clockwise
  let speedMultiplier = 1; // 1x, 1.5x, 2x, 0.5x
  const speeds = [1, 1.5, 2, 0.5];
  let speedIdx = 0;

  // Orbit Geometry configuration
  // We simulate a 3D horizontal circle/ellipse tilted slightly:
  // Radius X: horizontal span around Bahaa (~265px)
  // Radius Y: vertical span (~225px)
  // Depth Z: determines whether it is in front or behind Bahaa!
  const RADIUS_X = 265;
  const RADIUS_Y = 225;
  const TOTAL_ITEMS = ORBIT_ITEMS.length;

  let currentAngleOffset = 0; // in radians
  let itemNodes = [];

  // Create DOM nodes for orbit items
  function createOrbitNodes() {
    orbitLayerBack.innerHTML = '';
    orbitLayerFront.innerHTML = '';
    itemNodes = [];

    ORBIT_ITEMS.forEach((item, index) => {
      // Create element
      const el = document.createElement('div');
      el.className = 'orbit-item';
      el.setAttribute('data-id', item.id);
      el.setAttribute('data-modal', item.modal);
      el.setAttribute('title', `Click to inspect ${item.nameEn}`);

      el.innerHTML = `
        <div class="orbit-icon-box ${item.bgClass}">
          ${item.iconSvg}
        </div>
        <span class="orbit-label" data-en="${item.nameEn}" data-ar="${item.nameAr}">${isArabic ? item.nameAr : item.nameEn}</span>
      `;

      // Hover / Click listener
      el.addEventListener('mouseenter', () => selectItemPreview(item));
      el.addEventListener('click', (e) => {
        selectItemPreview(item);
        // Also open modal
        openModal(item.modal);
      });

      // We start by appending to front layer
      orbitLayerFront.appendChild(el);

      itemNodes.push({
        data: item,
        element: el,
        baseAngle: (index / TOTAL_ITEMS) * (Math.PI * 2),
        currentZ: 0,
        isFront: true
      });
    });
  }

  function selectItemPreview(item) {
    if (!previewName || !previewText) return;
    if (previewIconBox) {
      previewIconBox.className = `module-icon-box ${item.bgClass}`;
    }
    if (previewIcon) {
      previewIcon.innerHTML = item.iconSvg;
    }
    previewName.textContent = isArabic ? item.nameAr : item.nameEn;
    previewText.textContent = isArabic ? item.detailAr : item.detailEn;
    if (previewBtnAction) {
      previewBtnAction.setAttribute('data-modal', item.modal);
    }
  }

  // Animation Loop: Updates 3D coordinates and moves DOM node between front and back layers!
  let lastTime = performance.now();
  function orbitLoop(currentTime) {
    const dt = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    if (!isPaused) {
      // Rotation speed: complete rotation every ~20 seconds at 1x
      const angularSpeed = ((Math.PI * 2) / 22) * orbitDirection * speedMultiplier;
      currentAngleOffset += angularSpeed * dt;
    }

    // Update each item's position and layering
    itemNodes.forEach((node) => {
      const angle = node.baseAngle + currentAngleOffset;
      
      // Elliptical coordinates around center (0, 0)
      const x = Math.cos(angle) * RADIUS_X;
      // Tilt the orbit slightly in 3D:
      // z is depth (-1 to +1):
      // When z > 0 => In front of Bahaa (Front Layer)
      // When z <= 0 => Behind Bahaa (Back Layer)
      const z = Math.sin(angle); 
      const y = Math.sin(angle) * RADIUS_Y * 0.55; // Elliptical height variation

      node.currentZ = z;

      // Scale and opacity according to depth
      // In front: scale up slightly (1.0 to 1.1)
      // In back: scale down slightly (0.85 to 0.95)
      const scale = 0.95 + (z * 0.15);

      node.element.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`;

      // DYNAMIC 3D LAYERING (USER REQUIREMENT: "I want to be in the first layer and they can round behind my layer")
      // If z < 0, item is on the back hemisphere -> move to orbitLayerBack (behind Bahaa)
      // If z >= 0, item is on the front hemisphere -> move to orbitLayerFront (in front of Bahaa)
      const isFrontHemisphere = z >= 0;

      if (isFrontHemisphere !== node.isFront) {
        node.isFront = isFrontHemisphere;
        if (isFrontHemisphere) {
          node.element.classList.remove('is-back');
          node.element.classList.add('is-front');
          orbitLayerFront.appendChild(node.element);
        } else {
          node.element.classList.remove('is-front');
          node.element.classList.add('is-back');
          orbitLayerBack.appendChild(node.element);
        }
      }
    });

    requestAnimationFrame(orbitLoop);
  }

  // --- Real-time Clock on Mirror HUD ---
  function updateClock() {
    if (!hudClock) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    hudClock.textContent = `${hours}:${minutes}`;
  }
  setInterval(updateClock, 1000);
  updateClock();

  // --- Orbit Controls ---
  if (btnOrbitPause) {
    btnOrbitPause.addEventListener('click', () => {
      isPaused = !isPaused;
      pauseIcon.innerHTML = isPaused 
        ? '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
        : '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      pauseLabel.textContent = isPaused 
        ? (isArabic ? 'تشغيل' : 'Resume') 
        : (isArabic ? 'إيقاف' : 'Pause');
    });
  }

  if (btnOrbitReverse) {
    btnOrbitReverse.addEventListener('click', () => {
      orbitDirection *= -1;
    });
  }

  if (btnOrbitSpeed) {
    btnOrbitSpeed.addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      speedMultiplier = speeds[speedIdx];
      speedVal.textContent = `${speedMultiplier}x`;
    });
  }

  // --- Language Toggle ---
  function toggleLanguage() {
    isArabic = !isArabic;
    document.body.classList.toggle('lang-ar', isArabic);
    document.body.classList.toggle('lang-en', !isArabic);
    document.documentElement.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', isArabic ? 'ar' : 'en');

    if (langTag) langTag.textContent = isArabic ? 'EN' : 'AR';
    if (langLabel) langLabel.textContent = isArabic ? 'English' : 'العربية';

    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      el.textContent = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });

    // Update labels of items
    document.querySelectorAll('.orbit-label').forEach((el) => {
      el.textContent = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
  }

  if (btnLangToggle) {
    btnLangToggle.addEventListener('click', toggleLanguage);
  }

  // --- Modals Engine ---
  function openModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    if (modal) {
      modal.showModal();
    }
  }

  function closeModal(modal) {
    modal.close();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal]');
    if (trigger && !trigger.classList.contains('orbit-item')) {
      e.preventDefault();
      const modalId = trigger.getAttribute('data-modal');
      openModal(modalId);
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const modal = closeBtn.closest('dialog');
      if (modal) closeModal(modal);
    }
  });

  // Close modal when clicking backdrop
  document.querySelectorAll('.mirror-modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });
  });

  // Keyboard shortcut Esc
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.mirror-modal[open]').forEach(m => m.close());
    } else if (e.key === ' ') {
      // Space to toggle pause
      if (btnOrbitPause) btnOrbitPause.click();
    }
  });

  // Initialize
  createOrbitNodes();
  selectItemPreview(ORBIT_ITEMS[0]);
  requestAnimationFrame(orbitLoop);
})();
