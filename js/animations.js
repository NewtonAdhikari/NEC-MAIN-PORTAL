/* ==========================================================================
   NEC PREP — animations.js
   Scroll-triggered reveals, staggered grids, verified-statistic counters,
   hero particles, hero dashboard fill and workflow diagram choreography.
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Stagger delays for grid children ---------- */
  document.querySelectorAll('[data-stagger]').forEach(function (parent) {
    Array.prototype.forEach.call(parent.children, function (child, i) {
      if (child.hasAttribute('data-reveal')) {
        child.setAttribute('data-stagger-delay', String(i * 85));
      }
    });
  });

  /* ---------- Scroll reveals ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');

  function revealNow(el) {
    var delay = parseInt(el.getAttribute('data-stagger-delay') || '0', 10);
    el.style.transitionDelay = delay + 'ms';
    el.classList.add('revealed');
    window.setTimeout(function () {
      /* Clear the delay so hover transitions feel instant afterwards */
      el.style.transitionDelay = '';
    }, delay + 800);
  }

  if (prefersReduced || !hasIO) {
    revealItems.forEach(function (el) { el.classList.add('revealed'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealNow(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Number counters (verified statistics only) ---------- */
  var counters = document.querySelectorAll('[data-count-to]');

  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10);
    if (isNaN(target)) return;
    if (prefersReduced || !hasIO) {
      el.textContent = String(target);
      return;
    }
    var duration = 1500;
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  if (hasIO && !prefersReduced) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Hero gold particles ---------- */
  var holder = document.querySelector('.hero-particles');
  if (holder && !prefersReduced) {
    var COUNT = 16;
    for (var i = 0; i < COUNT; i++) {
      var p = document.createElement('span');
      p.className = 'particle';
      p.style.left = (Math.random() * 100).toFixed(2) + '%';
      p.style.setProperty('--ps', (5 + Math.random() * 8).toFixed(1) + 'px');
      p.style.setProperty('--po', (0.3 + Math.random() * 0.4).toFixed(2));
      p.style.animationDuration = (9 + Math.random() * 10).toFixed(1) + 's';
      p.style.animationDelay = '-' + (Math.random() * 12).toFixed(1) + 's';
      holder.appendChild(p);
    }
  }

  /* ---------- Hero dashboard card fill ---------- */
  var heroCard = document.querySelector('[data-hero-card]');
  if (heroCard) {
    if (hasIO && !prefersReduced) {
      var cardObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            window.setTimeout(function () { heroCard.classList.add('filled'); }, 500);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      cardObserver.observe(heroCard);
    } else {
      heroCard.classList.add('filled');
    }
  }

  /* ---------- Workflow diagram choreography ---------- */
  var flow = document.querySelector('[data-flow]');
  if (flow && hasIO && !prefersReduced) {
    flow.classList.add('flow-armed');
    var flowObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          flow.classList.add('flow-active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    flowObserver.observe(flow);
  }
})();
