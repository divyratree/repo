/* =============================================
   SHARRAZ CAFÉ — JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  // ── NAVBAR SCROLL ──────────────────────────
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── HAMBURGER / MOBILE NAV ─────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translateY(7px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      });
    });
  }

  // ── SMOOTH SCROLL ─────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── MENU TABS ─────────────────────────────
  const tabBtns     = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.menu-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const activeContent = document.querySelector(`.menu-tab-content[data-content="${target}"]`);
      if (activeContent) activeContent.classList.add('active');
    });
  });

  // ── SCROLL REVEAL ─────────────────────────
  const revealElements = document.querySelectorAll(
    '.about-img-wrap, .about-content, .menu-card, .review-card, ' +
    '.feature-item, .gallery-item, .contact-info, .contact-form-wrap, ' +
    '.section-header'
  );

  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger siblings inside grids
    const parent = el.parentElement;
    const siblings = Array.from(parent.children);
    const idx = siblings.indexOf(el);
    if (idx > 0 && idx < 4) el.classList.add(`reveal-delay-${idx}`);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── ACTIVE NAV LINK ON SCROLL ─────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksAll.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--gold)'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // ── SET MIN DATE FOR FORM ──────────────────
  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  // ── HERO PARALLAX ─────────────────────────
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(1) translateY(${scrollY * 0.25}px)`;
      }
    }, { passive: true });
  }

  // ── GALLERY LIGHTBOX (simple) ─────────────
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img   = item.querySelector('img');
      const label = item.querySelector('.gallery-overlay span')?.textContent || '';
      openLightbox(img.src, label);
    });
  });

  function openLightbox(src, caption) {
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.style.cssText = `
      position:fixed;inset:0;z-index:9999;
      background:rgba(13,11,8,0.95);
      display:flex;flex-direction:column;
      align-items:center;justify-content:center;
      cursor:pointer;padding:24px;
      animation:fadeIn 0.3s ease;
    `;
    lb.innerHTML = `
      <img src="${src}" alt="${caption}"
        style="max-width:90vw;max-height:80vh;object-fit:contain;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,0.5);" />
      <p style="color:rgba(255,255,255,0.6);margin-top:16px;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.1rem;">${caption}</p>
      <button style="position:absolute;top:20px;right:24px;background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;line-height:1;">&times;</button>
    `;
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.tagName === 'BUTTON') {
        lb.style.animation = 'none';
        lb.style.opacity   = '0';
        lb.style.transition = 'opacity 0.2s ease';
        setTimeout(() => lb.remove(), 200);
      }
    });
    document.body.appendChild(lb);
  }

  // ── COUNTER ANIMATION ─────────────────────
  function animateCount(el, target, suffix = '') {
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.stat-num');
        nums.forEach(num => {
          const text = num.textContent.trim();
          const match = text.match(/^(\d+)/);
          if (match) {
            const val    = parseInt(match[1]);
            const suffix = text.replace(match[1], '');
            num.textContent = '0' + suffix;
            animateCount(num, val, suffix);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsBlock = document.querySelector('.about-stats');
  if (statsBlock) statsObserver.observe(statsBlock);

  // ── CURSOR GLOW (desktop only) ─────────────
  if (window.matchMedia('(pointer:fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:fixed;pointer-events:none;z-index:9998;
      width:300px;height:300px;border-radius:50%;
      background:radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%);
      transform:translate(-50%,-50%);
      transition:opacity 0.3s ease;
    `;
    document.body.appendChild(glow);
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    }, { passive: true });
  }

  console.log('%cWelcome to Sharraz Café 🍕☕', 'color:#c9a96e;font-size:18px;font-weight:bold;');
});

// ── FORM SUBMIT ────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const btn     = document.getElementById('btn-form-submit');

  btn.textContent = 'Confirming...';
  btn.disabled    = true;

  setTimeout(() => {
    form.style.display    = 'none';
    success.style.display = 'block';
    success.style.animation = 'fadeUp 0.5s ease forwards';
  }, 1200);
}
