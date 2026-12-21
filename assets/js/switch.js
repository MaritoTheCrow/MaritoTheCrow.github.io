/* Area buttons (All / Capital Markets / Operational Finance): show one group of reports at a time.
   Without JS every group is visible. With data-switch-hash the address (#capital-markets) picks the group. */
(function () {
  'use strict';
  document.querySelectorAll('[data-switch]').forEach(function (box) {
    var pills = box.querySelectorAll('[data-target]'), panels = box.querySelectorAll('[data-panel]');
    var useHash = box.hasAttribute('data-switch-hash'), initial = box.getAttribute('data-switch');
    function known(k) { return Array.prototype.some.call(pills, function (p) { return p.getAttribute('data-target') === k; }); }
    function show(k) {
      pills.forEach(function (p) { p.setAttribute('aria-pressed', p.getAttribute('data-target') === k ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = k !== 'all' && p.getAttribute('data-panel') !== k; });
      window.dispatchEvent(new Event('resize')); // report tables re-measure their long texts
    }
    function fromHash() { var k = location.hash.slice(1); show(known(k) ? k : initial); }
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        var k = p.getAttribute('data-target');
        if (useHash && history.replaceState) { history.replaceState(null, '', k === 'all' ? location.pathname : '#' + k); }
        show(k);
      });
    });
    if (useHash) { window.addEventListener('hashchange', fromHash); fromHash(); } else { show(initial); }
  });
})();
