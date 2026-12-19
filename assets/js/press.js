/* Media appearances carousel: arrows, and a slow auto-advance that stops on hover, focus or touch. */
(function () {
  document.querySelectorAll('[data-press]').forEach(function (box) {
    var track = box.querySelector('[data-press-track]');
    if (!track) return;
    var prev = box.querySelector('[data-press-prev]'), next = box.querySelector('[data-press-next]');
    function step() { var c = track.querySelector('.press-card'); return c ? c.getBoundingClientRect().width + 20 : 320; }
    function atEnd() { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
    function go(dir) {
      if (dir > 0 && atEnd()) { track.scrollTo({ left: 0, behavior: 'smooth' }); return; }
      if (dir < 0 && track.scrollLeft <= 4) { track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' }); return; }
      track.scrollBy({ left: dir * step(), behavior: 'smooth' });
    }
    function sync() { box.classList.toggle('press-carousel--static', track.scrollWidth <= track.clientWidth + 4); }
    if (prev) prev.addEventListener('click', function () { stop(); go(-1); });
    if (next) next.addEventListener('click', function () { stop(); go(1); });
    var timer = null, reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function start() { if (!reduce && !timer) timer = setInterval(function () { if (!box.classList.contains('press-carousel--static')) go(1); }, 6000); }
    function stop() { clearInterval(timer); timer = null; }
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', start);
    box.addEventListener('focusin', stop); box.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('resize', sync); sync(); start();
  });
})();
