/* Glow UI · v2.4 — small helpers, no dependencies, CSP-safe (no inline JS needed).
   - [data-g-nav]      phone menu toggle (button[data-g-nav-toggle])
   - [data-g-billing]  monthly/yearly switch: buttons[data-g-period] update every [data-g-price-month]/[data-g-price-year]
   - [data-g-sticky]   phone CTA bar that appears when [data-g-sticky-after] scrolls out of view
   - .g-reveal         fade in when scrolled into view       .g-plan[data-g-live]  breathing glow
   - [data-g-year]     current year                           html.no-js → html.js
   - [data-g-mode-toggle] white/dark switch, remembered (localStorage 'glow-mode'); <html data-mode="light|dark|auto">
   Load in <head> WITHOUT defer so the saved mode applies before the first paint. */
(function () {
  'use strict';
  var d = document, root = d.documentElement, KEY = 'glow-mode';
  root.classList.remove('no-js'); root.classList.add('js');
  /* white / dark mode — runs before the page paints (glow.js is loaded in <head> without defer) */
  try { var saved = localStorage.getItem(KEY); if (saved === 'light' || saved === 'dark') root.setAttribute('data-mode', saved); } catch (e) {}
  var q = /[?&]mode=(light|dark|white)\b/.exec(location.search); if (q) root.setAttribute('data-mode', q[1] === 'dark' ? 'dark' : 'light');   // links like page.html?mode=white

  /* colour theme + glass, chosen by the admin (examples/admin-theme.html) — saved as localStorage 'glow-theme' = {glow, glass, fill, from, to}.
     On a real site, save the same object on the server and print it as <html data-glow="…" data-glass="…"> instead. */
  var TKEY = 'glow-theme', VARS = ['--g-from', '--g-to', '--g-hot', '--g-on', '--g-accent-text', '--g-from-l', '--g-to-l', '--g-hot-l', '--g-accent-l', '--g-on-l'];
  function hex2(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) || 0; }); }
  function tohex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(c) { var r = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r[0] + .7152 * r[1] + .0722 * r[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function mix(a, b, k) { return a.map(function (v, i) { return v * (1 - k) + b[i] * k; }); }
  var WH = [255, 255, 255], INK = [11, 10, 16], BLK = [0, 0, 0], DBG = [10, 6, 4], LBG = [251, 248, 246];
  /** the same contrast rules the presets were generated with: text on the gradient and small accent text stay readable in both modes */
  function customVars(fromHex, toHex) {
    var f = hex2(fromHex), t = hex2(toHex), h = mix(f, t, .5), on = WH, k = 0;
    function okW(a, b) { return Math.min(ratio(WH, mix(a, b, .25)), ratio(WH, mix(a, b, .5)), ratio(WH, mix(a, b, .75))) >= 4.6 && Math.min(ratio(WH, a), ratio(WH, b)) >= 3; }
    while (k < .9 && !okW(mix(f, BLK, k), mix(t, BLK, k))) k += .02;
    if (k > .30 && Math.min(ratio(INK, f), ratio(INK, t)) >= 4.6) { on = INK; k = 0; } else { f = mix(f, BLK, k); t = mix(t, BLK, k); }
    var acc = h, a = 0; while (a < 1 && ratio(acc, DBG) < 4.6) { a += .02; acc = mix(h, WH, a); }
    var fl = f, tl = t, hl = h, d = 0;
    if (on === WH) { while (d < .9 && !(Math.min(ratio(WH, mix(fl, tl, .25)), ratio(WH, mix(fl, tl, .5)), ratio(WH, mix(fl, tl, .75))) >= 4.7 && Math.min(ratio(WH, fl), ratio(WH, tl)) >= 3.2)) { d += .02; fl = mix(f, BLK, d); tl = mix(t, BLK, d); } hl = mix(h, BLK, d); }
    var accl = h, e = 0; while (e < 1 && ratio(accl, LBG) < 4.7) { e += .02; accl = mix(h, BLK, e); }
    var v = {}; [f, t, h, on, acc, fl, tl, hl, accl, on].forEach(function (c, i) { v[VARS[i]] = tohex(c); });
    v.report = { onGradient: Math.min(ratio(on, mix(f, t, .25)), ratio(on, mix(f, t, .75)), ratio(on, mix(fl, tl, .25)), ratio(on, mix(fl, tl, .75))), accentDark: ratio(acc, DBG), accentLight: ratio(accl, LBG), darkened: Math.max(k, d) };
    return v;
  }
  function applyTheme(cfg) {
    cfg = cfg || {};
    VARS.forEach(function (n) { root.style.removeProperty(n); });
    if (cfg.glow && cfg.glow !== 'custom') root.setAttribute('data-glow', cfg.glow); else root.removeAttribute('data-glow');
    if (cfg.glow === 'custom' && cfg.from && cfg.to) { var v = customVars(cfg.from, cfg.to); VARS.forEach(function (n) { root.style.setProperty(n, v[n]); }); }
    if (cfg.glass === 'soft' || cfg.glass === 'strong') root.setAttribute('data-glass', cfg.glass); else root.removeAttribute('data-glass');
    if (cfg.fill === 'soft' || cfg.fill === 'vivid') root.setAttribute('data-fill', cfg.fill); else root.removeAttribute('data-fill');
  }
  function loadTheme() { try { return JSON.parse(localStorage.getItem(TKEY) || 'null'); } catch (e) { return null; } }
  var saved = loadTheme(); if (saved) applyTheme(saved);
  var qt = /[?&]theme=([a-z]+)/.exec(location.search), qg = /[?&]glass=(off|soft|strong)\b/.exec(location.search), qf = /[?&]fill=(off|soft|vivid)\b/.exec(location.search);
  if (qt || qg || qf) { var c = saved || {}; applyTheme({ glow: qt ? qt[1] : c.glow, glass: qg ? qg[1] : c.glass, fill: qf ? qf[1] : c.fill, from: c.from, to: c.to }); }
  window.GlowTheme = { apply: applyTheme, load: loadTheme, save: function (cfg) { try { localStorage.setItem(TKEY, JSON.stringify(cfg)); } catch (e) {} applyTheme(cfg); }, customVars: customVars, ratio: function (a, b) { return ratio(hex2(a), hex2(b)); } };
  function isLight() { var m = root.getAttribute('data-mode'); return m === 'light' || (m === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
  function start() {
  function paintToggles() {
    var light = isLight(), meta = d.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#fbf8f6' : '#000000');
    d.querySelectorAll('[data-g-mode-toggle]').forEach(function (b) { b.setAttribute('aria-pressed', light ? 'true' : 'false'); b.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to white mode'); });
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-g-mode-toggle]'); if (!b) return;
    var next = isLight() ? 'dark' : 'light'; root.setAttribute('data-mode', next);
    try { localStorage.setItem(KEY, next); } catch (err) {}
    paintToggles();

  /* admin appearance form: [data-g-theme-form] with radios name=glow / glass / mode, colour inputs name=from / to */
  d.querySelectorAll('[data-g-theme-form]').forEach(function (form) {
    var code = form.querySelector('[data-g-theme-code]'), report = form.querySelector('[data-g-contrast]'), toast = d.querySelector('[data-g-toast]'), t0;
    function read() { var fd = new FormData(form); return { glow: fd.get('glow') || 'sunset', glass: fd.get('glass') || 'off', fill: fd.get('fill') || 'off', mode: fd.get('mode') || 'dark', from: fd.get('from'), to: fd.get('to') }; }
    function say(msg) { if (!toast) return; toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(t0); t0 = setTimeout(function () { toast.classList.remove('is-on'); }, 2600); }
    function show(cfg) {
      if (code) code.textContent = '<html lang="en" data-glow="' + cfg.glow + '"' + (cfg.glass !== 'off' ? ' data-glass="' + cfg.glass + '"' : '') + (cfg.fill !== 'off' ? ' data-fill="' + cfg.fill + '"' : '') + ' data-mode="' + (cfg.mode === 'light' ? 'light' : cfg.mode) + '">' +
        (cfg.glow === 'custom' ? '\n<!-- with your own colours, add to your CSS: -->\n:root{' + (function () { var v = customVars(cfg.from, cfg.to); return VARS.map(function (n) { return n + ':' + v[n]; }).join(';'); })() + '}' : '');
      if (report) {
        if (cfg.glow !== 'custom') { report.hidden = true; return; }
        var r = customVars(cfg.from, cfg.to).report; report.hidden = false;
        report.innerHTML = '';
        [['Button text', r.onGradient, 4.5], ['Accent text in dark mode', r.accentDark, 4.5], ['Accent text in white mode', r.accentLight, 4.5]].forEach(function (x) {
          var p = d.createElement('p'), ok = x[1] >= x[2]; p.className = 'g-check-line';
          p.innerHTML = '<span class="' + (ok ? 'g-ok' : 'g-bad') + '">' + (ok ? '✓' : '✗') + '</span> ' + x[0] + ': <b>' + x[1].toFixed(1) + ':1</b>'; report.appendChild(p);
        });
        if (r.darkened > .02) { var n = d.createElement('p'); n.className = 'g-check-line'; n.textContent = 'Your colours were deepened by ' + Math.round(r.darkened * 100) + '% so text stays readable.'; report.appendChild(n); }
      }
    }
    function live() { var cfg = read(); applyTheme(cfg); root.setAttribute('data-mode', cfg.mode); paintToggles(); show(cfg);
      form.querySelectorAll('[data-g-hex]').forEach(function (o) { var i = form.querySelector('[name="' + o.getAttribute('data-g-hex') + '"]'); if (i) o.textContent = i.value; }); }
    var cfg0 = loadTheme() || {}, mode0 = root.getAttribute('data-mode') || 'dark';
    function set(name, val) { var el = form.querySelector('[name="' + name + '"][value="' + val + '"]') || form.querySelector('input[type=color][name="' + name + '"]'); if (!el) return; if (el.type === 'color') el.value = val; else el.checked = true; }
    set('glow', cfg0.glow || root.getAttribute('data-glow') || 'sunset'); set('glass', cfg0.glass || 'off'); set('fill', cfg0.fill || 'off'); set('mode', mode0 === 'auto' ? 'auto' : mode0);
    if (cfg0.from) set('from', cfg0.from); if (cfg0.to) set('to', cfg0.to);
    form.addEventListener('input', live); form.addEventListener('change', live);
    form.addEventListener('submit', function (e) { e.preventDefault(); var cfg = read(); window.GlowTheme.save({ glow: cfg.glow, glass: cfg.glass, fill: cfg.fill, from: cfg.from, to: cfg.to });
      try { localStorage.setItem(KEY, cfg.mode); } catch (err) {} say('Saved. Every page now uses this look.'); });
    form.addEventListener('reset', function () { setTimeout(function () { try { localStorage.removeItem(TKEY); localStorage.removeItem(KEY); } catch (e) {} set('glow', 'sunset'); set('glass', 'off'); set('fill', 'off'); set('mode', 'dark'); live(); say('Back to the default look.'); }, 0); });
    var cp = form.querySelector('[data-g-copy]');
    if (cp) cp.addEventListener('click', function () { if (navigator.clipboard && code) navigator.clipboard.writeText(code.textContent).then(function () { say('Copied.'); }, function () { say('Select the code and copy it.'); }); });
    live();
  });
  });
  paintToggles();

  /* admin appearance form: [data-g-theme-form] with radios name=glow / glass / mode, colour inputs name=from / to */
  d.querySelectorAll('[data-g-theme-form]').forEach(function (form) {
    var code = form.querySelector('[data-g-theme-code]'), report = form.querySelector('[data-g-contrast]'), toast = d.querySelector('[data-g-toast]'), t0;
    function read() { var fd = new FormData(form); return { glow: fd.get('glow') || 'sunset', glass: fd.get('glass') || 'off', fill: fd.get('fill') || 'off', mode: fd.get('mode') || 'dark', from: fd.get('from'), to: fd.get('to') }; }
    function say(msg) { if (!toast) return; toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(t0); t0 = setTimeout(function () { toast.classList.remove('is-on'); }, 2600); }
    function show(cfg) {
      if (code) code.textContent = '<html lang="en" data-glow="' + cfg.glow + '"' + (cfg.glass !== 'off' ? ' data-glass="' + cfg.glass + '"' : '') + (cfg.fill !== 'off' ? ' data-fill="' + cfg.fill + '"' : '') + ' data-mode="' + (cfg.mode === 'light' ? 'light' : cfg.mode) + '">' +
        (cfg.glow === 'custom' ? '\n<!-- with your own colours, add to your CSS: -->\n:root{' + (function () { var v = customVars(cfg.from, cfg.to); return VARS.map(function (n) { return n + ':' + v[n]; }).join(';'); })() + '}' : '');
      if (report) {
        if (cfg.glow !== 'custom') { report.hidden = true; return; }
        var r = customVars(cfg.from, cfg.to).report; report.hidden = false;
        report.innerHTML = '';
        [['Button text', r.onGradient, 4.5], ['Accent text in dark mode', r.accentDark, 4.5], ['Accent text in white mode', r.accentLight, 4.5]].forEach(function (x) {
          var p = d.createElement('p'), ok = x[1] >= x[2]; p.className = 'g-check-line';
          p.innerHTML = '<span class="' + (ok ? 'g-ok' : 'g-bad') + '">' + (ok ? '✓' : '✗') + '</span> ' + x[0] + ': <b>' + x[1].toFixed(1) + ':1</b>'; report.appendChild(p);
        });
        if (r.darkened > .02) { var n = d.createElement('p'); n.className = 'g-check-line'; n.textContent = 'Your colours were deepened by ' + Math.round(r.darkened * 100) + '% so text stays readable.'; report.appendChild(n); }
      }
    }
    function live() { var cfg = read(); applyTheme(cfg); root.setAttribute('data-mode', cfg.mode); paintToggles(); show(cfg);
      form.querySelectorAll('[data-g-hex]').forEach(function (o) { var i = form.querySelector('[name="' + o.getAttribute('data-g-hex') + '"]'); if (i) o.textContent = i.value; }); }
    var cfg0 = loadTheme() || {}, mode0 = root.getAttribute('data-mode') || 'dark';
    function set(name, val) { var el = form.querySelector('[name="' + name + '"][value="' + val + '"]') || form.querySelector('input[type=color][name="' + name + '"]'); if (!el) return; if (el.type === 'color') el.value = val; else el.checked = true; }
    set('glow', cfg0.glow || root.getAttribute('data-glow') || 'sunset'); set('glass', cfg0.glass || 'off'); set('fill', cfg0.fill || 'off'); set('mode', mode0 === 'auto' ? 'auto' : mode0);
    if (cfg0.from) set('from', cfg0.from); if (cfg0.to) set('to', cfg0.to);
    form.addEventListener('input', live); form.addEventListener('change', live);
    form.addEventListener('submit', function (e) { e.preventDefault(); var cfg = read(); window.GlowTheme.save({ glow: cfg.glow, glass: cfg.glass, fill: cfg.fill, from: cfg.from, to: cfg.to });
      try { localStorage.setItem(KEY, cfg.mode); } catch (err) {} say('Saved. Every page now uses this look.'); });
    form.addEventListener('reset', function () { setTimeout(function () { try { localStorage.removeItem(TKEY); localStorage.removeItem(KEY); } catch (e) {} set('glow', 'sunset'); set('glass', 'off'); set('fill', 'off'); set('mode', 'dark'); live(); say('Back to the default look.'); }, 0); });
    var cp = form.querySelector('[data-g-copy]');
    if (cp) cp.addEventListener('click', function () { if (navigator.clipboard && code) navigator.clipboard.writeText(code.textContent).then(function () { say('Copied.'); }, function () { say('Select the code and copy it.'); }); });
    live();
  });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  d.querySelectorAll('[data-g-nav]').forEach(function (nav) {
    var btn = nav.querySelector('[data-g-nav-toggle]'); if (!btn) return;
    btn.addEventListener('click', function () { var open = nav.classList.toggle('is-open'); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); } });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
  });

  d.querySelectorAll('[data-g-billing]').forEach(function (sw) {
    var scope = d.querySelector(sw.getAttribute('data-g-billing')) || d;
    function set(period) {
      sw.querySelectorAll('[data-g-period]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-g-period') === period ? 'true' : 'false'); });
      scope.querySelectorAll('[data-g-price-' + period + ']').forEach(function (el) { el.textContent = el.getAttribute('data-g-price-' + period); });
      scope.querySelectorAll('[data-g-show]').forEach(function (el) { el.hidden = el.getAttribute('data-g-show') !== period; });
    }
    sw.addEventListener('click', function (e) { var b = e.target.closest('[data-g-period]'); if (b) set(b.getAttribute('data-g-period')); });
    var start = sw.querySelector('[aria-pressed="true"]'); set(start ? start.getAttribute('data-g-period') : 'year');
  });

  var io = 'IntersectionObserver' in window;
  d.querySelectorAll('[data-g-sticky]').forEach(function (bar) {
    var after = d.querySelector(bar.getAttribute('data-g-sticky-after') || '.g-plan');
    if (!after || !io) return;
    new IntersectionObserver(function (es) { es.forEach(function (en) { bar.classList.toggle('is-on', !en.isIntersecting && en.boundingClientRect.top < 0); bar.setAttribute('aria-hidden', bar.classList.contains('is-on') ? 'false' : 'true'); }); }).observe(after);
  });

  var rev = d.querySelectorAll('.g-reveal');
  if (!io || reduce) rev.forEach(function (el) { el.classList.add('is-in'); });
  else { var ro = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); rev.forEach(function (el) { ro.observe(el); }); }

  if (!reduce) d.querySelectorAll('.g-plan[data-g-live]').forEach(function (p) { p.classList.add('is-live'); });
  d.querySelectorAll('[data-g-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }
})();
