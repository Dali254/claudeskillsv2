#!/usr/bin/env python3
"""Glow UI checks — one command, exit code 1 on any failure (RULES G10).
   python3 tools/check.py                 checks every page in examples/ (and any other *.html you pass)
   python3 tools/check.py site/index.html checks your own pages
Needs: pip install playwright && python -m playwright install chromium   (or set GLOW_CHROME=/path/to/chrome)
Checks in dark and white mode (plus sample colour themes with glass) at 360/390/412/768/1366 px + large text (html 20px): no sideways scroll, no clipped or overlapping text,
text contrast ≥ 4.5:1 (3:1 for large text), tap targets ≥ 44px, no console/CSP errors, no inline style/script/handlers,
every <img> has alt, one <h1>, headings in order, the billing switch changes prices, the phone menu opens."""
import asyncio, http.server, threading, os, re, sys, glob, functools
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
WIDTHS = [360, 390, 412, 768, 1366]
JS = r"""(big) => {
 const bad = [], vw = document.documentElement.clientWidth;
 if (document.documentElement.scrollWidth > vw + 1) bad.push('sideways scroll ' + document.documentElement.scrollWidth + 'px');
 const lin = v => { v = v/255; return v <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4 };
 const L = c => .2126*lin(c[0]) + .7152*lin(c[1]) + .0722*lin(c[2]);
 const parse = str => { const out = []; for (const m of String(str).matchAll(/rgba?\(([^)]+)\)|color\(srgb ([^)]+)\)/g)) {
     if (m[1]) { const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); out.push([p[0], p[1], p[2], p[3] === undefined ? 1 : p[3]]) }
     else { const p = m[2].split(/[ \/]+/).filter(Boolean).map(Number); out.push([p[0]*255, p[1]*255, p[2]*255, p[3] === undefined ? 1 : p[3]]) } } return out };
 const over = (top, under) => [0,1,2].map(i => top[i]*top[3] + under[i]*(1-top[3])).concat(1);
 const cache = new Map();
 const layers = el => {   // every colour that can sit behind text in el (gradients give several), composited down to the page
   if (!el || el === document.documentElement.parentNode) return [[0,0,0,1]];
   if (cache.has(el)) return cache.get(el);
   const cs = getComputedStyle(el), base = el === document.documentElement ? [parse(cs.backgroundColor)[0] || [255,255,255,1]].map(c => c[3] < 1 ? over(c, [255,255,255,1]) : c) : layers(el.parentElement);
   let out = base.map(p => { const c = parse(cs.backgroundColor)[0]; return c && c[3] > 0 ? over(c, p) : p });
   if (cs.backgroundImage.includes('gradient')) { let stops = parse(cs.backgroundImage);
     // text sits in the middle half of a 2-colour gradient: test the 25%, 50% and 75% points (the ends are ≥ 3:1 by design)
     if (stops.length === 2) { const [a, b] = stops; stops = [.25, .5, .75].map(k => a.map((v, i) => v*(1-k) + b[i]*k)) }
     if (stops.length) out = out.flatMap(p => stops.map(st => over(st, p))) }
   if (out.length > 16) out = out.filter((_, i) => i % Math.ceil(out.length / 16) === 0);
   cache.set(el, out); return out };
 const vis = e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 1 && r.height > 1 && r.bottom > -window.scrollY - 1e6 && cs.visibility !== 'hidden' && !e.closest('[hidden],[aria-hidden="true"],.g-skip') && !(e.closest('details:not([open])') && !e.closest('summary')) };
 for (const e of document.querySelectorAll('body *')) {
   if (!vis(e)) continue; const cs = getComputedStyle(e);
   const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
   if (own && cs.webkitTextFillColor !== 'rgba(0, 0, 0, 0)' && !String(cs.backgroundClip).includes('text')) {
     const fc = parse(cs.color)[0], under = layers(e);
     if (fc) { const r = Math.min(...under.map(b => { const f = over(fc, b); const x = L(f), y = L(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05) })), size = parseFloat(cs.fontSize), large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
       if (r < (large ? 3 : 4.5)) bad.push('low contrast ' + r.toFixed(2) + ': "' + e.textContent.trim().slice(0,30) + '"') }
     if ((cs.overflow === 'hidden' || cs.overflowX === 'hidden') && e.scrollWidth > e.clientWidth + 1 && cs.textOverflow !== 'ellipsis') bad.push('clipped text: "' + e.textContent.trim().slice(0,30) + '"');
     const r = e.getBoundingClientRect(); if (r.right > vw + 1 && cs.position !== 'fixed') bad.push('text past the edge: "' + e.textContent.trim().slice(0,30) + '"');
   }
 }
 for (const e of document.querySelectorAll('a[href],button,input,select,summary')) { if (!vis(e) || e.closest('p,li:not(.g-nav__links li),figcaption,.g-footer ul') || getComputedStyle(e).opacity === '0') continue;
   const lab = e.closest('label'); if (lab && lab.getBoundingClientRect().height >= 44) continue;   // the whole label is the tap target
   const r = e.getBoundingClientRect(); if (r.height < 44 && r.width < 200 && !e.closest('.g-footer')) bad.push('tap target ' + Math.round(r.width) + '×' + Math.round(r.height) + ': ' + (e.textContent.trim() || e.getAttribute('aria-label') || e.tagName).slice(0,24)) }
 const blocks = [...document.querySelectorAll('h1,h2,h3,p,li,.g-btn,.g-price,.g-badge')].filter(vis).filter(e => !e.querySelector('h1,h2,h3,p,li'));
 for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < Math.min(blocks.length, i + 12); j++) { const a = blocks[i], b = blocks[j]; if (a.contains(b) || b.contains(a) || getComputedStyle(a).position === 'absolute' || getComputedStyle(b).position === 'absolute' || a.closest('.g-sticky') || b.closest('.g-sticky')) continue;
   const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(); const x = Math.min(p.right,q.right) - Math.max(p.left,q.left), y = Math.min(p.bottom,q.bottom) - Math.max(p.top,q.top); if (x > 2 && y > 2) bad.push('overlap: "' + a.textContent.trim().slice(0,18) + '" / "' + b.textContent.trim().slice(0,18) + '"') }
 if (!big) {
   if (document.querySelectorAll('h1').length !== 1) bad.push('needs exactly one <h1>');
   let last = 1; for (const h of document.querySelectorAll('h1,h2,h3,h4')) { const n = +h.tagName[1]; if (n > last + 1) bad.push('heading jumps to ' + h.tagName + ': ' + h.textContent.trim().slice(0,30)); last = n }
   for (const i of document.querySelectorAll('img:not([alt])')) bad.push('img without alt: ' + i.src.slice(-40));
 }
 return [...new Set(bad)].slice(0, 12);
}"""

