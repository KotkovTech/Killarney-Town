/* ============================================
   KILLARNEY TOWN — Main JavaScript
   ============================================ */
(function () {
  'use strict';


  // === Theme (Luminous ↔ Heritage) ===
  const themeLink = document.getElementById('site-theme');
  const themeBtns = document.querySelectorAll('.theme-btn');
  const THEME_KEY = 'fe-site-theme';
  function applyTheme(name) {
    if (!themeLink || (name !== 'luminous' && name !== 'heritage')) return;
    themeLink.setAttribute('href', name === 'heritage' ? 'css/style-heritage.css' : 'css/style.css');
    try { localStorage.setItem(THEME_KEY, name); } catch (e) {}
    themeBtns.forEach((btn) => {
      const on = btn.getAttribute('data-theme') === name;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  let stored = 'luminous';
  try { stored = localStorage.getItem(THEME_KEY) || 'luminous'; } catch (e) {}
  applyTheme(stored === 'heritage' ? 'heritage' : 'luminous');
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-theme')));
  });

  // === Loader ===
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    if (loader) loader.classList.add('hidden');
    setTimeout(() => {
      document.querySelectorAll('.hero-eyebrow, .hero-title, .hero-subtitle, .hero-scroll')
        .forEach(el => el.classList.add('visible'));
    }, 100);
  };
  window.addEventListener('load', () => setTimeout(hideLoader, 1200));
  setTimeout(hideLoader, 4000);

  // === Custom House Cursor (desktop only) ===
  const cursorHouse = document.getElementById('cursor-house');
  const cursorTrail = document.getElementById('cursor-trail');
  if (cursorHouse && cursorTrail && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorHouse.style.left = mouseX + 'px';
      cursorHouse.style.top  = mouseY + 'px';
      cursorHouse.classList.add('active');
      cursorTrail.classList.add('active');
    });
    (function animateTrail() {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      cursorTrail.style.left = trailX + 'px';
      cursorTrail.style.top  = trailY + 'px';
      requestAnimationFrame(animateTrail);
    })();
    document.querySelectorAll('a, button, .carousel-slide, .detail-card, .stat-item, .theme-btn')
      .forEach(el => {
        el.addEventListener('mouseenter', () => { cursorHouse.classList.add('hovering'); cursorTrail.classList.add('hovering'); });
        el.addEventListener('mouseleave', () => { cursorHouse.classList.remove('hovering'); cursorTrail.classList.remove('hovering'); });
      });
    document.addEventListener('mousedown', () => cursorHouse.classList.add('clicking'));
    document.addEventListener('mouseup',   () => cursorHouse.classList.remove('clicking'));
    document.addEventListener('mouseleave',() => { cursorHouse.classList.remove('active'); cursorTrail.classList.remove('active'); });
  }

  // === Nav scroll ===
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.pageYOffset > 60);
  }, { passive: true });

  // === Mobile Menu ===
  const menuBtn   = document.getElementById('nav-menu-btn');
  const navLinks  = document.getElementById('nav-links');
  const navOverlay= document.getElementById('nav-overlay');
  if (menuBtn && navLinks) {
    const toggleMenu = () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.classList.toggle('active', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen);
      if (navOverlay) navOverlay.classList.toggle('active', isOpen);
    };
    menuBtn.addEventListener('click', toggleMenu);
    if (navOverlay) navOverlay.addEventListener('click', toggleMenu);
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
      if (navOverlay) navOverlay.classList.remove('active');
    }));
  }

  // === Scroll Animations ===
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => io.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  // ============================================================
  // === CAROUSEL — CSS scroll-snap based, zero layout math ====
  // ============================================================
  const wrapper    = document.querySelector('.carousel-track-wrapper');
  const track      = document.getElementById('carousel-track');
  const prevBtn    = document.getElementById('carousel-prev');
  const nextBtn    = document.getElementById('carousel-next');
  const dotsWrap   = document.getElementById('carousel-dots');
  const captionEl  = document.getElementById('carousel-caption');
  const slides     = track ? Array.from(track.querySelectorAll('.carousel-slide')) : [];

  if (wrapper && track && slides.length) {
    // Scroll one slide width at a time
    function getSlideWidth() {
      return slides[0].getBoundingClientRect().width + 20; // 20 = gap
    }

    function getCurrentIndex() {
      return Math.round(wrapper.scrollLeft / getSlideWidth());
    }

    function scrollToSlide(idx) {
      const max = slides.length - 1;
      idx = Math.max(0, Math.min(idx, max));
      wrapper.scrollTo({ left: idx * getSlideWidth(), behavior: 'smooth' });
    }

    // Arrow buttons
    if (prevBtn) prevBtn.addEventListener('click', () => scrollToSlide(getCurrentIndex() - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToSlide(getCurrentIndex() + 1));

    // Dots
    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const d = document.createElement('button');
        d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', `Slide ${i + 1}`);
        d.addEventListener('click', () => scrollToSlide(i));
        dotsWrap.appendChild(d);
      });
    }
    buildDots();

    // Update dots + caption on scroll (debounced)
    let scrollTimer;
    wrapper.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = getCurrentIndex();
        dotsWrap && dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
        if (captionEl && slides[idx]) captionEl.textContent = slides[idx].getAttribute('data-caption') || '';
      }, 50);
    }, { passive: true });

    // Lightbox click — ignore if scrolling
    let touchMoved = false;
    wrapper.addEventListener('touchstart', () => { touchMoved = false; }, { passive: true });
    wrapper.addEventListener('touchmove',  () => { touchMoved = true;  }, { passive: true });
  }

  // === Lightbox ===
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightbox-img');
  const lightboxClose= document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let currentIdx = 0;
  const images = [];

  slides.forEach((slide, i) => {
    const img = slide.querySelector('img');
    if (img) {
      images.push({ src: img.src, alt: img.alt });
      slide.addEventListener('click', () => {
        if (typeof touchMoved !== 'undefined' && touchMoved) return; // skip if swiping
        openLightbox(i);
      });
    }
  });

  function openLightbox(idx) {
    if (!lightbox) return;
    currentIdx = idx; updateLightboxImage();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function updateLightboxImage() {
    if (lightboxImg && images[currentIdx]) { lightboxImg.src = images[currentIdx].src; lightboxImg.alt = images[currentIdx].alt; }
    if (lightboxCounter) lightboxCounter.textContent = `${currentIdx + 1} / ${images.length}`;
  }
  function prevImage() { currentIdx = (currentIdx - 1 + images.length) % images.length; updateLightboxImage(); }
  function nextImage() { currentIdx = (currentIdx + 1) % images.length; updateLightboxImage(); }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext)  lightboxNext.addEventListener('click', nextImage);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // === Parallax on Hero ===
  const heroImg = document.querySelector('.hero-bg img');
  if (heroImg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const s = window.pageYOffset;
      if (s < window.innerHeight) heroImg.style.transform = `scale(1.05) translateY(${s * 0.12}px)`;
    }, { passive: true });
  }

})();
