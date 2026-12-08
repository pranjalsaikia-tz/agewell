(function () {
  'use strict';
  var root = document.querySelector('.aw-root');
  if (!root) return;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || root).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var narrow = function () { return innerWidth <= 760; };
  var pinH = function () { return innerHeight > 1400 ? 900 : innerHeight; };
  var setVh = function () { document.documentElement.style.setProperty('--vh', pinH() + 'px'); };
  var canvasToggle = function () { document.documentElement.classList.toggle('canvas-mode', innerHeight > 1400); };
  setVh(); canvasToggle();

  /* hero hero photo slideshow (4s) */
  var slides = $$('.photo img'), slide = 0;
  setInterval(function () { slide = (slide + 1) % slides.length; slides.forEach(function (im, i) { im.classList.toggle('on', i === slide); }); }, 4000);

  /* rotating word */
  var rots = $$('#rot > span'), rot = 0;
  setInterval(function () {
    var prev = rot; rot = (rot + 1) % rots.length;
    rots.forEach(function (r, i) { r.classList.toggle('on', i === rot); r.classList.toggle('out', i === prev); });
    setTimeout(function () { if (rots[prev]) rots[prev].classList.remove('out'); }, 900);
  }, 2600);

  /* count-up */
  var count = function (b) {
    if (!b || b.dataset.done) return; b.dataset.done = 1;
    var to = +b.dataset.to, t0 = performance.now();
    (function t(n) { var p = Math.min(1, (n - t0) / 1800), e = 1 - Math.pow(1 - p, 4); b.textContent = Math.round(to * e).toLocaleString('en-IN') + '+'; if (p < 1) requestAnimationFrame(t); })(t0);
  };
  setTimeout(function () { count($('.stat [data-to]')); }, 1700);

  var big = $('#big'), words = $$('#big .w'), rvs = $$('.rv'), pars = $$('[data-par]'), hd = $('#hd'), jr = $('#journey'), jt = $('#jtrack'),
    jsteps = $$('.jstep'), jbar = $('#jbar'), jn = $('#jn'), em = $('.emg'), eimg = $('#eimg'), etxt = $('#etxt'), figs = $('#figs');
  var nav = $('.nav'), ind = $('.ind', nav), nl = $$('a', nav);
  var lastY = 0, cur = null;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var moveInd = function (a) { if (!a) { ind.style.opacity = 0; return; } ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = 'translateX(' + a.offsetLeft + 'px)'; };
  var scrollY0 = function () { var se = document.scrollingElement || document.documentElement; return Math.max(window.scrollY || 0, se.scrollTop || 0); };

  /* services list: picked row drives the image circle */
  var LBL = ['Wellness Attendants / Nurses', 'Wellness Managers', '24×7 Emergency Hospitalization', 'Doctor on Call', 'Medical Equipment on Rent', 'Value-Added Services'];
  var rows = $$('.srow'), lays = $$('.lay'), lbl = $('#lbl'), sk = 0, was = -1;
  var pickS = function (k) {
    if (k === sk) return; was = sk; sk = k;
    rows.forEach(function (r, i) { r.classList.toggle('on', i === k); });
    lays.forEach(function (l, i) { l.classList.remove('on', 'was'); if (i === k) l.classList.add('on'); else if (i === was) l.classList.add('was'); });
    if (lbl) lbl.textContent = LBL[k];
  };
  rows.forEach(function (r) {
    var k = +r.dataset.k;
    r.addEventListener('mouseenter', function () { pickS(k); });
    r.addEventListener('focus', function () { pickS(k); });
  });

  var frame = function () {
    var vh = innerHeight, pv = pinH(), y = scrollY0(), cm = document.documentElement.classList.contains('canvas-mode'), rvh = cm ? 1e9 : vh;
    hd.classList.toggle('solid', y > 20);
    hd.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('menu')); lastY = y;
    rvs.forEach(function (el) { if (!el.classList.contains('in')) { var r = el.getBoundingClientRect(); if (r.top < rvh * .9 && (cm || r.bottom > 0)) { el.classList.add('in'); $$('[data-to]', el).forEach(count); } } });
    var fr = figs.getBoundingClientRect(); if (fr.top < rvh * .85) { figs.classList.add('in'); $$('[data-to]', figs).forEach(count); }
    var br = big.getBoundingClientRect(), p = cm ? 1 : clamp((vh * .85 - br.top) / (br.height + vh * .35), 0, 1), n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    if (!calm) pars.forEach(function (el) { var r = el.parentNode.getBoundingClientRect(), c = (r.top + r.height / 2 - vh / 2); el.style.transform = 'translateY(' + (c * +el.dataset.par) + 'px)'; });
    if (!narrow()) {
      var jrr = jr.getBoundingClientRect(), jp = clamp(-jrr.top / (jrr.height - pv), 0, 1), max = jt.scrollWidth - innerWidth;
      jt.style.transform = 'translateX(' + (-jp * Math.max(0, max)) + 'px)'; jbar.style.width = (jp * 100) + '%';
      var k = Math.min(jsteps.length - 1, Math.floor(jp * jsteps.length * .999));
      jsteps.forEach(function (s, i) { s.classList.toggle('on', i <= k); }); jn.textContent = ('0' + (k + 1)).slice(-2);
      var er = em.getBoundingClientRect(), ep = clamp(-er.top / (er.height - pv) * 1.4, 0, 1), rad = 18 + ep * 60;
      eimg.style.clipPath = 'circle(' + rad + '% at 50% 50%)';
      var o = clamp((ep - .35) * 2.5, 0, 1); etxt.style.opacity = o; etxt.style.transform = 'translateY(' + (30 - 30 * o) + 'px)';
    } else { jsteps.forEach(function (s) { var r = s.getBoundingClientRect(); s.classList.toggle('on', r.top < vh * .7); }); }
    var best = null;
    nl.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) { var r = t.getBoundingClientRect(); if (r.top < vh * .5 && r.bottom > vh * .3) best = a; } });
    if (best !== cur) { cur = best; moveInd(cur); }
    if (matchMedia('(hover:none)').matches) rows.forEach(function (r) { var b = r.getBoundingClientRect(); if (b.top < vh * .55 && b.bottom > vh * .45) pickS(+r.dataset.k); });
  };
  var tick = false, onS = function () { if (!tick) { tick = true; requestAnimationFrame(function () { frame(); tick = false; }); } };
  document.addEventListener('scroll', onS, { passive: true, capture: true });
  addEventListener('resize', function () { setVh(); canvasToggle(); onS(); });
  frame(); setTimeout(frame, 300);
  nl.forEach(function (a) { a.addEventListener('mouseenter', function () { moveInd(a); }); });
  nav.addEventListener('mouseleave', function () { moveInd(cur); });

  /* hero art follows the pointer */
  var layers = $$('#art .layer');
  if (!calm && matchMedia('(pointer:fine)').matches) addEventListener('pointermove', function (e) {
    var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    layers.forEach(function (l) { var d = +l.dataset.depth; l.style.transform = 'translate(' + (-x * d) + 'px,' + (-y * d) + 'px)'; });
  });

  /* mobile menu */
  var burger = $('.burger'), mnav = $('#mnav'), icOpen = $('[data-ic="open"]'), icClosed = $('[data-ic="closed"]');
  var setMenu = function (on) {
    document.body.classList.toggle('menu', on); document.body.style.overflow = on ? 'hidden' : '';
    mnav.classList.toggle('open', on); burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    icOpen.style.display = on ? 'contents' : 'none'; icClosed.style.display = on ? 'none' : 'contents';
  };
  burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu')); });
  $$('a', mnav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* stories */
  var qs = $$('[data-qs]'), q = 0, qtm;
  var showQ = function (i) {
    q = (i + qs.length) % qs.length;
    qs.forEach(function (el, k) { el.style.display = 'none'; if (k === q) { void el.offsetWidth; el.style.display = 'contents'; } });
    clearTimeout(qtm); qtm = setTimeout(function () { showQ(q + 1); }, 7000);
  };
  qtm = setTimeout(function () { showQ(q + 1); }, 7000);
  $$('.qnav button').forEach(function (b) { b.addEventListener('click', function () { showQ(q + (+b.dataset.q)); }); });

  /* form */
  var ids = ['svc', 'loc', 'nm', 'ph'], g = function (id) { return document.getElementById(id); };
  var fl = function (id) { return g(id).closest('.fl'); };
  var setUp = function (el) { fl(el.id).classList.toggle('up', !!el.value || document.activeElement === el); };
  ids.forEach(function (id) {
    var el = g(id);
    ['focus', 'blur', 'change'].forEach(function (ev) { el.addEventListener(ev, function () { setUp(el); }); });
    el.addEventListener('input', function () {
      if (id === 'ph') { var d = el.value.replace(/\D/g, '').slice(0, 10); el.value = d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d; }
      setUp(el);
    });
  });
  $$('[href="#contact"]').forEach(function (a) {
    if (!/pricing/i.test(a.textContent)) return;
    a.addEventListener('click', function () { g('svc').value = 'Care plan pricing'; fl('svc').classList.add('up'); });
  });
  var sentBox = $('#cr > div'), okt = g('okt');
  g('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = g('ph').value.replace(/\D/g, '');
    var bad = { svc: !g('svc').value, loc: !g('loc').value, nm: g('nm').value.trim().length <= 1, ph: !/^[6-9]\d{9}$/.test(d) };
    var first = ids.filter(function (k) { return bad[k]; })[0];
    ids.forEach(function (k) { fl(k).classList.remove('bad'); });
    requestAnimationFrame(function () {
      ids.forEach(function (k) { fl(k).classList.toggle('bad', !!bad[k]); });
      if (first) { g(first).focus(); return; }
      okt.textContent = 'Thank you, ' + g('nm').value.trim().split(' ')[0] + '.';
      sentBox.classList.add('sent');
    });
  });
  g('again').addEventListener('click', function () {
    g('form').reset(); ids.forEach(function (k) { fl(k).classList.remove('up', 'bad'); });
    okt.textContent = 'Thank you.'; sentBox.classList.remove('sent');
  });
})();
