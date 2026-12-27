/* ==========================================================================
   NEC PREP — navigation.js
   Sticky header state, mobile navigation overlay, student-login dropdown,
   smooth scrolling and active section highlighting.
   ========================================================================== */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-menu');
  var backdrop = document.querySelector('.nav-backdrop');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var dropdown = document.querySelector('[data-dropdown]');
  var dropdownToggle = dropdown ? dropdown.querySelector('.dropdown-toggle') : null;
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky header state ---------- */
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 30);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var lastFocused = null;

  function isMenuOpen() {
    return mobileNav && mobileNav.classList.contains('open');
  }

  function openMenu() {
    if (!mobileNav) return;
    lastFocused = document.activeElement;
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('show');
    document.body.classList.add('no-scroll');
    if (navToggle) {
      navToggle.classList.add('active');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close navigation menu');
    }
    var first = mobileNav.querySelector('a, button');
    if (first) first.focus();
  }

  function closeMenu() {
    if (!mobileNav || !isMenuOpen()) return;
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('show');
    document.body.classList.remove('no-scroll');
    if (navToggle) {
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
    }
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      if (isMenuOpen()) closeMenu(); else openMenu();
    });
  }
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu();
      closeDropdown();
    }
  });

  /* ---------- Student login dropdown (top bar) ---------- */
  function closeDropdown() {
    if (!dropdown) return;
    dropdown.classList.remove('open');
    if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
  }

  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dropdown.classList.toggle('open');
      dropdownToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) closeDropdown();
    });
    dropdown.addEventListener('focusout', function (e) {
      if (!dropdown.contains(e.relatedTarget)) closeDropdown();
    });
  }

  /* ---------- Active section highlighting ---------- */
  function setActive(id) {
    navLinks.forEach(function (link) {
      var target = link.getAttribute('href');
      link.classList.toggle('active', target === '#' + id);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }
  setActive('home');

  /* ---------- Smooth scrolling with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var hash = anchor.getAttribute('href');
      if (!hash || hash.length < 2) return;
      var target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      closeMenu();

      var nav = document.querySelector('.main-nav');
      var offset = (nav ? nav.offsetHeight : 74) + 12;
      var top = target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - offset;

      window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', hash);
      setActive(hash.slice(1));
    });
  });
})();
