/* Contact form: preselect the topic from ?topic=<id> and put it in the email subject. */
(function () {
  'use strict';
  var sel = document.getElementById('contact-topic');
  var subj = document.getElementById('contact-subject');
  if (!sel) { return; }
  var want = new URLSearchParams(location.search).get('topic');
  Array.prototype.forEach.call(sel.options, function (o) {
    if (want && o.getAttribute('data-topic') === want) { sel.value = o.value; }
  });
  function sync() { if (subj) { subj.value = 'MCB Advisor — ' + sel.value; } }
  sel.addEventListener('change', sync);
  sync();
})();
