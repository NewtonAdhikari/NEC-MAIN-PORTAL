/* ==========================================================================
   NEC PREP — main.js
   Page loader, back-to-top button, toast notifications and safe handling
   of the two Google Form registration links while they await real URLs.
   ========================================================================== */
(function () {
  'use strict';

  var SUPPORT_EMAIL = 'dev@newtonadhikari.cc.cd';
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('show');
    }, 5600);
  }

  /* ---------- Page loader ---------- */
  var loader = document.getElementById('page-loader');

  function hideLoader() {
    if (!loader || loader.classList.contains('done')) return;
    loader.classList.add('done');
    document.body.classList.remove('is-loading');
    window.setTimeout(function () {
      if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    }, 700);
  }

  document.body.classList.add('is-loading');
  if (document.readyState === 'complete') {
    window.setTimeout(hideLoader, 250);
  } else {
    window.addEventListener('load', function () {
      window.setTimeout(hideLoader, 250);
    });
  }
  /* Safety net: never trap the reader behind the loader */
  window.setTimeout(hideLoader, 3200);

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById('back-to-top');
  var bttTicking = false;

  function toggleBackToTop() {
    var y = window.scrollY || window.pageYOffset;
    if (backToTop) backToTop.classList.toggle('visible', y > 620);
    bttTicking = false;
  }

  window.addEventListener('scroll', function () {
    if (!bttTicking) {
      window.requestAnimationFrame(toggleBackToTop);
      bttTicking = true;
    }
  }, { passive: true });
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
      var brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---------- Registration Google Form links ----------
     While the administrator has not supplied the real Google Form URLs,
     the href values contain the placeholders FREE_REGISTRATION_FORM_URL and
     PAID_REGISTRATION_FORM_URL. Clicking such a link shows a clear notice
     instead of navigating to a dead address. As soon as the placeholder is
     replaced in index.html, the link navigates normally in a new tab. */
  var PLACEHOLDER_PATTERN = /_FORM_URL/;
  var placeholderLinks = document.querySelectorAll('a[data-placeholder-link]');

  placeholderLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href') || '';
      if (!PLACEHOLDER_PATTERN.test(href)) return; /* real URL set — navigate normally */

      e.preventDefault();
      var which = /PAID/i.test(href) ? 'paid' : 'free';
      showToast(
        'The ' + which + ' registration Google Form is not linked yet — the administrator ' +
        'will activate it soon. Meanwhile, please email ' + SUPPORT_EMAIL + ' for assistance.'
      );
    });
  });

  if (placeholderLinks.length) {
    var stillPlaceholder = 0;
    placeholderLinks.forEach(function (link) {
      if (PLACEHOLDER_PATTERN.test(link.getAttribute('href') || '')) stillPlaceholder++;
    });
    if (stillPlaceholder > 0) {
      console.info(
        '[NEC PREP] ' + stillPlaceholder +
        ' registration link(s) still use placeholder URLs. Replace FREE_REGISTRATION_FORM_URL and PAID_REGISTRATION_FORM_URL in index.html to activate them.'
      );
    }
  }
})();
