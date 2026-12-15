/* Time-limited promos.
   Any element with data-promo-ends="<ISO date-time with offset>" is hidden by
   styles.css until this script marks it live, so an expired promo never shows,
   even with scripts off or from a stale cached page.
   To add a promo: put data-promo-ends on its element and load this file right
   after it. To retire one: delete its markup once the date has passed. */
(function () {
  function check() {
    var now = Date.now();
    var els = document.querySelectorAll('[data-promo-ends]:not(.promo-live)');
    for (var i = 0; i < els.length; i++) {
      var end = Date.parse(els[i].getAttribute('data-promo-ends'));
      if (!isNaN(end) && now < end) {
        els[i].classList.add('promo-live');
      } else if (els[i].parentNode) {
        els[i].parentNode.removeChild(els[i]);
      }
    }
  }
  check();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', check);
  }
})();
