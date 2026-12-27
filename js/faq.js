/* ==========================================================================
   NEC PREP — faq.js
   Accessible accordion: one item open at a time, ARIA state kept in sync,
   keyboard navigation with ArrowUp / ArrowDown between questions.
   ========================================================================== */
(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  if (!items.length) return;

  function openItem(item) {
    item.classList.add('open');
    var btn = item.querySelector('.faq-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeItem(item) {
    item.classList.remove('open');
    var btn = item.querySelector('.faq-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  items.forEach(function (item) {
    var btn = item.querySelector('.faq-toggle');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      items.forEach(function (other) {
        if (other !== item) closeItem(other);
      });
      if (isOpen) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });

    /* Arrow-key navigation between accordion headers */
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      var index = items.indexOf(item);
      var next = e.key === 'ArrowDown' ? index + 1 : index - 1;
      if (next < 0) next = items.length - 1;
      if (next >= items.length) next = 0;
      var nextBtn = items[next].querySelector('.faq-toggle');
      if (nextBtn) nextBtn.focus();
    });
  });

  /* First question open by default */
  openItem(items[0]);
})();
