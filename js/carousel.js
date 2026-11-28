/* ─────────────────────────────────────────────────────
   YAZAN AWWAD — Photo Carousel
   Swiping is handled by the browser (CSS scroll-snap).
   This file adds arrows, dots, the "1 / 6" counter and
   keyboard arrow keys.
   ───────────────────────────────────────────────────── */

(function () {
  var carousel = document.querySelector('.carousel');
  if (!carousel) return;

  var track  = carousel.querySelector('.carousel-track');
  var slides = carousel.querySelectorAll('.carousel-slide');
  var prev   = carousel.querySelector('.carousel-prev');
  var next   = carousel.querySelector('.carousel-next');
  var count  = carousel.querySelector('.carousel-count');
  var dotsEl = carousel.querySelector('.carousel-dots');
  var current = 0;
  var frame = null;

  /* Build one dot per photo */
  var dots = [];
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', 'Go to photo ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsEl.appendChild(dot);
    dots.push(dot);
  });

  function goTo(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  }

  function update() {
    current = Math.round(track.scrollLeft / track.clientWidth);
    current = Math.max(0, Math.min(slides.length - 1, current));
    dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    count.textContent = (current + 1) + ' / ' + slides.length;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  }

  prev.addEventListener('click', function () { goTo(current - 1); });
  next.addEventListener('click', function () { goTo(current + 1); });

  track.addEventListener('scroll', function () {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, { passive: true });

  /* Left / right arrow keys when the gallery is focused */
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
  });

  window.addEventListener('resize', update);
  update();
})();
