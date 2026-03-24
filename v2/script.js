/**
 * Streak Builder — Apple-style GSAP Scroll Animations
 * GSAP 3 + ScrollTrigger + Lenis Smooth Scroll
 * ─────────────────────────────────────────────────────
 */

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
  initLenis();
  initNavbar();
  initMobileMenu();
  initHeroAnimations();
  initTextReveals();
  initParallaxImages();
  initFeatureCards();
  initHorizontalScroll();
  initProductShowcase();
  initPinnedStats();
  initTestimonials();
  initPricingCards();
  initCtaBanner();
  initFooterReveal();
  initMagneticButtons();
  initSmoothAnchors();
  initVideoScrub();
  ScrollTrigger.refresh();
});

/* ═══════════════════════════════════════════════════════════
   1. LENIS SMOOTH SCROLL
   ═══════════════════════════════════════════════════════════ */
let lenis;
function initLenis() {
  lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ═══════════════════════════════════════════════════════════
   2. NAVBAR — scroll-aware hide/show + blur bg
   ═══════════════════════════════════════════════════════════ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  let lastY = 0;
  ScrollTrigger.create({
    onUpdate: self => {
      const y = self.scroll();
      nav.classList.toggle('nav-scrolled', y > 80);
      if (y > 400 && y > lastY) gsap.to(nav, { yPercent: -110, duration: 0.35, ease: 'power2.inOut' });
      else gsap.to(nav, { yPercent: 0, duration: 0.35, ease: 'power2.inOut' });
      lastY = y;
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   3. MOBILE MENU — animated hamburger
   ═══════════════════════════════════════════════════════════ */
function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  const lines = btn.querySelectorAll('span');
  let open = false;
  btn.addEventListener('click', () => {
    open = !open;
    if (open) {
      menu.classList.remove('pointer-events-none');
      gsap.to(menu, { opacity: 1, duration: 0.3 });
      gsap.to(lines[0], { rotate: 45, y: 8, duration: 0.3 });
      gsap.to(lines[1], { opacity: 0, duration: 0.15 });
      gsap.to(lines[2], { rotate: -45, y: -8, duration: 0.3 });
      gsap.from(menu.querySelectorAll('a'), { y: 20, opacity: 0, stagger: 0.06, duration: 0.4, ease: 'power2.out', delay: 0.1 });
    } else {
      gsap.to(menu, { opacity: 0, duration: 0.25, onComplete: () => menu.classList.add('pointer-events-none') });
      gsap.to(lines[0], { rotate: 0, y: 0, duration: 0.3 });
      gsap.to(lines[1], { opacity: 1, duration: 0.3 });
      gsap.to(lines[2], { rotate: 0, y: 0, duration: 0.3 });
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   4. HERO — cinematic entrance + parallax
   ═══════════════════════════════════════════════════════════ */
function initHeroAnimations() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('#hero-eyebrow', { y: 30, opacity: 0, duration: 0.8, delay: 0.2 })
    .from('.hero-line', { y: 90, opacity: 0, rotateX: 15, stagger: 0.13, duration: 1.1 }, '-=0.4')
    .from('#hero-subtitle', { y: 30, opacity: 0, duration: 0.8 }, '-=0.6')
    .from('#hero-cta-row > *', { y: 20, opacity: 0, stagger: 0.1, duration: 0.7 }, '-=0.5')
    .from('#hero-device', { y: 100, opacity: 0, scale: 0.92, duration: 1.4, ease: 'power2.out' }, '-=0.7')
    .from('.hero-glow', { scale: 0, opacity: 0, duration: 2, ease: 'power2.out' }, '-=1.4');

  // Hero parallax on scroll
  gsap.to('#hero-device', { y: -120, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1.5 } });
  gsap.to('#hero-content', { scale: 0.85, opacity: 0, filter: 'blur(8px)', scrollTrigger: { trigger: hero, start: '55% top', end: 'bottom top', scrub: 1 } });

  // Typewriter
  typeWriter();
}

function typeWriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['websites', 'products', 'portfolios', 'experiences', 'stores'];
  let idx = 0;
  function animate() {
    const word = words[idx];
    const tl = gsap.timeline({ onComplete: () => { idx = (idx + 1) % words.length; setTimeout(animate, 150); } });
    for (let i = 0; i <= word.length; i++) tl.to(el, { duration: 0.07, onStart: () => { el.textContent = word.substring(0, i); } });
    tl.to({}, { duration: 1.6 });
    for (let i = word.length; i >= 0; i--) tl.to(el, { duration: 0.04, onStart: () => { el.textContent = word.substring(0, i); } });
  }
  animate();
}

/* ═══════════════════════════════════════════════════════════
   5. TEXT REVEALS — generic utility
   ═══════════════════════════════════════════════════════════ */
function initTextReveals() {
  document.querySelectorAll('.reveal-text').forEach(el => {
    gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  document.querySelectorAll('.reveal-up').forEach(el => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.8, delay: parseFloat(el.dataset.delay || 0), ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  document.querySelectorAll('.reveal-scale').forEach(el => {
    gsap.from(el, { scale: 0.88, opacity: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
}

/* ═══════════════════════════════════════════════════════════
   6. PARALLAX IMAGES
   ═══════════════════════════════════════════════════════════ */
function initParallaxImages() {
  document.querySelectorAll('.parallax-img').forEach(img => {
    gsap.to(img, {
      y: () => (parseFloat(img.dataset.speed || 0.2)) * -100,
      ease: 'none',
      scrollTrigger: { trigger: img.closest('section') || img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   7. FEATURE CARDS — staggered pop-in
   ═══════════════════════════════════════════════════════════ */
function initFeatureCards() {
  const cards = document.querySelectorAll('.feature-card');
  if (!cards.length) return;
  gsap.from(cards, {
    y: 70, opacity: 0, scale: 0.93, stagger: { each: 0.09, from: 'start' },
    duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: cards[0].closest('.feature-grid') || cards[0].parentElement, start: 'top 78%' }
  });
}

/* ═══════════════════════════════════════════════════════════
   8. HORIZONTAL SCROLL — pinned sideways gallery
   ═══════════════════════════════════════════════════════════ */
function initHorizontalScroll() {
  const section = document.getElementById('horizontal-section');
  const track = document.getElementById('horizontal-track');
  if (!section || !track) return;

  const panels = track.querySelectorAll('.h-panel');
  const totalScroll = track.scrollWidth - window.innerWidth;

  gsap.to(track, {
    x: () => -totalScroll,
    ease: 'none',
    scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => `+=${totalScroll}`, invalidateOnRefresh: true }
  });

  // reveal each panel's inner content
  panels.forEach(panel => {
    const inner = panel.querySelector('.h-panel-inner');
    if (!inner) return;
    gsap.from(inner, { opacity: 0, scale: 0.9, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: panel, start: 'left 85%', containerAnimation: undefined, toggleActions: 'play none none none' } });
  });
}

/* ═══════════════════════════════════════════════════════════
   9. PRODUCT SHOWCASE — Apple-style zoom into screen
   ═══════════════════════════════════════════════════════════ */
function initProductShowcase() {
  const section = document.getElementById('product-showcase');
  if (!section) return;

  const device = section.querySelector('.showcase-device');
  const labels = section.querySelectorAll('.showcase-label');

  // Pin section, zoom device from small to full
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 1,
    }
  });

  tl.fromTo(device,
    { scale: 0.55, borderRadius: '2.5rem', y: 0 },
    { scale: 1, borderRadius: '0rem', y: 0, duration: 1, ease: 'none' }
  );

  // stagger labels in
  labels.forEach((label, i) => {
    tl.fromTo(label, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.3 + i * 0.15);
  });

  // then slowly scroll inner content
  const inner = device.querySelector('.showcase-inner-scroll');
  if (inner) {
    tl.to(inner, { y: '-30%', duration: 1.5, ease: 'none' }, 0.5);
  }
}

/* ═══════════════════════════════════════════════════════════
   10. PINNED STATS — counters
   ═══════════════════════════════════════════════════════════ */
function initPinnedStats() {
  const section = document.getElementById('pinned-stats');
  if (!section) return;
  section.querySelectorAll('.stat-item').forEach(item => {
    gsap.from(item, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 85%' } });
  });
  section.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const obj = { val: 0 };
    gsap.to(obj, { val: target, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString() + suffix; } });
  });
}

/* ═══════════════════════════════════════════════════════════
   11. TESTIMONIALS
   ═══════════════════════════════════════════════════════════ */
function initTestimonials() {
  const cards = document.querySelectorAll('.testimonial-card');
  if (!cards.length) return;
  gsap.from(cards, { y: 50, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: cards[0].parentElement, start: 'top 80%' } });
}

/* ═══════════════════════════════════════════════════════════
   12. PRICING
   ═══════════════════════════════════════════════════════════ */
function initPricingCards() {
  const cards = document.querySelectorAll('.pricing-card');
  if (!cards.length) return;
  gsap.from(cards, { y: 60, opacity: 0, scale: 0.95, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: cards[0].parentElement, start: 'top 80%' } });

  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;
  toggle.addEventListener('change', () => {
    const annual = toggle.checked;
    document.querySelectorAll('[data-monthly]').forEach(el => {
      gsap.to(el, { opacity: 0, y: -10, duration: 0.2, onComplete: () => { el.textContent = annual ? el.dataset.annual : el.dataset.monthly; gsap.to(el, { opacity: 1, y: 0, duration: 0.3 }); } });
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   13. CTA BANNER
   ═══════════════════════════════════════════════════════════ */
function initCtaBanner() {
  const s = document.getElementById('cta-banner');
  if (!s) return;
  gsap.from(s.querySelectorAll('.cta-reveal'), { y: 50, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 75%' } });
  const glow = s.querySelector('.cta-glow');
  if (glow) gsap.to(glow, { scale: 1.4, opacity: 0.5, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
}

/* ═══════════════════════════════════════════════════════════
   14. FOOTER
   ═══════════════════════════════════════════════════════════ */
function initFooterReveal() {
  const cols = document.querySelectorAll('.footer-col');
  if (!cols.length) return;
  gsap.from(cols, { y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: cols[0].parentElement, start: 'top 88%' } });
}

/* ═══════════════════════════════════════════════════════════
   15. MAGNETIC BUTTONS
   ═══════════════════════════════════════════════════════════ */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' }));
  });
}

/* ═══════════════════════════════════════════════════════════
   16. SMOOTH ANCHORS
   ═══════════════════════════════════════════════════════════ */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t && lenis) lenis.scrollTo(t, { offset: -80, duration: 1.5 });
      // close mobile menu
      const menu = document.getElementById('mobile-menu');
      if (menu && !menu.classList.contains('pointer-events-none')) {
        gsap.to(menu, { opacity: 0, duration: 0.25, onComplete: () => menu.classList.add('pointer-events-none') });
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   17. VIDEO FRAME SCRUB (canvas-based)
   ═══════════════════════════════════════════════════════════ */
function initVideoScrub() {
  const canvas = document.getElementById('frame-canvas');
  const section = document.getElementById('frame-sequence');
  if (!canvas || !section) return;

  const ctx = canvas.getContext('2d');
  const frameCount = 60;
  const frames = [];
  let loadedCount = 0;

  // Generate gradient frames procedurally (no external video needed)
  for (let i = 0; i < frameCount; i++) {
    const img = document.createElement('canvas');
    img.width = 1280;
    img.height = 720;
    const c = img.getContext('2d');

    const progress = i / (frameCount - 1);

    // Animated gradient background
    const grad = c.createLinearGradient(0, 0, 1280 * (0.5 + progress * 0.5), 720);
    grad.addColorStop(0, `hsl(${80 + progress * 60}, 70%, ${8 + progress * 5}%)`);
    grad.addColorStop(0.5, `hsl(${140 + progress * 40}, 60%, ${10 + progress * 4}%)`);
    grad.addColorStop(1, `hsl(${200 + progress * 50}, 50%, ${6 + progress * 3}%)`);
    c.fillStyle = grad;
    c.fillRect(0, 0, 1280, 720);

    // Grid
    c.strokeStyle = `rgba(200,255,46,${0.03 + progress * 0.04})`;
    c.lineWidth = 1;
    for (let x = 0; x < 1280; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 720); c.stroke(); }
    for (let y = 0; y < 720; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }

    // Floating orbs
    for (let o = 0; o < 5; o++) {
      const ox = 200 + o * 220 + Math.sin(progress * Math.PI * 2 + o) * 60;
      const oy = 200 + Math.cos(progress * Math.PI * 2 + o * 1.5) * 100;
      const radius = 40 + o * 15 + progress * 20;
      const orbGrad = c.createRadialGradient(ox, oy, 0, ox, oy, radius);
      orbGrad.addColorStop(0, `rgba(200,255,46,${0.15 + progress * 0.1})`);
      orbGrad.addColorStop(1, 'transparent');
      c.fillStyle = orbGrad;
      c.beginPath();
      c.arc(ox, oy, radius, 0, Math.PI * 2);
      c.fill();
    }

    // Central mock UI frame
    const uiAlpha = Math.min(1, progress * 2.5);
    c.save();
    c.globalAlpha = uiAlpha;
    const uw = 600 + progress * 100;
    const uh = 360 + progress * 40;
    const ux = (1280 - uw) / 2;
    const uy = (720 - uh) / 2;

    // Device frame
    c.fillStyle = `rgba(20,20,18,${0.9})`;
    c.beginPath();
    c.roundRect(ux, uy, uw, uh, 16);
    c.fill();
    c.strokeStyle = `rgba(200,255,46,${0.2 + progress * 0.2})`;
    c.lineWidth = 1.5;
    c.stroke();

    // Title bar dots
    c.fillStyle = 'rgba(255,100,100,0.7)'; c.beginPath(); c.arc(ux + 24, uy + 18, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,200,50,0.7)'; c.beginPath(); c.arc(ux + 42, uy + 18, 5, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(100,220,100,0.7)'; c.beginPath(); c.arc(ux + 60, uy + 18, 5, 0, Math.PI * 2); c.fill();

    // Mock content bars
    const barY = uy + 50;
    for (let b = 0; b < 4; b++) {
      const barWidth = (uw - 60) * (0.3 + Math.random() * 0.5) * Math.min(1, progress * 3 - b * 0.3);
      if (barWidth > 0) {
        c.fillStyle = b === 0 ? `rgba(200,255,46,${0.3 + progress * 0.2})` : `rgba(255,255,255,${0.06 + progress * 0.04})`;
        c.beginPath();
        c.roundRect(ux + 30, barY + b * 30, Math.max(0, barWidth), b === 0 ? 16 : 8, 4);
        c.fill();
      }
    }

    // Mock cards row
    const cardY = barY + 150;
    for (let cd = 0; cd < 3; cd++) {
      const cardAlpha = Math.min(1, progress * 3 - 0.5 - cd * 0.2);
      if (cardAlpha > 0) {
        c.globalAlpha = cardAlpha * uiAlpha;
        const cw = (uw - 90) / 3;
        const cx = ux + 30 + cd * (cw + 15);
        c.fillStyle = `rgba(200,255,46,${0.05 + progress * 0.05})`;
        c.strokeStyle = `rgba(200,255,46,${0.1 + progress * 0.1})`;
        c.beginPath();
        c.roundRect(cx, cardY, cw, 80 + progress * 20, 10);
        c.fill();
        c.stroke();
      }
    }

    c.restore();

    // Large text overlay
    c.save();
    c.globalAlpha = Math.max(0, 1 - progress * 2.5);
    c.fillStyle = '#f0efed';
    c.font = 'bold 72px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText('Streak Builder', 640, 380);
    c.restore();

    frames.push(img);
  }

  // Set canvas size
  function resize() {
    canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio, 2);
    canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio, 2);
    render(currentFrame);
  }

  let currentFrame = 0;
  function render(frameIdx) {
    const f = frames[Math.min(frameIdx, frameCount - 1)];
    if (!f) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(f, 0, 0, canvas.width, canvas.height);
  }

  window.addEventListener('resize', resize);
  resize();
  render(0);

  // Scroll-scrub frames
  const obj = { frame: 0 };
  gsap.to(obj, {
    frame: frameCount - 1,
    snap: 'frame',
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=300%',
      pin: true,
      scrub: 0.8,
    },
    onUpdate: () => {
      currentFrame = Math.round(obj.frame);
      render(currentFrame);
    }
  });

  // Overlay text animations
  const overlayItems = section.querySelectorAll('.frame-overlay-text');
  overlayItems.forEach((item, i) => {
    const startPct = parseFloat(item.dataset.start || (20 + i * 25));
    const endPct = parseFloat(item.dataset.end || (startPct + 18));
    gsap.fromTo(item,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: `${startPct}% top`, end: `${startPct + 8}% top`, scrub: true }
      }
    );
    gsap.to(item,
      { opacity: 0, y: -30,
        scrollTrigger: { trigger: section, start: `${endPct - 5}% top`, end: `${endPct}% top`, scrub: true }
      }
    );
  });
}