(function () {
  var EMAIL = 'hello@voic.tech';

  function buildMailto(form) {
    var lines = [];
    var fields = form.querySelectorAll('input, textarea, select');
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      var t = (el.type || '').toLowerCase();
      if (t === 'submit' || t === 'button' || t === 'hidden' || t === 'reset') continue;
      var name = el.name || el.placeholder || el.getAttribute('data-tilda-name') || el.id || t;
      var value = (el.value || '').trim();
      if (!value) continue;
      if (t === 'checkbox' && !el.checked) continue;
      if (t === 'radio' && !el.checked) continue;
      lines.push(name + ': ' + value);
    }
    var subject = 'Запрос с voic.tech';
    var body = lines.length ? lines.join('\n') : 'Здравствуйте! Хочу связаться.';
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function handleSubmit(e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    window.location.href = buildMailto(form);
    return false;
  }

  document.addEventListener('submit', handleSubmit, true);

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button[type="submit"], input[type="submit"], .t-submit, .t-form__submit');
    if (!btn) return;
    var form = btn.closest('form');
    if (!form) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    window.location.href = buildMailto(form);
    return false;
  }, true);
})();