def static_problems(path):
    t = open(path, encoding='utf-8').read(); bad = []
    for rx, msg in [(r'\sstyle\s*=', 'inline style="" (use a class; CSP blocks it)'), (r'<[a-z][^>]*\son[a-z]+\s*=', 'inline event handler'), (r'<script(?![^>]*\bsrc=)[^>]*>', 'inline <script>'),
                    (r'href="[^"]*\.php', '.php link'), (r'lorem ipsum', 'placeholder text')]:
        if re.search(rx, t, re.I): bad.append(msg)
    if '<meta name="viewport"' not in t: bad.append('missing viewport meta')
    if not re.search(r'<html[^>]*\blang=', t): bad.append('missing <html lang>')
    if not re.search(r'<meta name="description"', t): bad.append('missing meta description')
    return bad


# ---------- rule + appendix sync (python3 tools/check.py --sync) ----------
ENTRY = {'AGENTS.md': '', 'CLAUDE.md': '', 'GEMINI.md': '', '.github/copilot-instructions.md': '',
         '.cursor/rules/glow.mdc': '---\ndescription: Glow UI rules for landing and pricing pages\nalwaysApply: true\n---\n\n'}
def rules_lines():
    out = []
    for line in open(os.path.join(ROOT, 'RULES.md'), encoding='utf-8'):
        if line.startswith('- **G'): out.append(re.sub(r'\s*\*\(check:[^)]*\)\*', '', line.rstrip()))
    return out
def expected():
    rules = '\n'.join(rules_lines()); files = {}
    head = ('# Glow UI — instructions for AI coding tools (generated from RULES.md by tools/check.py --sync; edit RULES.md)\n\n'
            'Start of task: read RULES.md fully before writing code. Restate the 5 rules most relevant to this task. If a rule conflicts with the request, ask before breaking it.\n'
            'Recipes and markup: SKILL.md. Design system: glow/glow.css + glow/glow.js (copy the glow/ folder next to your pages).\n\n'
            '## Rules\n' + rules + '\n\n'
            'End of task: run `python3 tools/check.py <your pages>` and paste the last line. Do not say "done" while it reports problems.\n')
    for f, front in ENTRY.items(): files[f] = front + head
    sk = open(os.path.join(ROOT, 'SKILL.md'), encoding='utf-8').read()
    def put(text, a, b, body): i = text.index(a) + len(a); j = text.index(b); return text[:i] + '\n' + body + '\n' + text[j:]
    sk = put(sk, '<!-- RULES:BEGIN (from RULES.md by tools/check.py --sync, do not edit) -->', '<!-- RULES:END -->', rules)
    sk = put(sk, '<!-- CSS:BEGIN -->', '<!-- CSS:END -->', '```css\n' + open(os.path.join(ROOT, 'glow/glow.css'), encoding='utf-8').read().rstrip() + '\n```')
    sk = put(sk, '<!-- JS:BEGIN -->', '<!-- JS:END -->', '```js\n' + open(os.path.join(ROOT, 'glow/glow.js'), encoding='utf-8').read().rstrip() + '\n```')
    files['SKILL.md'] = sk
    return files
