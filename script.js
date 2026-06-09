/* =========================================================================
   Isabelle Viennois — small, dependency-free script
   - sticky nav state on scroll
   - mobile nav toggle
   - fade-in-on-scroll reveal
   - simple lightbox (image gallery)
   - inquire form -> mailto fallback
   - work "Inquire" buttons pre-fill the form
   ========================================================================= */

(function () {
  'use strict';

  /* -------- 1. Sticky nav state -------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------- 2. Mobile nav toggle -------- */
  const toggle = document.querySelector('.nav__toggle');
  const navLinks = document.getElementById('primary-nav');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // close after clicking a link
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* -------- 3. Reveal-on-scroll -------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------- 4. Lightbox -------- */
  const lightbox = document.getElementById('lightbox');
  const lbImage  = lightbox && lightbox.querySelector('.lightbox__image');
  const lbTitle  = document.getElementById('lightbox-title');
  const lbMeta   = document.getElementById('lightbox-meta');
  const lbClose  = lightbox && lightbox.querySelector('.lightbox__close');
  let lastFocus = null;

  function openLightbox(src, alt, title, caption) {
    if (!lightbox || !lbImage) return;
    lbImage.src = src;
    lbImage.alt = alt || title || '';
    if (lbTitle) lbTitle.textContent = title || '';
    if (lbMeta)  lbMeta.textContent  = caption || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lbImage) lbImage.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-lightbox-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src     = btn.getAttribute('data-src');
      const title   = btn.getAttribute('data-title');
      const caption = btn.getAttribute('data-caption');
      const innerImg = btn.querySelector('img');
      const alt = innerImg ? innerImg.getAttribute('alt') : title;
      openLightbox(src, alt, title, caption);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* -------- 5. "Inquire" buttons pre-fill the form -------- */
  document.querySelectorAll('.work__cta').forEach((cta) => {
    cta.addEventListener('click', () => {
      const work = cta.getAttribute('data-work');
      if (!work) return;
      const field = document.getElementById('iq-work');
      if (field) {
        field.value = work;
        // subtle: focus the next field after a short delay so user lands on Message
        setTimeout(() => {
          const msg = document.getElementById('iq-message');
          if (msg) msg.focus();
        }, 600);
      }
    });
  });

  /* -------- 6. Inquire form -> mailto -------- */
  // EDIT: change the email below to the real one.
  const RECIPIENT_EMAIL = 'contact@example.com';

  const form = document.getElementById('inquire-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name    = (data.get('name')    || '').toString().trim();
      const email   = (data.get('email')   || '').toString().trim();
      const work    = (data.get('work')    || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      // simple, non-blocking validation
      if (!name || !email || !message) {
        form.reportValidity();
        return;
      }

      const subject = work
        ? `Enquiry — Isabelle Viennois — ${work}`
        : 'Enquiry — Isabelle Viennois';

      const bodyLines = [
        `From: ${name} <${email}>`,
        work ? `Work of interest: ${work}` : null,
        '',
        message,
      ].filter(Boolean);

      const mailto =
        'mailto:' + encodeURIComponent(RECIPIENT_EMAIL) +
        '?subject=' + encodeURIComponent(subject) +
        '&body='    + encodeURIComponent(bodyLines.join('\n'));

      window.location.href = mailto;
    });
  }
})();
