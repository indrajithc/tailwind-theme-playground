/**
 * Streak Builder — Landing Page Scripts
 * Vanilla JS · IntersectionObserver animations · No libraries
 */

// ─── Utility: Throttle ──────────────────────────────────────────────────────
function throttle(fn, ms = 100) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn(...args); }
  };
}

// ─── 1. Navbar: shrink + bg change on scroll ────────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  const handler = throttle(() => {
    const scrolled = window.scrollY > 60;
    nav.classList.toggle('nav-scrolled', scrolled);
  }, 50);
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

// ─── 2. Smooth anchor scrolling ─────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      // close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    });
  });
}

// ─── 3. Mobile hamburger menu ───────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => menu.classList.toggle('hidden'));
}

// ─── 4. Scroll-triggered animations via IntersectionObserver ────────────────
function initScrollAnimations() {
  const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // stagger support
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('in-view'), delay);
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.anim-fade-up, .anim-fade-in, .anim-scale-in, .anim-slide-left, .anim-slide-right').forEach(el => {
    observer.observe(el);
  });
}

// ─── 5. Hero floating shapes parallax ───────────────────────────────────────
function initHeroParallax() {
  const shapes = document.querySelectorAll('.hero-shape');
  if (!shapes.length) return;
  const handler = throttle(() => {
    const y = window.scrollY;
    shapes.forEach((s, i) => {
      const speed = parseFloat(s.dataset.speed) || 0.05;
      const rotate = (y * speed * 12) % 360;
      s.style.transform = `translateY(${y * speed * -1}px) rotate(${rotate}deg)`;
    });
  }, 16);
  window.addEventListener('scroll', handler, { passive: true });
}

// ─── 6. Pricing toggle (monthly / annual) ───────────────────────────────────
function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;
  toggle.addEventListener('change', () => {
    const annual = toggle.checked;
    document.querySelectorAll('[data-monthly]').forEach(el => {
      el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
    });
    document.getElementById('billing-label').textContent = annual ? '/year' : '/mo';
  });
}

// ─── 7. Typewriter effect for hero headline ─────────────────────────────────
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['websites', 'portfolios', 'stores', 'blogs', 'apps'];
  let wordIdx = 0, charIdx = 0, deleting = false;
  function tick() {
    const current = words[wordIdx];
    el.textContent = current.substring(0, charIdx);
    if (!deleting) {
      charIdx++;
      if (charIdx > current.length) { deleting = true; setTimeout(tick, 1800); return; }
    } else {
      charIdx--;
      if (charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; }
    }
    setTimeout(tick, deleting ? 50 : 110);
  }
  tick();
}

// ─── 8. Interactive preview tabs ────────────────────────────────────────────
function initPreviewTabs() {
  const tabs = document.querySelectorAll('[data-tab]');
  const panels = document.querySelectorAll('[data-panel]');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('tab-active'));
      tab.classList.add('tab-active');
      panels.forEach(p => {
        p.classList.toggle('hidden', p.dataset.panel !== tab.dataset.tab);
        if (p.dataset.panel === tab.dataset.tab) {
          p.classList.remove('hidden');
          p.style.animation = 'fadeUp .45s ease both';
        }
      });
    });
  });
}

// ─── 9. Counter animation ───────────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.floor(target / 50));
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current.toLocaleString() + suffix;
        }, 25);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ─── Boot ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSmoothScroll();
  initMobileMenu();
  initScrollAnimations();
  initHeroParallax();
  initPricingToggle();
  initTypewriter();
  initPreviewTabs();
  initCounters();
});