/* ============================================================
   HARI OM ELECTRICIAN – JAVASCRIPT
   ============================================================ */

(function () {
  'use strict';

  /* ── Sticky Header ── */
  const header = document.getElementById('header');
  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    toggleBackToTop();
    highlightNavLink();
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ── Mobile Nav ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── Active Nav Link Highlight ── */
  const sections = document.querySelectorAll('section[id]');
  function highlightNavLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  /* ── Smooth Scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Back to Top ── */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Reveal on Scroll (Intersection Observer) ── */
  const revealItems = document.querySelectorAll(
    '.service-card, .client-card, .team-card, .why-card, .info-block, .about-text, .about-list li'
  );
  revealItems.forEach(el => el.classList.add('reveal'));

  // Give each section its own reveal style for visual variety.
  document.querySelectorAll('.why-grid .why-card').forEach(el => el.classList.add('reveal-flip'));
  document.querySelectorAll('.services-grid .service-card').forEach(el => el.classList.add('reveal-zoom'));
  document.querySelectorAll('.about-text, .about-list li').forEach(el => el.classList.add('reveal-left'));
  document.querySelectorAll('.team-cards .team-card').forEach(el => el.classList.add('reveal-right'));
  document.querySelectorAll('.clients-grid .client-card').forEach(el => el.classList.add('reveal-zoom'));
  document.querySelectorAll('.contact-info .info-block, .contact-form').forEach(el => el.classList.add('reveal-tilt'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger delay for grid children
          const delay = (entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Assign stagger delays for grid items
  const grids = [
    document.querySelectorAll('.services-grid .service-card'),
    document.querySelectorAll('.clients-grid .client-card'),
    document.querySelectorAll('.why-grid .why-card'),
  ];
  grids.forEach(group => {
    group.forEach((el, i) => {
      el.dataset.delay = i * 80;
    });
  });

  revealItems.forEach(el => revealObserver.observe(el));

  /* ── 3D Card Tilt (desktop pointers only) ── */
  const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canTilt) {
    const tiltCards = document.querySelectorAll('.service-card, .client-card, .team-card, .why-card, .info-block, .contact-form, .about-text, .footer-brand');

    tiltCards.forEach(card => {
      let rafId = null;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 14;
        const rotateX = (0.5 - y) * 12;
        const lift = card.classList.contains('service-card') ? -8
          : card.classList.contains('client-card') ? -6
            : card.classList.contains('team-card') ? -4
              : card.classList.contains('why-card') ? -6
                : card.classList.contains('info-block') ? -4
                  : card.classList.contains('about-text') ? -5
                    : card.classList.contains('footer-brand') ? -3
                      : -5;

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.transform = `translateY(${lift}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ── Hero 3D Scene Parallax ── */
  const heroScene = document.querySelector('.hero-3d-scene');
  const cube = document.getElementById('energyCube');
  if (heroScene && cube && canTilt) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroScene.style.transform = `translateY(-50%) translate3d(${x}px, ${y}px, 0)`;
      cube.style.filter = `drop-shadow(${-x * 0.7}px ${y * 0.7}px 16px rgba(14,165,233,0.35))`;
    }, { passive: true });
  }

  /* ── Animated Counter (Stats) ── */
  function animateCounter(el, target, duration) {
    let start = 0;
    const suffix = el.textContent.replace(/[0-9]/g, '');
    const step   = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const value    = Math.floor(progress * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el      = entry.target;
          const raw     = el.textContent;
          const numMatch = raw.match(/\d+/);
          if (numMatch) {
            animateCounter(el, parseInt(numMatch[0]), 1800);
          }
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNums.forEach(el => counterObserver.observe(el));

  /* ── Contact Form (opens WhatsApp / mailto fallback) ── */
  const form        = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const pincodeInput = document.getElementById('pincode');
  const locationInput = document.getElementById('location');

  pincodeInput.addEventListener('input', () => {
    const pin = pincodeInput.value.replace(/\D/g, '').slice(0, 6);
    pincodeInput.value = pin;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const pincode = pincodeInput.value.trim();
    const location = locationInput.value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone) {
      shakeField(!name ? 'name' : 'phone');
      return;
    }
    if (pincode && pincode.length !== 6) {
      shakeField('pincode');
      return;
    }
    if (!location) {
      shakeField('location');
      return;
    }

    // Compose WhatsApp message
    const text = [
      `*New Enquiry – Hari Om Electrician*`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      pincode ? `Pincode: ${pincode}` : '',
      location ? `Location: ${location}` : '',
      service ? `Service: ${service}` : '',
      message  ? `Message: ${message}` : '',
    ].filter(Boolean).join('%0A');

    const waURL = `https://wa.me/918756307410?text=${text}`;
    window.open(waURL, '_blank');

    // Show success
    formSuccess.classList.add('show');
    form.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 6000);
  });

  function shakeField(id) {
    const el = document.getElementById(id);
    el.style.borderColor = '#dc3545';
    el.style.animation   = 'shake 0.4s ease';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.animation   = '';
    }, 600);
  }

  // Add shake keyframe dynamically
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25%       { transform: translateX(-6px); }
      75%       { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(styleSheet);

  /* ── Year in footer (auto update) ── */
  const yearEl = document.querySelector('.footer-bottom');
  if (yearEl) {
    yearEl.innerHTML = yearEl.innerHTML.replace(
      /\d{4}/,
      new Date().getFullYear()
    );
  }

})();
