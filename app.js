(function () {
  'use strict';
  var D = document, W = window, root = D.documentElement;
  var $ = function (s, n) { return (n || D).querySelector(s); }, $$ = function (s, n) { return [].slice.call((n || D).querySelectorAll(s)); };
  var SUPA = 'https://rasxfuhxmqiygywscddd.supabase.co/rest/v1/', KEY = 'sb_publishable_qUSExGJQRkrJBmD0sEbCqA_mMqjrH9Z', BOT = 'https://t.me/leranachevkina_bot';
  var mem = {}, ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return k in mem ? mem[k] : null; } },
    set: function (k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }
  };
  var rnd = function () { var a = new Uint8Array(12); crypto.getRandomValues(a); return [].map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); };
  var hover = matchMedia('(hover:hover)').matches;
  root.classList.add('js');

  /* метки */
  var K = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'], q = new URLSearchParams(location.search), utm = {};
  if (K.some(function (k) { return q.get(k); })) { K.forEach(function (k) { utm[k] = (q.get(k) || '').slice(0, 100) || null; }); ls.set('up_utm', JSON.stringify(utm)); }
  else { try { utm = JSON.parse(ls.get('up_utm') || '{}') || {}; } catch (e) { utm = {}; } }
  var post = function (t, row) { return fetch(SUPA + t, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) }); };
  var sid = ls.get('up_sid'); if (!sid) { sid = rnd().slice(0, 20); ls.set('up_sid', sid); }
  var track = function (ev, info) {
    if (/^(localhost|127\.|$)/.test(location.hostname) || ls.get('up_off')) return;
    try { post('upgrade_events', { sid: sid, event: ev, info: info || null, utm_source: utm.utm_source || null, utm_medium: utm.utm_medium || null, utm_campaign: utm.utm_campaign || null, utm_content: utm.utm_content || null, w: innerWidth }).catch(function () {}); } catch (e) {}
  };
  if (q.has('team')) ls.set('up_off', '1');
  track('view');

  /* меню, буквы при наведении */
  var links = $$('.hd nav a:not(.up)');
  if (hover) links.forEach(function (a) {
    var t = a.textContent; a.setAttribute('aria-label', t); a.textContent = '';
    t.split('').forEach(function (c, i) { var s = D.createElement('span'); s.className = 'ch'; s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--n', i); for (var k = 0; k < 2; k++) { var x = D.createElement('s'); x.textContent = c; s.appendChild(x); } a.appendChild(s); });
  });

  /* появление и разделы */
  var IO = W.IntersectionObserver, rs = $$('[data-r]');
  if (IO) {
    var ro = new IO(function (es) { es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); ro.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    rs.forEach(function (n) { ro.observe(n); });
    var seen = {}, so = new IO(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; var id = e.target.id;
      links.forEach(function (a) { a.classList.toggle('act', a.getAttribute('href') === '#' + id); });
      if (!seen[id]) { seen[id] = 1; track('section', id); }
    }); }, { rootMargin: '-50% 0px -50% 0px' });
    $$('section[id]').forEach(function (n) { so.observe(n); });
  } else rs.forEach(function (n) { n.classList.add('in'); });

  /* рамка, которая переходит между словами */
  $$('.hl').forEach(function (h) {
    var auto = h.hasAttribute('data-auto'); if (!hover && !auto) return;
    var ws = $$('.w', h), f = D.createElement('i'), cur = -1, over = false, tm = 0; f.className = 'sf'; f.setAttribute('aria-hidden', 'true'); h.insertBefore(f, h.firstChild);
    var to = function (i) {
      var w = ws[i], first = cur < 0; if (i === cur) return;
      if (first) f.style.transition = 'opacity .3s';
      var wd = w.offsetWidth + 8; f.style.setProperty('--d', (wd - 2) + 'px'); f.style.width = wd + 'px'; f.style.height = (w.offsetHeight + 2) + 'px'; f.style.transform = 'translate(' + (w.offsetLeft - 4) + 'px,' + (w.offsetTop - 1) + 'px)'; f.style.opacity = 1;
      if (first) { f.getBoundingClientRect(); f.style.transition = ''; }
      ws.forEach(function (x, k) { x.classList.toggle('on', k === i); }); cur = i;
    };
    var off = function () { f.style.opacity = 0; ws.forEach(function (x) { x.classList.remove('on'); }); cur = -1; };
    if (hover) { ws.forEach(function (w, i) { w.addEventListener('pointerenter', function () { over = true; to(i); }); }); h.addEventListener('pointerleave', function () { over = false; if (!auto) off(); }); }
    if (auto && IO && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      var k = 0; new IO(function (es) { clearInterval(tm); if (es[0].isIntersecting) { var go = function () { if (!over) to(k++ % ws.length); }; setTimeout(go, 500); tm = setInterval(go, 3200); } }, { threshold: .6 }).observe(h);
    }
    var vw = innerWidth; W.addEventListener('resize', function () { if (innerWidth === vw) return; vw = innerWidth; var i = cur; off(); if (i >= 0) to(i); }, { passive: true });
  });

  /* вопросы, открыт только один */
  var qs = $$('.q');
  qs.forEach(function (n) { $('button', n).addEventListener('click', function () { var on = !n.classList.contains('on'); qs.forEach(function (x) { var y = x === n && on; x.classList.toggle('on', y); $('button', x).setAttribute('aria-expanded', y); }); if (on) track('faq', $('button', n).id); }); });

  /* анкета */
  var m = $('#reg'), fm = $('form', m), st = $$('.st', m), next = $('.next', m), back = $('.back', m), err = $('.err', m), bar = $('.bar i', m), nm = fm.elements.name, ct = fm.elements.contact, bot = $('.bot', m), N = 0, tariff = '', busy = false;
  var sel = function (f) { return $$('[data-f=' + f + '] [aria-pressed=true]', m).map(function (b) { return b.textContent; }); };
  var ok = function () { return N === 0 ? sel('goals').length > 0 : N === 1 ? sel('blocks').length > 0 : nm.value.trim().length > 1 && ct.value.trim().replace(/^@/, '').length > 2; };
  var show = function (n, silent) {
    N = n; err.textContent = ''; st.forEach(function (s, i) { s.classList.toggle('on', i === n); }); m.classList.toggle('isdone', n === 3); m.classList.toggle('last', n === 2);
    bar.style.transform = 'scaleX(' + Math.min(1, (n + 1) / 3) + ')'; back.hidden = n === 0; next.textContent = n === 2 ? 'Записаться бесплатно' : 'Далее'; next.disabled = n < 2 && !ok(); m.scrollTop = 0;
    m.setAttribute('aria-label', $('h3', st[n]).textContent); m.removeAttribute('aria-labelledby');
    if (m.hasAttribute('open')) { var hd = $('h3', st[n]); hd.tabIndex = -1; hd.focus({ preventScroll: true }); }
    if (!silent) track('form_step', String(n));
  };
  var finish = function (name, token) { $('.nm', m).textContent = name; bot.href = BOT + '?start=' + token + (tariff ? '_' + tariff : ''); show(3); };
  var open = function (t) {
    tariff = t || tariff; var d = null; try { d = JSON.parse(ls.get('up_done') || 'null'); } catch (e) {}
    if (m.showModal) m.showModal(); else m.setAttribute('open', '');
    if (d && d.t) finish(d.n, d.t); else show(N > 2 ? 0 : N);
  };
  var close = function () { if (m.close) m.close(); else m.removeAttribute('open'); };
  D.addEventListener('click', function (e) { var a = e.target.closest('[data-reg]'); if (!a) return; e.preventDefault(); var s = a.closest('section,header'); track('cta_click', ((a.dataset.t || '') + ' ' + ((s && s.id) || 'header')).trim()); open(a.dataset.t); });
  $('.rx', m).addEventListener('click', close); var dn = null; m.addEventListener('pointerdown', function (e) { dn = e.target; }); m.addEventListener('click', function (e) { if (e.target === m && dn === m) close(); });
  $$('.chips button', m).forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); next.disabled = !ok(); }); });
  back.addEventListener('click', function () { show(Math.max(0, N - 1)); });
  bot.addEventListener('click', function () { track('bot_click'); });
  nm.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ct.focus(); } });
  fm.addEventListener('input', function () { err.textContent = ''; });
  fm.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return; if (N < 2) { if (ok()) show(N + 1); return; } if (N > 2) return;
    if (nm.value.trim().length < 2) { err.textContent = 'Напиши имя, чтобы я знала, как к тебе обращаться'; nm.focus(); return; }
    if (!ok()) { err.textContent = 'Напиши свой ник в Telegram или Instagram'; ct.focus(); return; }
    var token = rnd().slice(0, 20), name = nm.value.trim();
    if (fm.elements.website.value) { finish(name, token); return; }
    var row = { token: token, name: name, contact: ct.value.trim(), goal: sel('goals').join(', '), obstacle: sel('blocks').join(', '), tariff: tariff }; K.forEach(function (k) { row[k] = utm[k] || null; });
    ls.set('up_wait', JSON.stringify(row)); busy = true; back.disabled = next.disabled = true; next.textContent = 'Записываю';
    var done = function (saved) { busy = back.disabled = false; if (saved) ls.del('up_wait'); ls.set('up_done', JSON.stringify({ n: name, t: token })); track('signup', tariff || 'none'); finish(name, token); };
    var send = function (left) { return post('upgrade_signups', row).then(function (r) { if (r.ok || r.status === 409) return true; throw 0; }).catch(function () { return left ? new Promise(function (z) { setTimeout(z, 900); }).then(function () { return send(left - 1); }) : false; }); };
    Promise.race([send(2), new Promise(function (z) { setTimeout(function () { z(false); }, 9000); })]).then(done);
  });
  var w = ls.get('up_wait'); if (w) { try { post('upgrade_signups', JSON.parse(w)).then(function (r) { if (r.ok || r.status === 409) ls.del('up_wait'); }).catch(function () {}); } catch (e) { ls.del('up_wait'); } }
})();