def sync(write):
    drift = []
    for f, text in expected().items():
        path = os.path.join(ROOT, f); cur = open(path, encoding='utf-8').read() if os.path.exists(path) else None
        if cur != text:
            drift.append(f)
            if write: os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8').write(text)
    return drift

async def main(pages):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    fails = ['out of date (run python3 tools/check.py --sync): ' + f for f in sync(False)]; runs = 0
    for p in pages: fails += ['%s: %s' % (os.path.relpath(p, ROOT), m) for m in static_problems(p)]
    async with async_playwright() as pw:
        chrome = os.environ.get('GLOW_CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
        b = await (pw.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else pw.chromium.launch())
        for p in pages:
            rel = os.path.relpath(p, ROOT).replace(os.sep, '/')
            looks = [(m, w) for m in ('dark', 'white') for w in WIDTHS + ['big']] + [('dark&theme=aurora&glass=strong', 390), ('white&theme=gold&glass=soft', 1366), ('white&theme=mono&glass=strong', 390), ('dark&theme=ocean&fill=vivid', 412), ('white&theme=ruby&fill=vivid', 390), ('dark&theme=lime&fill=soft&glass=soft', 1366), ('white&theme=sky&fill=soft', 768)]
            for mode, w in looks:
                big = w == 'big'; width = 390 if big else w; runs += 1
                pg = await b.new_page(viewport={'width': width, 'height': 860}); errs = []
                pg.on('console', lambda m: m.type == 'error' and errs.append('console: ' + m.text[:120])); pg.on('pageerror', lambda e: errs.append('js error: ' + str(e)[:120]))
                await pg.goto(base + rel + '?mode=' + mode, wait_until='load')
                if big: await pg.evaluate("document.documentElement.style.setProperty('font-size','20px','important')")
                await pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,30))}scrollTo(0,0)}"); await pg.wait_for_timeout(700)
                bad = await pg.evaluate(JS, big) + errs
                if w == 390:   # behaviour
                    if await pg.query_selector('[data-g-billing]'):
                        before = await pg.eval_on_selector_all('[data-g-price-month]', 'e => e.map(x => x.textContent).join()')
                        await pg.click('[data-g-period="month"]'); after = await pg.eval_on_selector_all('[data-g-price-month]', 'e => e.map(x => x.textContent).join()')
                        if before == after: bad.append('billing switch does not change the prices')
                        await pg.click('[data-g-period="year"]')
                    if await pg.query_selector('[data-g-nav-toggle]'):
                        await pg.click('[data-g-nav-toggle]'); await pg.wait_for_timeout(100)
                        if not await pg.is_visible('.g-nav__links a'): bad.append('phone menu does not open')
                        elif await pg.get_attribute('[data-g-nav-toggle]', 'aria-expanded') != 'true': bad.append('menu button does not set aria-expanded')
                if w == 390 and mode in ('dark', 'white') and await pg.query_selector('[data-g-mode-toggle]'):   # the switch flips the mode
                    want = 'dark' if mode.startswith('white') else 'light'
                    await pg.click('[data-g-mode-toggle]')
                    if await pg.get_attribute('html', 'data-mode') != want: bad.append('mode switch does not change to ' + want)
                fails += ['%s %s @%s: %s' % (rel, mode, 'large-text' if big else str(w) + 'px', m) for m in bad]
                await pg.close()
        await b.close()
    srv.shutdown()
    print('glow check: %d pages · %d runs · %d problems' % (len(pages), runs, len(fails)))
    for f in fails: print('  FAIL', f)
    return 1 if fails else 0

if __name__ == '__main__':
    if sys.argv[1:] == ['--sync']:
        d = sync(True); print('synced: ' + (', '.join(d) if d else 'nothing to change')); sys.exit(0)
    pages = [os.path.abspath(a) for a in sys.argv[1:]] or [os.path.join(ROOT, 'index.html')] + sorted(glob.glob(os.path.join(ROOT, 'examples', '*.html')))
    sys.exit(asyncio.run(main(pages)))
