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
  var hover = matchMedia('(hover:hover)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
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

  var links = $$('.nl');

  /* появление и разделы */
  var IO = W.IntersectionObserver, rs = $$('[data-r],.hl');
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

  /* рамка, которая переезжает за курсором от слова к слову */
  $$('h1,h2.hl').forEach(function (h) {
    var ws = $$('.w', h); if (!ws.length) return;
    var auto = h.classList.contains('auto'); if (!hover && !auto) return;
    var f = D.createElement('i'), cur = -1, over = false, tm = 0; f.className = 'sf'; f.setAttribute('aria-hidden', 'true'); h.insertBefore(f, h.firstChild);
    var to = function (i) {
      if (i === cur) return; var w = ws[i], first = cur < 0;
      if (first) f.style.transition = 'opacity .45s';
      f.style.width = (w.offsetWidth + 12) + 'px'; f.style.height = (w.offsetHeight + 2) + 'px'; f.style.transform = 'translate(' + (w.offsetLeft - 6) + 'px,' + (w.offsetTop - 1) + 'px)';
      if (first) { f.getBoundingClientRect(); f.style.transition = ''; }
      f.style.opacity = 1; ws.forEach(function (x, k) { x.classList.toggle('on', k === i); }); cur = i;
    };
    var off = function () { f.style.opacity = 0; ws.forEach(function (x) { x.classList.remove('on'); }); cur = -1; };
    if (hover) { ws.forEach(function (w, i) { w.addEventListener('pointerenter', function () { over = true; to(i); }); }); h.addEventListener('pointerleave', function () { over = false; if (!auto) off(); }); }
    if (auto && IO && !calm) {
      var big = ws.filter(function (n) { return n.textContent.trim().length > 3; }), k = 0;
      new IO(function (es) { clearInterval(tm); if (es[0].isIntersecting) { var go = function () { if (!over && !D.hidden) to(ws.indexOf(big[k++ % big.length])); }; setTimeout(go, 1200); tm = setInterval(go, 3600); } }, { threshold: .5 }).observe(h);
    }
    var vw = innerWidth; W.addEventListener('resize', function () { if (innerWidth === vw) return; vw = innerWidth; var i = cur; off(); if (i >= 0) to(i); }, { passive: true });
  });

  /* кнопки наклоняются за курсором */
  if (hover && !calm) (function () {
    var cur = null, ev = null, tick = 0;
    var reset = function (n) { n.classList.remove('hov'); ['--rx', '--ry', '--s'].forEach(function (k) { n.style.removeProperty(k); }); };
    var draw = function () {
      tick = 0; var e = ev, n = e.target.closest ? e.target.closest('[data-press]') : null;
      if (cur && cur !== n) reset(cur); cur = n; if (!n) return;
      var r = n.getBoundingClientRect(), x = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)), y = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)), s = n.style;
      n.classList.add('hov'); s.setProperty('--ry', (x * Math.min(16, 2200 / r.width)).toFixed(2) + 'deg'); s.setProperty('--rx', (-y * 13).toFixed(2) + 'deg'); s.setProperty('--s', '.975'); s.setProperty('--mx', (e.clientX - r.left) + 'px'); s.setProperty('--my', (e.clientY - r.top) + 'px');
    };
    D.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; ev = e; if (!tick) tick = requestAnimationFrame(draw); }, { passive: true });
  })();

  /* прокрутка: модули, предметы, телефон, подвал. Размеры меряем один раз, не каждый кадр */
  (function () {
    var hd = $('.hd'), stick = $('[data-stick]'), hold = $('.hold'), panels = $$('[data-panel]'), par = $$('[data-par]'), ph = $('[data-phone]'), sheet = $('[data-sheet]');
    var g = {}, tick = 0, forced = null, forcedY = 0, near = false, stepT = 0, lastT = 0;
    var top = function (n) { var t = 0; while (n) { t += n.offsetTop; n = n.offsetParent; } return t; };
    var measure = function () {
      g.vh = innerHeight; g.pc = innerWidth > 900; g.top = top(stick) - 84; g.step = (stick.offsetHeight - hold.offsetHeight) / 3; g.end = g.top + g.step * 3;
      g.par = par.map(function (n) { var p = n.parentElement; return { n: n, t: top(p), h: p.offsetHeight }; });
      g.ph = top(ph); g.phd = Math.min(ph.offsetHeight * .95, innerHeight * .8); g.ft = top(sheet.parentElement); g.fh = sheet.parentElement.offsetHeight; draw();
    };
    var clamp = function (v) { return Math.min(1, Math.max(0, v)); };
    var draw = function () {
      tick = 0; var y = scrollY; hd.classList.toggle('sc', y > 24);
      if (g.pc) {
        if (forced != null && Math.abs(y - forcedY) > 40) forced = null;
        var k = forced != null ? forced : Math.round(Math.min(3, Math.max(0, (y - g.top) / g.step)));
        if (k !== g.k) { g.k = k; panels.forEach(function (n, i) { n.classList.toggle('cur', i === k); n.classList.toggle('past', i < k); }); }
        g.par.forEach(function (p) { var b = p.t - y; if (b < g.vh && b + p.h > 0) p.n.style.translate = '0 ' + Math.round(b * .1) + 'px'; });
      }
      if (calm) return;
      g.a = 1 - clamp((y + g.vh - g.ph) / g.phd); g.q = 1 - clamp((y + g.vh - g.ft) / Math.min(g.fh, g.vh * .92)); glide();
    };
    /* телефон и подвал догоняют прокрутку мягко, без рывков от колеса */
    var ca = 1, cq = 1, run = 0, last = 0;
    var glide = function () { if (!run) { last = performance.now(); run = requestAnimationFrame(step); } };
    var step = function () {
      var now = performance.now(), dt = Math.max(1, Math.min(50, now - last)), f = 1 - Math.exp(-dt / 110); last = now; run = 0;
      ca = clamp(ca + (g.a - ca) * f); cq = clamp(cq + (g.q - cq) * f); if (Math.abs(g.a - ca) < .0008) ca = g.a; if (Math.abs(g.q - cq) < .0008) cq = g.q;
      ph.style.setProperty('--q', ca.toFixed(4)); sheet.style.setProperty('--q', cq.toFixed(4));
      if (ca !== g.a || cq !== g.q) run = requestAnimationFrame(step);
    };
    var ask = function () { if (!tick) tick = requestAnimationFrame(draw); };
    W.addEventListener('scroll', ask, { passive: true }); W.addEventListener('resize', measure, { passive: true }); W.addEventListener('load', measure);
    if (W.ResizeObserver) new ResizeObserver(measure).observe(D.body);
    if (D.fonts) D.fonts.ready.then(measure);
    var jump = function (y) { W.scrollTo({ top: y, behavior: 'instant' }); };
    $$('.tab').forEach(function (b) { b.addEventListener('click', function () { var k = +b.dataset.on.slice(2), t = g.top + g.step * k; forced = k; forcedY = scrollY; jump(t); setTimeout(function () { if (Math.abs(scrollY - t) < 6) forced = null; }, 80); }); });
    /* колесо листает модули по одному. Слушаем его только рядом с модулями, чтобы остальная страница ехала сама */
    var hist = [], mean = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / (a.length || 1); };
    var intent = function (abs, now) {
      if (now - lastT > 140) { hist = [abs]; return true; }
      hist.push(abs); if (hist.length > 12) hist.shift(); if (hist.length < 6) return false;
      var a = mean(hist.slice(-3)), b = mean(hist.slice(-9, -3));
      return a > 10 && a > b * 1.3 || now - stepT > 900 && a > 14 && a >= b * .99; /* новый толчок или палец все еще ведет, но не инерция */
    };
    var wheel = function (e) {
      if (!g.pc || e.ctrlKey || $('#reg').open || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      var d = e.deltaY * (e.deltaMode === 1 ? 32 : 1), now = performance.now(), y = scrollY, go = intent(Math.abs(d), now); lastT = now;
      if (y >= g.top - 2 && y <= g.end + 2) {
        var n = Math.round((y - g.top) / g.step) + Math.sign(d);
        if (now - stepT < 520 || !go) { e.preventDefault(); return; }
        if (n < 0 || n > 3) return; e.preventDefault(); stepT = now; hist = []; jump(g.top + g.step * n);
      } else if ((y < g.top && d > 0 && y + d >= g.top) || (y > g.end && d < 0 && y + d <= g.end)) { e.preventDefault(); stepT = now; hist = []; jump(y < g.top ? g.top : g.end); }
    };
    var arm = function (on) { if (on === near) return; near = on; if (on) W.addEventListener('wheel', wheel, { passive: false }); else W.removeEventListener('wheel', wheel, { passive: false }); };
    if (IO) new IO(function (es) { arm(es[0].isIntersecting); }, { rootMargin: '60% 0px 60% 0px' }).observe(stick); else arm(true);
    measure();
  })();

  $$('[data-more]').forEach(function (b) { b.addEventListener('click', function () { var p = b.closest('.plan'), on = p.classList.toggle('open'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Свернуть' : 'Еще ' + $$('li.x', p).length + ' внутри'; }); });

  /* телефон: ленты модулей и тарифов листаются пальцем, вкладки сверху показывают, где ты */
  var strip = function (box, items, tabs, start) {
    var cur = -1, tick = 0, vw = 0, phone = function () { return innerWidth <= 600; };
    var at = function (i) { return items[i].offsetLeft - items[0].offsetLeft; };
    var mark = function (i) { if (i === cur) return; cur = i; tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); t.setAttribute('aria-pressed', k === i); }); };
    var see = function () { tick = 0; if (!phone()) return; var b = 0, x = box.scrollLeft; items.forEach(function (n, i) { if (Math.abs(at(i) - x) < Math.abs(at(b) - x)) b = i; }); if (x >= box.scrollWidth - box.clientWidth - 2) b = items.length - 1; mark(b); };
    var place = function () { if (innerWidth === vw) return; vw = innerWidth; if (phone()) box.scrollTo({ left: at(cur < 0 ? start : cur), behavior: 'instant' }); };
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { box.scrollTo({ left: at(i), behavior: calm ? 'instant' : 'smooth' }); }); });
    /* страховка: если браузер остановил ленту между карточками, доводим до ближайшей */
    var held = false, idle = 0, from = 0, base = null, settle = function () { clearTimeout(idle); idle = setTimeout(function () { if (held || !phone()) return; see(); var k = cur, dx = box.scrollLeft - from; if (base != null && k === base && Math.abs(dx) > 40) k = Math.min(items.length - 1, Math.max(0, k + (dx > 0 ? 1 : -1))); base = null; var x = Math.min(at(k), box.scrollWidth - box.clientWidth); if (Math.abs(box.scrollLeft - x) > 3) box.scrollTo({ left: x, behavior: calm ? 'instant' : 'smooth' }); }, 200); };
    box.addEventListener('touchstart', function () { held = true; from = box.scrollLeft; base = cur; }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (n) { box.addEventListener(n, function (e) { held = e.touches.length > 0; settle(); }, { passive: true }); });
    box.addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(see); settle(); }, { passive: true });
    W.addEventListener('resize', place, { passive: true }); mark(start); place();
  };
  strip($('.hold'), $$('[data-panel]'), $$('[data-tabs=mod] .mt'), 0);
  strip($('.plans'), $$('.plans .pw'), $$('[data-tabs=plans] .mt'), 1);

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
