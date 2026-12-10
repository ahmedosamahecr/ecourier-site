(function () {
  var els = document.querySelectorAll('.band, .feature, .steps, .cta, .shot--wide');
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();

(function () {
  var f = document.querySelector('.form');
  if (!f) return;
  var st = f.querySelector('.form__status');
  var btn = f.querySelector('button[type=submit]');
  var L = {
    sending: f.dataset.sending || 'Sending...',
    ok: f.dataset.ok || '',
    err: f.dataset.err || '',
    req: f.dataset.req || ''
  };
  var labels = {};
  f.querySelectorAll('.field').forEach(function (fl) {
    var el = fl.querySelector('input,textarea');
    var lab = fl.querySelector('label');
    if (el && lab) labels[el.name] = lab.textContent.trim();
  });
  function show(kind, msg) {
    st.className = 'form__status form__status--' + kind;
    st.textContent = msg;
    st.hidden = false;
  }
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    st.hidden = true;
    var data = new URLSearchParams();
    var missing = [];
    f.querySelectorAll('input,textarea').forEach(function (el) {
      var v = (el.value || '').trim();
      if (v) data.append(el.name, v);
    });
    ['business', 'name', 'phone'].forEach(function (k) {
      if (!data.get(k)) missing.push(labels[k] || k);
    });
    if (missing.length) { show('err', L.req + ' ' + missing.join('، ')); return; }
    var old = btn.textContent;
    btn.disabled = true;
    btn.textContent = L.sending;
    function done() { btn.disabled = false; btn.textContent = old; }
    fetch(f.dataset.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: data.toString()
    }).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: 'bad_response' }; });
    }).then(function (j) {
      if (j && j.ok === true) {
        f.reset();
        show('ok', L.ok);
      } else {
        var extra = '';
        if (j && j.fields && j.fields.length) {
          extra = ' (' + j.fields.map(function (k) { return labels[k] || k; }).join('، ') + ')';
        }
        show('err', L.err + extra);
      }
      done();
    }).catch(function () {
      show('err', L.err);
      done();
    });
  });
})();
