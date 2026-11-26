---
name: glow-landing-ui
description: Build glowing, responsive landing and pricing pages in dark or white mode (serif headlines, orange-to-pink glow cards, big gradient prices, monthly/yearly switch, sticky phone CTA) as plain HTML + one CSS file, CSP-safe and checked at 5 widths.
---

# Glow UI · v2.4 — glowing landing pages, pricing and dashboards (12 themes, white/dark, glass)

Use this skill when someone asks for a **landing page, sales page, pricing page, offer page, waitlist or course/product page** in the dark "glow" style: black background, a big serif headline with a gradient price, one glowing card with a badge, check-list features, and a gradient button. Works for any product; the colours change with one attribute.

**Before writing code:** read `RULES.md` fully, restate the 5 rules most relevant to the task, and ask before breaking one.
**At the end:** run `python3 tools/check.py <your pages>` and paste the last line. Don't say "done" while it reports problems (G12).

<!-- RULES:BEGIN (from RULES.md by tools/check.py --sync, do not edit) -->
- **G1** MUST link `glow/glow.css` and `glow/glow.js` (in `<head>`, without `defer`, so a saved white/dark mode applies before the page paints) and use `g-` classes. MUST NOT add a CSS framework, a build step, or a second design system.
- **G2** MUST NOT scroll sideways at 360, 390, 412, 768 or 1366 px, or with large text (html 20px). Text wraps; only short groups (a price, "for $55") may use `g-nowrap`.
- **G3** MUST NOT clip or overlap text: no fixed heights on text boxes, and no `overflow:hidden` without an ellipsis.
- **G4** In dark **and** white mode, text MUST pass 4.5:1 contrast (3:1 for text ≥ 24px or bold ≥ 18.7px). Gradient-filled text is only for large numbers and headline words. Small text on black uses `--g-soft`/`--g-muted`, never darker.
- **G5** Buttons, links in nav, menu and form controls MUST be at least 44px tall.
- **G6** MUST NOT use inline `style=""`, inline `<script>` or `on…=` handlers. Pages ship with a CSP meta tag (`style-src 'self'; script-src 'self'`).
- **G7** Each page MUST have `<html lang>`, the viewport meta, a meta description, exactly one `<h1>`, headings in order, `alt` on every `<img>`, and a skip link when there is a nav.
- **G8** Prices MUST use the serif display font with tabular numbers. The `$` is a smaller superscript, the period (`/yr`, `/mo`) is in the sans font, and an old price is `<s>` with the red strike. MUST NOT use monospace for numbers.
- **G9** Behaviour MUST work: the billing switch changes every price, and the phone menu opens and sets `aria-expanded`. The white/dark switch (`[data-g-mode-toggle]`) flips the mode and remembers it. Motion respects `prefers-reduced-motion`.
- **G10** One glowing card per screen. It holds the offer you want people to pick, and other plans use `g-plan--quiet` or `g-row-plan`. Exactly one gradient (`g-btn--glow`) button per card.
- **G11** MUST NOT invent proof. Numbers ("24,000+ creators"), testimonials, logos and guarantees come from the user. Until they do, write them as clearly marked placeholders. MUST NOT copy another company's name, logo or exact copy.
- **G12** Finish by running `python3 tools/check.py` (add your page paths) and paste its last line. MUST NOT say "done" while it reports problems.
- **G13** Colours MUST come from the theme variables (`--g-from`, `--g-to`, `--g-accent-text`, `--g-text`, `--g-soft`, `--g-card`, `--g-line`…). Pick one of the 12 themes with `data-glow`, or let the admin choose with `examples/admin-theme.html`, where custom colours are deepened automatically until text passes G4. Glass uses `data-glass="soft|strong"`, and gradient containers use `data-fill="soft|vivid"` or `.g-fill` / `.g-fill--vivid` / `.g-fill--bold`, only. MUST NOT hard-code colours or make cards more transparent than the built-in glass.
<!-- RULES:END -->

## 1. Ask first (at most 3 questions, only if the brief doesn't say)
1. **The offer:** product name, the plan to push (price, period, old price or saving), the cheaper fallback plan.
2. **The proof you may show:** member count, guarantee, real quotes. If there is none, use marked placeholders (G11).
3. **Look:** one of the 12 themes (`sunset` default, `ocean`, `lime`, `violet`, `gold`, `ruby`, `mint`, `sky`, `aurora`, `coral`, `ember`, `mono`) or two brand colours; dark, white or `auto`; glass off, `soft` or `strong`. If the admin should change it later, include `admin-theme.html`.

Then build `index.html` (full site) and/or `pricing.html` (single offer screen) next to a copy of `glow/`.

## 2. Files
```
glow/glow.css     the whole design system (tokens, type, nav, buttons, hero, plan cards, sections, sticky CTA, motion)
glow/glow.js      menu toggle, billing switch, sticky phone CTA, reveal on scroll, year — no inline JS needed
glow/fonts/       DM Serif Display (headlines, prices) + Inter (text), self-hosted woff2
examples/         pricing.html (one-screen offer), landing.html (full site), dashboard.html (member area), admin-theme.html (admin picks colours, mode, glass)
tools/check.py    the checks (5 widths + large text, contrast, tap targets, CSP, headings, behaviour)
```
If `glow/` is not in the project yet, copy it from the repository. Without the repository, write both files from the Appendix, and use Google Fonts for DM Serif Display + Inter (add `fonts.googleapis.com` / `fonts.gstatic.com` to the CSP).

## 3. Page shell (every page)
```html
<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; base-uri 'self'; form-action 'self'">
<title>Offer in one line · Brand</title>
<meta name="description" content="What you get and the price, in one sentence.">
<meta name="theme-color" content="#000000">
<link rel="stylesheet" href="glow/glow.css">
<script src="glow/glow.js"></script>   <!-- no defer: the saved white/dark mode applies before paint -->
</head>
<body>  <!-- colour preset: <html … data-glow="ocean|lime|violet|gold">  ·  mode: <html … data-mode="light|dark|auto"> -->
```

## 4. The offer block (the screenshot look)
```html
<main class="g-hero"><div class="g-wrap g-offer">
  <a class="g-brand" href="/"><svg class="g-brand__mark" …></svg><span class="g-brand__name"><span>Brand</span><span>Name</span></span></a>
  <h1 class="g-h1">12 months of<br>AI video training <span class="g-nowrap">for <span class="g-grad-text g-num"><span class="g-sup">$</span>55</span></span></h1>
  <p class="g-lead">Join 24,000+ creators and get the roadmap, challenges and paid opportunities.</p>

  <section class="g-plan" data-g-live aria-labelledby="plan-year">
    <p class="g-badge">Save $53</p>
    <div class="g-plan__head">
      <h2 class="g-plan__name" id="plan-year">Yearly access</h2>
      <p class="g-price"><span class="g-price__cur">$</span><span class="g-price__amt g-grad-text">55</span><span class="g-price__per">/yr</span></p>
      <p class="g-plan__was">Instead of <s>$108</s> paid monthly</p>
    </div>
    <hr class="g-plan__rule">
    <ul class="g-checks">
      <li><span class="g-check" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg></span>Full roadmap access</li>
      …
    </ul>
    <a class="g-btn g-btn--glow g-btn--block g-btn--lg" href="/checkout?plan=year">Get the full year</a>
  </section>

  <a class="g-row-plan" href="/checkout?plan=month">
    <span class="g-row-plan__name">Monthly</span>
    <span class="g-row-plan__price g-num"><sup>$</sup>9<small>/mo</small></span>
    <span class="g-row-plan__link">Want to try it first?</span>
  </a>
  <p class="g-tagline">Learn AI video. Start creating faster.</p>
  <div class="g-glowline" aria-hidden="true"></div>
</div></main>
```
- **Headline:** 2 lines, with the price as the gradient word. Keep only "for $55" together (`g-nowrap`), never the whole line (G2).
- **Badge:** the saving in money ("Save $53") beats a percentage. Keep it at most 3 words.
- **Old price:** "Instead of ~~$108~~ paid monthly" (the real 12 × monthly total). Never invent an old price.
- **Features:** 4 items work best (2×2 on desktop, 1 column on phones), each at most 4 words.
- **Button text** says what they get ("Get the full year"), not "Submit" or "Buy".

## 5. Full site sections (see `examples/landing.html`)
| Section | Markup |
|---|---|
| Nav (sticky, blurred; phone menu) | `<header class="g-nav" data-g-nav>` → `.g-wrap.g-nav__in` → brand · `button.g-nav__toggle[data-g-nav-toggle][aria-expanded=false][aria-controls]` · `ul.g-nav__links#id` · `button.g-mode.g-nav__mode[data-g-mode-toggle]` · `a.g-btn.g-btn--glow.g-btn--sm.g-nav__cta` (hidden under 420 px; the hero and sticky bar carry it) |
| Skip link | `<a class="g-skip" href="#main">Skip to content</a>` as the first thing in `body` |
| Hero | `section.g-hero` → `.g-wrap.g-offer` → `p.g-kicker` · `h1.g-h1` (one gradient word) · `p.g-lead` · `.g-hero__actions` (glow + ghost button) · `.g-stats` > `.g-stat` (`.g-stat__n` + `.g-stat__l`) |
| Features | `section.g-section` → centered kicker + `h2.g-h2` → `.g-features` > `article.g-feature` (`.g-feature__icon` svg, `h3`, `p`) — 3 or 6 items |
| Steps | `ol.g-steps` > `li` (`<b>` title + `<span>` text) — numbers are automatic |
| Pricing with switch | `.g-switch[role=group][data-g-billing="#plans"]` > `button[data-g-period=month|year][aria-pressed]` · `.g-plans#plans` > `section.g-plan` (one glowing) + `.g-plan--quiet` · prices `<span data-g-price-month="9" data-g-price-year="55">55</span>` · per-period text `[data-g-show="year"]` / `[data-g-show="month"][hidden]` |
| Quotes | `.g-quotes` > `figure.g-quote` > `blockquote` + `figcaption` (real quotes only, G11) |
| FAQ | `.g-faq` > `details` > `summary` + `div` (no JS needed) |
| Final CTA | `.g-cta-band` with `h2.g-h2`, `p.g-lead.g-narrow.g-cta-band__lead`, `.g-hero__actions` |
| Footer | `footer.g-footer` > `.g-wrap.g-footer__in` (brand, `ul` links, `©` + `<span data-g-year>`) |
| Sticky phone CTA | `<div class="g-sticky" data-g-sticky data-g-sticky-after=".g-hero__actions" aria-hidden="true">` with `.g-sticky__txt` (`<b>` price + muted line) + `a.g-btn.g-btn--glow.g-btn--sm` — hidden on desktop |
| Fade-in | add `g-reveal` to cards; `glow.js` reveals them (off with reduced motion and without JS) |

## 5b. Member dashboard (see `examples/dashboard.html`)
| Part | Markup |
|---|---|
| Layout | `.g-app` > `aside.g-side` (desktop ≥ 1024 px: brand, `ul.g-side__nav` > `a.g-side__link[aria-current=page]` with an svg and optional `.g-pill`, `.g-side__foot` with `.g-mini-plan`, `.g-user`, and a **Log out POST form**) + `.g-main` |
| Top bar | `header.g-top` with brand (phones only), `label.g-top__search` (desktop only), `.g-mode` switch, `a.g-iconbtn` bell with `.g-dot`, `a.g-avatar` |
| Content | `main.g-dash` > `.g-hello` (h1 greeting with one gradient name) · `.g-grid.g-grid--main` (2 columns ≥ 1100 px) |
| Balance (the one glowing card, G10) | `section.g-plan.g-balance` > `.g-badge` (top-right), `h2.g-balance__label`, `.g-price`, `p.g-balance__sub`, `.g-balance__actions` (glow + ghost button) |
| Panels | `.g-panel` > `.g-panel__head` (`h2.g-panel__title` + `a.g-link`) |
| Numbers | `.g-kpis` > `article.g-kpi` (`.g-kpi__top` with `.g-kpi__icon`, `p.g-kpi__n` with `<small>` unit, `.g-kpi__hint` or `.g-bar`) |
| Progress | `<span class="g-bar g-bar--60" role="progressbar" aria-valuenow="60" …><i></i></span>`, in steps of 5 (no inline styles) |
| Lists | `ul.g-lessons` > `a.g-lesson` (`.g-thumb`, text, bar, %) · `.g-opps` > `.g-opp` · `ul.g-rows` > `li.g-row` (`.g-row__txt`, `.g-row__amt` with `.g-pill--ok|--wait`) |
| Challenge | `.g-panel.g-challenge` with `.g-pill--wait`, serif `h3`, `.g-countdown` (3 boxes) |
| Phone tab bar | `nav.g-tabbar` > 5 × `a.g-tab` (`[aria-current=page]`), the middle one `.g-tab--main` raised with the gradient |

## 5c. Themes, admin appearance page and glass
- **Themes:** `<html data-glow="ocean">`. All 12 were generated with contrast checks: text on the gradient reads at ≥ 4.5:1 in the middle, and the accent text reads at ≥ 4.5:1 on the page, in both modes. Light gradients (lime, gold, mint, sky, coral, mono) use dark text on buttons.
- **Admin page** (`examples/admin-theme.html`) has:
  - swatches for every theme plus "My colours" (two colour pickers);
  - Dark/White/Follow device;
  - Glass Off/Soft/Strong;
  - Container colours Plain/Soft gradient/Vivid gradient;
  - a live preview, Save, Reset;
  - a "For your website" box with the exact `<html …>` tag and the CSS variables for custom colours.
  It saves to `localStorage` (`glow-theme`, `glow-mode`). On a live site, save the same `{glow, glass, from, to, mode}` on the server and print the attributes on `<html>`.
- **Custom colours:** `GlowTheme.customVars(from, to)` deepens the colours until the text passes (and reports by how much). Don't skip it, because bright yellow + white text is unreadable.
- **Glass:** `<html data-glass="soft|strong">` frosts panels, cards, the sidebar, top bar, tab bar, nav, FAQ and sticky bar over a soft backdrop made from the theme colours. It is never more transparent than 50% (dark) or 52% (white), so text keeps its contrast. Browsers without `backdrop-filter` get solid cards.
- **Gradient containers:** `<html data-fill="soft|vivid">` gives every panel, card, stat, feature, lesson and plan a gradient made from the theme colours. Cards in a row lean different ways, and accent text switches to `--g-accent-strong` so it stays readable on the tint. For one container only, use `.g-fill` (soft) or `.g-fill--vivid`.
- **Full-colour box:** `.g-fill--bold` (see the "Invite a friend" strip on the dashboard). It uses the text-safe middle of the gradient (`--g-grad-safe`), and all text, pills and buttons inside switch to `--g-on`. Use one per screen for a promo or summary, never for long text.
- **Test any look by link:** `page.html?theme=aurora&glass=strong&fill=vivid&mode=white`.
- **The logo** gradient follows the theme (`.g-brand__mark` stops use `--g-from` / `--g-to`).

## 6. Colours, white mode and type
- **White mode:** `<html data-mode="light">` gives a warm off-white page (`#fbf8f6`), white cards, dark text, a soft coloured glow, and a gradient darkened by 20–30% so white button text and the gradient price keep their contrast. `data-mode="auto"` follows the phone or computer setting.
- **Switch:** `<button class="g-mode" type="button" data-g-mode-toggle aria-pressed="false" aria-label="Switch to white mode">` with a moon svg (`.g-mode__moon`) and a sun svg (`.g-mode__sun`). Put it in the nav before the CTA (`g-nav__mode`) or top-right on single pages (`g-corner`). It remembers the choice and updates `theme-color`.
- **Links:** `page.html?mode=white` / `?mode=dark` open a page in that mode, which is handy for sharing and for the checks.
- **Don't** hard-code `#000`, `#fff` or `rgba(0,0,0,…)` in your own CSS. Use `--g-bg`, `--g-card`, `--g-text`, `--g-soft`, `--g-line` so both modes work.
- **Presets:** `<html data-glow="ocean">`. Custom colours: override `--g-from`, `--g-to`, `--g-hot` (glow), `--g-accent-text` (the gradient colour used as plain small text, ≥ 4.5:1 on black) and `--g-on` (text on the gradient: white for dark gradients, near-black for `lime`/`gold`).
- **Type:** headlines and prices use `--g-serif` (DM Serif Display), body text uses `--g-sans` (Inter). Sizes use `clamp()`, so they scale with the screen. Never set fixed px font sizes.
- **Backgrounds:** `--g-bg` is pure black, `--g-card` is the card, `--g-raise` is for icons and checks. Lines use `--g-line`.
- **Glow:** only `.g-plan` (once per screen), `.g-cta-band`, `.g-badge`, `.g-btn--glow`, `.g-glowline` and the sticky bar. More glow looks cheap.

## 7. Mistakes to avoid
- The whole headline in `nowrap`. It overflows with large phone text, so keep only the price group together.
- Inline `style=""`. The CSP blocks it, and the check fails. Add a class in your own CSS file instead.
- Two glowing cards side by side. People can't tell which to pick.
- Grey small text like `#666` on black. It fails contrast, so use `--g-muted` (`#a8a09a`) or lighter.
- Fake urgency (countdowns that reset, fake "3 spots left") and invented testimonials.
- Nav links under 44px tall, or "Join now" as a 36px button.

## 8. Checks
```
pip install playwright && python -m playwright install chromium    # once
python3 tools/check.py                       # examples/
python3 tools/check.py index.html pricing.html
python3 tools/check.py --sync                # after editing RULES.md or glow.css/js: refreshes the rules block, Appendix and AI entry files
```
The checks run in dark and white mode, at 360, 390, 412, 768 and 1366 px and with large text, looking for:
- sideways scroll, text past the edge, clipped or overlapping text;
- contrast;
- tap targets;
- console/CSP errors, inline style/script/handlers, `.php` links;
- lang, viewport, description, one h1, heading order, img alt;
- that the billing switch, phone menu and white/dark switch work;
- sample themes with glass and gradient containers. Contrast is measured on the real background, including gradients (at 25/50/75%) and see-through layers.

## Appendix A · glow/glow.css
<!-- CSS:BEGIN -->
```css
/* Glow UI · v2.1 — dark (and white), glowing landing and pricing pages. One CSS file, no framework, no build step.
   Prefix: g-   Colours: change the 4 brand variables (or pick a preset with data-glow="sunset|ocean|lime|violet|gold").
   12 colour themes: data-glow="sunset|ocean|lime|violet|gold|ruby|mint|sky|aurora|coral|ember|mono" (admin page: examples/admin-theme.html).
   Glass: data-glass="soft|strong" turns cards, bars and menus into frosted glass over a soft colour backdrop.
   White mode: <html data-mode="light">, or data-mode="auto" to follow the device; a [data-g-mode-toggle] button switches and remembers it.
   Rules: RULES.md. Recipes: SKILL.md. */

@font-face{font-family:"Glow Serif";src:url(fonts/serif.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Glow Serif";src:url(fonts/serif-italic.woff2) format("woff2");font-weight:400;font-style:italic;font-display:swap}
@font-face{font-family:"Glow Sans";src:url(fonts/inter.woff2) format("woff2");font-weight:100 900;font-style:normal;font-display:swap}

/* ---------- 1. tokens ---------- */
:root{
  --g-bg:#000000; --g-card:#0a0604; --g-raise:#140c08;
  --g-text:#f5f1ee; --g-soft:#d9d2cc; --g-muted:#a8a09a; --g-line:rgb(255 255 255 / .14);
  --g-strike:#ff5a5a;
  --g-grad:linear-gradient(90deg,var(--g-from),var(--g-to));
  --g-grad-v:linear-gradient(180deg,var(--g-from) 10%,var(--g-hot) 60%,var(--g-to));
  --g-serif:"Glow Serif","DM Serif Display",Georgia,"Times New Roman",serif;
  --g-sans:"Glow Sans",Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  --g-r:1.5rem; --g-r-sm:.75rem; --g-pill:999px;
  --g-glow:0 0 0 1px color-mix(in srgb,var(--g-hot) 40%,transparent),0 0 18px color-mix(in srgb,var(--g-hot) 55%,transparent),0 0 60px color-mix(in srgb,var(--g-to) 30%,transparent);
  --g-veil:rgb(0 0 0 / .72); --g-menu:#050302; --g-tint:color-mix(in srgb,var(--g-hot) 7%,transparent); --g-sticky-bg:rgb(10 6 4 / .92); --g-skip-on:#000;
  --g-glow-strong:0 0 0 1px color-mix(in srgb,var(--g-hot) 50%,transparent),0 0 26px color-mix(in srgb,var(--g-hot) 70%,transparent),0 0 80px color-mix(in srgb,var(--g-to) 36%,transparent);
  --g-accent-strong:color-mix(in srgb,var(--g-accent-text) 60%,#fff);   /* accent text on tinted or gradient containers */
  --g-grad-safe:linear-gradient(135deg,color-mix(in srgb,var(--g-from) 75%,var(--g-to)),color-mix(in srgb,var(--g-from) 25%,var(--g-to)));   /* the text-safe middle of the gradient, for full-colour boxes */
  --g-max:68rem; --g-pad:clamp(1rem,4vw,2rem);
  --g-tabular:"tnum" 1,"lnum" 1;
  color-scheme:dark;
}

/* colour themes (generated with contrast checks: text on the gradient ≥ 4.5:1 in the middle, small accent text ≥ 4.5:1 on the page, in dark and white mode).
   --g-from/--g-to/--g-hot = dark mode · --g-*-l = white mode · --g-on = text on the gradient · pick one with <html data-glow="…"> */
:root,[data-glow="sunset"]{--g-from:#c25d14;--g-to:#c2245f;--g-hot:#ff4d2e;--g-on:#ffffff;--g-accent-text:#ff4d2e;--g-from-l:#c25d14;--g-to-l:#c2245f;--g-hot-l:#ff4d2e;--g-accent-l:#c73c24;--g-on-l:#ffffff}
[data-glow="ocean"]{--g-from:#178fa2;--g-to:#4345a4;--g-hot:#3b82f6;--g-on:#ffffff;--g-accent-text:#3b82f6;--g-from-l:#178d9f;--g-to-l:#4244a1;--g-hot-l:#3a7ff1;--g-accent-l:#306bca;--g-on-l:#ffffff}
[data-glow="lime"]{--g-from:#a3e635;--g-to:#10b981;--g-hot:#4ade80;--g-on:#0b0a10;--g-accent-text:#4ade80;--g-from-l:#a3e635;--g-to-l:#10b981;--g-hot-l:#4ade80;--g-accent-l:#297c48;--g-on-l:#0b0a10}
[data-glow="violet"]{--g-from:#9264c0;--g-to:#b33774;--g-hot:#a855f7;--g-on:#ffffff;--g-accent-text:#a855f7;--g-from-l:#9264c0;--g-to-l:#b33774;--g-hot-l:#a855f7;--g-accent-l:#9049d4;--g-on-l:#ffffff}
[data-glow="gold"]{--g-from:#fde68a;--g-to:#f59e0b;--g-hot:#fbbf24;--g-on:#0b0a10;--g-accent-text:#fbbf24;--g-from-l:#fde68a;--g-to-l:#f59e0b;--g-hot-l:#fbbf24;--g-accent-l:#886713;--g-on-l:#0b0a10}
[data-glow="ruby"]{--g-from:#d64c50;--g-to:#a120b1;--g-hot:#f43f5e;--g-on:#ffffff;--g-accent-text:#f43f5e;--g-from-l:#d64c50;--g-to-l:#a120b1;--g-hot-l:#f43f5e;--g-accent-l:#cd354f;--g-on-l:#ffffff}
[data-glow="mint"]{--g-from:#5eead4;--g-to:#22c55e;--g-hot:#2dd4bf;--g-on:#0b0a10;--g-accent-text:#2dd4bf;--g-from-l:#5eead4;--g-to-l:#22c55e;--g-hot-l:#2dd4bf;--g-accent-l:#1a7b6f;--g-on-l:#0b0a10}
[data-glow="sky"]{--g-from:#7dd3fc;--g-to:#3b82f6;--g-hot:#60a5fa;--g-on:#0b0a10;--g-accent-text:#60a5fa;--g-from-l:#7dd3fc;--g-to-l:#3b82f6;--g-hot-l:#60a5fa;--g-accent-l:#4170aa;--g-on-l:#0b0a10}
[data-glow="aurora"]{--g-from:#24946b;--g-to:#6140ac;--g-hot:#22d3ee;--g-on:#ffffff;--g-accent-text:#22d3ee;--g-from-l:#24946b;--g-to-l:#6140ac;--g-hot-l:#22d3ee;--g-accent-l:#147a8a;--g-on-l:#ffffff}
[data-glow="coral"]{--g-from:#fb923c;--g-to:#f472b6;--g-hot:#fb7185;--g-on:#0b0a10;--g-accent-text:#fb7185;--g-from-l:#fb923c;--g-to-l:#f472b6;--g-hot-l:#fb7185;--g-accent-l:#b04f5d;--g-on-l:#0b0a10}
[data-glow="ember"]{--g-from:#cc5e12;--g-to:#b41f1f;--g-hot:#ea580c;--g-on:#ffffff;--g-accent-text:#ea580c;--g-from-l:#c85c12;--g-to-l:#b11f1f;--g-hot-l:#e5560c;--g-accent-l:#c0480a;--g-on-l:#ffffff}
[data-glow="mono"]{--g-from:#f4f4f5;--g-to:#a1a1aa;--g-hot:#d4d4d8;--g-on:#0b0a10;--g-accent-text:#d4d4d8;--g-from-l:#f4f4f5;--g-to-l:#a1a1aa;--g-hot-l:#d4d4d8;--g-accent-l:#6e6e70;--g-on-l:#0b0a10}
.g-swatch--sunset{background:linear-gradient(135deg,#ff7a1a,#ff2f7d)}
.g-swatch--ocean{background:linear-gradient(135deg,#22d3ee,#6366f1)}
.g-swatch--lime{background:linear-gradient(135deg,#a3e635,#10b981)}
.g-swatch--violet{background:linear-gradient(135deg,#c084fc,#ec4899)}
.g-swatch--gold{background:linear-gradient(135deg,#fde68a,#f59e0b)}
.g-swatch--ruby{background:linear-gradient(135deg,#ff5a5f,#c026d3)}
.g-swatch--mint{background:linear-gradient(135deg,#5eead4,#22c55e)}
.g-swatch--sky{background:linear-gradient(135deg,#7dd3fc,#3b82f6)}
.g-swatch--aurora{background:linear-gradient(135deg,#34d399,#8b5cf6)}
.g-swatch--coral{background:linear-gradient(135deg,#fb923c,#f472b6)}
.g-swatch--ember{background:linear-gradient(135deg,#f97316,#dc2626)}
.g-swatch--mono{background:linear-gradient(135deg,#f4f4f5,#a1a1aa)}

/* ---------- 1b. white mode: <html data-mode="light">  (or data-mode="auto" = follow the phone/computer setting) ----------
   The same presets work: gradients are darkened so white text and gradient numbers keep their contrast on white (G4). */
[data-mode="light"]{
  color-scheme:light;
  --g-bg:#fbf8f6; --g-card:#ffffff; --g-raise:#f6efea;
  --g-text:#1c1410; --g-soft:#4a3f39; --g-muted:#6b5f58; --g-line:rgb(28 20 16 / .12);
  --g-grad:linear-gradient(90deg,var(--g-from-l),var(--g-to-l)); --g-on:var(--g-on-l);
  --g-grad-v:linear-gradient(180deg,var(--g-accent-l) 15%,color-mix(in srgb,var(--g-to) 60%,#000));
  --g-accent-text:var(--g-accent-l); --g-accent-strong:color-mix(in srgb,var(--g-accent-l) 70%,#000); --g-strike:#d92d2d;
  --g-grad-safe:linear-gradient(135deg,color-mix(in srgb,var(--g-from-l) 75%,var(--g-to-l)),color-mix(in srgb,var(--g-from-l) 25%,var(--g-to-l)));
  --g-veil:rgb(251 248 246 / .82); --g-menu:#ffffff; --g-tint:color-mix(in srgb,var(--g-hot) 7%,transparent); --g-sticky-bg:rgb(255 255 255 / .94); --g-skip-on:#fff;
  --g-glow:0 0 0 1px color-mix(in srgb,var(--g-hot) 30%,transparent),0 10px 30px -6px color-mix(in srgb,var(--g-hot) 35%,transparent),0 0 50px color-mix(in srgb,var(--g-to) 14%,transparent);
  --g-glow-strong:0 0 0 1px color-mix(in srgb,var(--g-hot) 40%,transparent),0 12px 38px -6px color-mix(in srgb,var(--g-hot) 45%,transparent),0 0 64px color-mix(in srgb,var(--g-to) 20%,transparent);
}
@media (prefers-color-scheme:light){
  [data-mode="auto"]{
    color-scheme:light;
    --g-bg:#fbf8f6; --g-card:#ffffff; --g-raise:#f6efea;
    --g-text:#1c1410; --g-soft:#4a3f39; --g-muted:#6b5f58; --g-line:rgb(28 20 16 / .12);
    --g-grad:linear-gradient(90deg,var(--g-from-l),var(--g-to-l)); --g-on:var(--g-on-l);
    --g-grad-v:linear-gradient(180deg,var(--g-accent-l) 15%,color-mix(in srgb,var(--g-to) 60%,#000));
    --g-accent-text:var(--g-accent-l); --g-accent-strong:color-mix(in srgb,var(--g-accent-l) 70%,#000); --g-strike:#d92d2d;
  --g-grad-safe:linear-gradient(135deg,color-mix(in srgb,var(--g-from-l) 75%,var(--g-to-l)),color-mix(in srgb,var(--g-from-l) 25%,var(--g-to-l)));
    --g-veil:rgb(251 248 246 / .82); --g-menu:#ffffff; --g-tint:color-mix(in srgb,var(--g-hot) 7%,transparent); --g-sticky-bg:rgb(255 255 255 / .94); --g-skip-on:#fff;
    --g-glow:0 0 0 1px color-mix(in srgb,var(--g-hot) 30%,transparent),0 10px 30px -6px color-mix(in srgb,var(--g-hot) 35%,transparent),0 0 50px color-mix(in srgb,var(--g-to) 14%,transparent);
    --g-glow-strong:0 0 0 1px color-mix(in srgb,var(--g-hot) 40%,transparent),0 12px 38px -6px color-mix(in srgb,var(--g-hot) 45%,transparent),0 0 64px color-mix(in srgb,var(--g-to) 20%,transparent);
  }
}
/* light/dark switch button */
.g-mode{flex:none;width:2.75rem;height:2.75rem;display:inline-grid;place-items:center;border-radius:.7rem;border:1px solid var(--g-line);background:var(--g-card);color:var(--g-text);cursor:pointer}
.g-mode svg{width:1.25rem;height:1.25rem}
.g-mode .g-mode__sun{display:none}
[data-mode="light"] .g-mode .g-mode__sun{display:block}[data-mode="light"] .g-mode .g-mode__moon{display:none}
.g-corner{position:absolute;top:max(1rem,env(safe-area-inset-top));right:max(1rem,env(safe-area-inset-right));z-index:20}

/* ---------- 2. base ---------- */
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{margin:0;background:var(--g-bg);color:var(--g-text);font:400 1rem/1.55 var(--g-sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
img,svg{display:block;max-width:100%}
a{color:inherit}
:focus-visible{outline:3px solid var(--g-accent-text);outline-offset:3px;border-radius:6px}
.g-skip{position:absolute;left:1rem;top:-4rem;z-index:60;padding:.75rem 1rem;border-radius:.6rem;background:var(--g-text);color:var(--g-skip-on);font-weight:700;text-decoration:none}
.g-skip:focus{top:1rem}
.g-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.g-wrap{width:100%;max-width:var(--g-max);margin-inline:auto;padding-inline:var(--g-pad)}
.g-narrow{max-width:40rem;margin-inline:auto}
.g-center{text-align:center}
.g-section{padding-block:clamp(3rem,9vw,6rem);position:relative}
.g-stack{display:grid;gap:var(--g-gap,1rem)}
.g-num{font-feature-settings:var(--g-tabular);font-variant-numeric:tabular-nums lining-nums}

/* ---------- 3. type ---------- */
.g-display,.g-h1,.g-h2,.g-h3{font-family:var(--g-serif);font-weight:400;letter-spacing:-.01em;margin:0;color:var(--g-text);text-wrap:balance;overflow-wrap:normal}
.g-h1{font-size:clamp(2.35rem,8.5vw,4.6rem);line-height:1.02}
.g-h2{font-size:clamp(1.9rem,5.6vw,3.1rem);line-height:1.06}
.g-h3{font-size:clamp(1.45rem,3.6vw,1.9rem);line-height:1.12}
.g-lead{font-size:clamp(.98rem,2.6vw,1.15rem);line-height:1.5;color:var(--g-soft);margin:0;text-wrap:pretty}
.g-kicker{font:700 .78rem/1.2 var(--g-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--g-accent-text);margin:0}
.g-grad-text{background:var(--g-grad-v);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.g-accent{color:var(--g-accent-text)}
.g-sup{font-size:.5em;vertical-align:.95em;margin-right:.03em;line-height:0}
.g-muted{color:var(--g-muted)}

/* ---------- 4. brand + nav ---------- */
.g-brand{min-height:2.75rem;display:inline-flex;align-items:center;gap:.6rem;text-decoration:none;color:var(--g-text);font:800 1.05rem/1 var(--g-sans);letter-spacing:-.01em}
.g-brand__mark{width:2.25rem;height:2.25rem;flex:none}
.g-brand__name{display:grid;line-height:1.02}
.g-nav{position:sticky;top:0;z-index:30;background:var(--g-veil);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--g-line)}
.g-nav__in{display:flex;align-items:center;gap:1rem;min-height:4rem}
.g-nav__links{display:flex;gap:1.5rem;margin-left:auto;list-style:none;padding:0;margin-block:0}
.g-nav__links a{display:inline-flex;align-items:center;min-height:2.75rem;text-decoration:none;color:var(--g-soft);font-weight:500;font-size:.95rem}
.g-nav__links a:hover{color:var(--g-text)}
.g-nav__cta{margin-left:1rem}
.g-nav__toggle{display:none;margin-left:auto;background:none;border:1px solid var(--g-line);color:var(--g-text);border-radius:.6rem;width:2.75rem;height:2.75rem;cursor:pointer}
@media (max-width:760px){
  .g-nav__toggle{display:inline-grid;place-items:center;margin-left:.5rem;order:3}
  .g-nav__links{display:none}
  .g-nav__cta{margin-left:auto}
  .g-nav.is-open .g-nav__links{display:grid;position:absolute;left:0;right:0;top:100%;background:var(--g-menu);border-bottom:1px solid var(--g-line);padding:1rem var(--g-pad) 1.25rem;gap:.25rem;margin:0}
  .g-nav.is-open .g-nav__links a{display:block;padding:.75rem 0;font-size:1.05rem}
}

/* ---------- 5. buttons ---------- */
.g-btn{--h:3.25rem;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:var(--h);padding:.7rem 1.5rem;border-radius:var(--g-r-sm);border:0;
  font:700 1.05rem/1.2 var(--g-sans);text-decoration:none;cursor:pointer;text-align:center;white-space:normal;transition:transform .15s,box-shadow .2s,filter .2s}
.g-btn svg{width:1.2rem;height:1.2rem;flex:none}
.g-btn--glow{background:var(--g-grad);color:var(--g-on);box-shadow:0 8px 30px -8px color-mix(in srgb,var(--g-hot) 75%,transparent),inset 0 1px 0 rgb(255 255 255 / .25)}
.g-btn--glow:hover{filter:brightness(1.07);transform:translateY(-1px)}
.g-btn--ghost{background:transparent;color:var(--g-text);border:1px solid var(--g-line)}
.g-btn--ghost:hover{border-color:color-mix(in srgb,var(--g-accent-text) 60%,transparent)}
.g-btn--block{width:100%}
.g-btn--lg{--h:3.6rem;font-size:1.15rem}
.g-btn--sm{--h:2.75rem;font-size:.92rem;padding:.45rem 1rem}

/* ---------- 6. hero ---------- */
.g-hero{position:relative;padding-block:clamp(2.5rem,9vw,6rem) clamp(1.5rem,5vw,3rem);text-align:center;isolation:isolate}
.g-hero::before{content:"";position:absolute;inset:-10% 0 auto;height:70%;z-index:-1;pointer-events:none;
  background:radial-gradient(50% 60% at 50% 30%,color-mix(in srgb,var(--g-hot) 22%,transparent),transparent 70%)}
.g-hero .g-brand{margin-bottom:clamp(1rem,4vw,1.75rem)}
.g-hero .g-lead{max-width:34rem;margin:clamp(.9rem,3vw,1.25rem) auto 0}
.g-hero__actions{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:center;margin-top:1.75rem}

/* ---------- 7. glowing plan card (the hero offer) ---------- */
.g-plan{position:relative;border-radius:var(--g-r);background:linear-gradient(180deg,var(--g-tint),transparent 40%),var(--g-card);
  padding:clamp(1.6rem,5vw,2.4rem) clamp(1.1rem,4vw,2.2rem) clamp(1.1rem,4vw,1.8rem);box-shadow:var(--g-glow);isolation:isolate}
.g-plan::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;background:var(--g-grad);z-index:-1;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.g-plan--quiet{box-shadow:none;background:var(--g-card)}
.g-plan--quiet::before{background:var(--g-line);padding:1px}
.g-badge{position:absolute;top:0;left:50%;transform:translate(-50%,-50%);white-space:nowrap;padding:.5rem 1.4rem;border-radius:var(--g-pill);
  background:var(--g-grad);color:var(--g-on);font:700 clamp(1rem,3.2vw,1.2rem)/1.2 var(--g-sans);box-shadow:0 0 22px color-mix(in srgb,var(--g-hot) 60%,transparent)}
.g-plan__head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.25rem 1rem}
.g-plan__name{font-family:var(--g-serif);font-size:clamp(1.75rem,6.4vw,2.6rem);line-height:1.05;margin:0}
.g-price{display:flex;align-items:baseline;gap:.15rem;margin:0;line-height:.9;font-family:var(--g-serif)}
.g-price__cur{font-size:clamp(1.5rem,5vw,2.2rem);align-self:flex-start;margin-top:.15em;color:var(--g-accent-text)}
.g-price__amt{font-size:clamp(4rem,17vw,6.5rem);letter-spacing:-.02em;font-feature-settings:var(--g-tabular)}
.g-price__per{font:500 clamp(1rem,3.4vw,1.3rem)/1 var(--g-sans);color:var(--g-text)}
.g-plan__was{width:100%;text-align:right;margin:.25rem 0 0;color:var(--g-soft);font-size:clamp(.82rem,2.6vw,.95rem)}
.g-plan__was s{color:var(--g-text);text-decoration-color:var(--g-strike);text-decoration-thickness:2px}
.g-plan__rule{border:0;border-top:1px solid var(--g-line);margin:clamp(.9rem,3vw,1.25rem) 0}
.g-checks{list-style:none;margin:0 0 clamp(1rem,3.5vw,1.5rem);padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.8rem 1.25rem}
.g-checks li{display:flex;align-items:center;gap:.7rem;font-size:clamp(.9rem,2.8vw,1rem);color:var(--g-text);min-width:0}
.g-check{flex:none;width:1.9rem;height:1.9rem;border-radius:50%;display:grid;place-items:center;border:1px solid var(--g-line);background:var(--g-raise);color:var(--g-accent-text)}
.g-check svg{width:1rem;height:1rem}

/* secondary plan as one row: name | price | link */
.g-row-plan{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border:1px solid var(--g-line);border-radius:1.1rem;background:var(--g-card);
  margin-top:1rem;padding:.9rem clamp(.75rem,3vw,1.5rem);text-decoration:none;color:var(--g-text);transition:border-color .2s}
.g-row-plan:hover{border-color:color-mix(in srgb,var(--g-accent-text) 55%,transparent)}
.g-row-plan>*{padding-inline:clamp(.4rem,2vw,1rem);min-width:0}
.g-row-plan>*+*{border-left:1px solid var(--g-line)}
.g-row-plan__name{font-family:var(--g-serif);font-size:clamp(1.3rem,4.6vw,1.8rem);line-height:1.1}
.g-row-plan__price{font-family:var(--g-serif);font-size:clamp(1.5rem,5vw,2rem);line-height:1;white-space:nowrap}
.g-row-plan__price small{font:500 .55em var(--g-sans);color:var(--g-soft)}
.g-row-plan__price sup{font-size:.55em}
.g-row-plan__link{font-size:clamp(.8rem,2.5vw,.92rem);color:var(--g-soft);text-align:center}
.g-tagline{font-family:var(--g-serif);font-size:clamp(1.3rem,4.6vw,1.8rem);text-align:center;margin:clamp(1.25rem,5vw,2rem) 0 0;line-height:1.2}
.g-glowline{height:2px;margin:clamp(1rem,4vw,1.75rem) auto 0;max-width:46rem;border-radius:2px;
  background:linear-gradient(90deg,transparent,var(--g-from) 30%,var(--g-to) 70%,transparent);box-shadow:0 0 24px 4px color-mix(in srgb,var(--g-hot) 45%,transparent)}

/* billing switch (monthly / yearly) */
.g-switch{margin-top:1.25rem;display:inline-flex;padding:.3rem;border-radius:var(--g-pill);border:1px solid var(--g-line);background:var(--g-card);gap:.25rem}
.g-switch button{border:0;background:none;color:var(--g-soft);font:600 .95rem/1 var(--g-sans);padding:.7rem 1.1rem;border-radius:var(--g-pill);cursor:pointer;min-height:2.75rem}
.g-switch button[aria-pressed="true"]{background:var(--g-grad);color:var(--g-on)}
.g-switch .g-save{font-size:.75rem;opacity:.9;margin-left:.3rem}

/* pricing grid (several plans) */
.g-plans{display:grid;gap:clamp(1.5rem,4vw,1.75rem);grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));align-items:stretch;margin-top:2.5rem}
.g-plans .g-plan{display:flex;flex-direction:column}
.g-plans .g-checks{grid-template-columns:1fr}
.g-plans .g-btn{margin-top:auto}
.g-plans .g-price__amt{font-size:clamp(3.2rem,12vw,4.4rem)}

/* ---------- 8. sections ---------- */
.g-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9.5rem),1fr));gap:1rem;margin-top:2rem}
.g-stat{text-align:center;padding:1.1rem .75rem;border:1px solid var(--g-line);border-radius:1rem;background:var(--g-card)}
.g-stat__n{font-family:var(--g-serif);font-size:clamp(2rem,6vw,2.6rem);line-height:1}
.g-stat__l{color:var(--g-muted);font-size:.9rem;margin-top:.35rem}
.g-features{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));margin-top:2.25rem}
.g-feature{padding:1.4rem;border-radius:1.15rem;border:1px solid var(--g-line);background:linear-gradient(180deg,var(--g-raise),var(--g-card))}
.g-feature__icon{width:2.75rem;height:2.75rem;border-radius:.8rem;display:grid;place-items:center;background:var(--g-grad);color:var(--g-on);margin-bottom:1rem;box-shadow:0 0 22px -4px color-mix(in srgb,var(--g-hot) 70%,transparent)}
.g-feature__icon svg{width:1.4rem;height:1.4rem}
.g-feature h3{font:700 1.08rem/1.3 var(--g-sans);margin:0 0 .4rem}
.g-feature p{margin:0;color:var(--g-soft);font-size:.95rem}
.g-steps{counter-reset:s;list-style:none;padding:0;margin:2.25rem 0 0;display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr))}
.g-steps li{counter-increment:s;padding:1.25rem 1.25rem 1.25rem 4.25rem;position:relative;border-radius:1rem;border:1px solid var(--g-line);background:var(--g-card)}
.g-steps li::before{content:counter(s);position:absolute;left:1.1rem;top:1.15rem;width:2.2rem;height:2.2rem;border-radius:50%;display:grid;place-items:center;
  font:700 1rem var(--g-sans);background:var(--g-grad);color:var(--g-on)}
.g-steps b{display:block;margin-bottom:.2rem}
.g-steps span{color:var(--g-soft);font-size:.95rem}
.g-quotes{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));margin-top:2.25rem}
.g-quote{margin:0;padding:1.4rem;border-radius:1.15rem;border:1px solid var(--g-line);background:var(--g-card)}
.g-quote blockquote{margin:0 0 1rem;font-family:var(--g-serif);font-size:1.25rem;line-height:1.35}
.g-quote figcaption{color:var(--g-muted);font-size:.9rem}
.g-faq{max-width:46rem;margin:2rem auto 0;border-top:1px solid var(--g-line)}
.g-faq details{border-bottom:1px solid var(--g-line)}
.g-faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.1rem .25rem;font-weight:600;font-size:1.02rem;min-height:3rem}
.g-faq summary::-webkit-details-marker{display:none}
.g-faq summary::after{content:"+";font:400 1.6rem/1 var(--g-sans);color:var(--g-accent-text);flex:none;transition:transform .2s}
.g-faq details[open] summary::after{transform:rotate(45deg)}
.g-faq details>div{padding:0 .25rem 1.2rem;color:var(--g-soft)}
.g-cta-band{text-align:center;border-radius:var(--g-r);padding:clamp(2rem,6vw,3.5rem) var(--g-pad);background:radial-gradient(80% 120% at 50% 0%,color-mix(in srgb,var(--g-hot) 25%,transparent),transparent 70%),var(--g-card);box-shadow:var(--g-glow)}
.g-footer{border-top:1px solid var(--g-line);padding-block:2rem 6rem;color:var(--g-muted);font-size:.9rem}
.g-footer__in{display:flex;flex-wrap:wrap;gap:1rem 2rem;align-items:center;justify-content:space-between}
.g-footer ul{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;list-style:none;margin:0;padding:0}
.g-footer a{text-decoration:none;color:var(--g-soft)}

/* sticky phone CTA (appears after the hero offer scrolls away) */
.g-sticky{position:fixed;left:.75rem;right:.75rem;bottom:max(.75rem,env(safe-area-inset-bottom));z-index:40;display:flex;align-items:center;gap:.75rem;
  padding:.6rem .6rem .6rem 1rem;border-radius:1rem;background:var(--g-sticky-bg);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:var(--g-glow);
  transform:translateY(150%);transition:transform .3s}
.g-sticky.is-on{transform:none}
.g-sticky__txt{min-width:0;flex:1;font-size:.9rem;line-height:1.25}
.g-sticky__txt b{display:block;font-family:var(--g-serif);font-weight:400;font-size:1.15rem}
.g-sticky .g-btn{flex:none}
@media (min-width:900px){.g-sticky{display:none}}

/* ---------- 9. motion ---------- */
@keyframes g-breathe{50%{box-shadow:var(--g-glow-strong)}}
.g-plan.is-live{animation:g-breathe 4s ease-in-out infinite}
.g-reveal{opacity:0;transform:translateY(14px);transition:opacity .6s,transform .6s}
.g-reveal.is-in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.g-reveal{opacity:1;transform:none}}
.no-js .g-reveal{opacity:1;transform:none}

/* ---------- 10. small screens + large text ---------- */
@media (max-width:420px){
  .g-plan__head{justify-content:center;text-align:center}
  .g-plan__head .g-plan__was{text-align:center}
  .g-plan__head .g-price{justify-content:center}
}
@media (max-width:339px){
  .g-row-plan{grid-template-columns:1fr auto;row-gap:.6rem}
  .g-row-plan__link{grid-column:1/-1;border-left:0!important;border-top:1px solid var(--g-line);padding-top:.6rem}
}

/* ---------- 11. single-offer page (pricing.html) ---------- */
.g-offer{max-width:56rem}
.g-offer .g-h1{font-size:clamp(1.9rem,7.6vw,4.3rem)}
.g-offer .g-lead,.g-offer .g-plan,.g-offer .g-row-plan{max-width:44rem;margin-inline:auto}
.g-nowrap{white-space:nowrap}
.g-offer .g-plan{margin-top:clamp(2.5rem,8vw,3.25rem);text-align:left}
.g-plans .g-plan{text-align:left}
.g-cta-band__lead{margin:1rem auto 0}
.g-cta-band .g-h2{max-width:36rem;margin-inline:auto}
.g-plans .g-plan__was{text-align:left}
.g-plans .g-plan:has(.g-badge:not([hidden])){padding-top:clamp(2.4rem,7vw,2.8rem)}
.g-feature--link{display:block;text-decoration:none;text-align:left;transition:border-color .2s,transform .2s}
.g-feature--link:hover{border-color:color-mix(in srgb,var(--g-accent-text) 55%,transparent);transform:translateY(-2px)}
.g-feature--link .g-h3{margin-bottom:.5rem}
code{font-size:.9em;padding:.1em .35em;border-radius:.35em;background:var(--g-raise);color:var(--g-text)}
.g-nav__mode{margin-left:auto}
.g-nav__mode + .g-nav__cta{margin-left:.5rem}
@media (min-width:761px){.g-nav__mode{margin-left:1rem}.g-nav__links{margin-left:auto}}
@media (max-width:420px){.g-nav__cta{display:none}.g-nav__mode{margin-left:auto}}   /* the hero button and the sticky bar carry the CTA on small phones */

/* ---------- 12. member dashboard (examples/dashboard.html) ---------- */
.g-app{display:grid;grid-template-columns:1fr;min-height:100vh;min-height:100dvh}
.g-side{display:none}
@media (min-width:1024px){
  .g-app{grid-template-columns:16.5rem 1fr}
  .g-side{display:flex;flex-direction:column;gap:1.25rem;position:sticky;top:0;height:100vh;height:100dvh;overflow-y:auto;padding:1.25rem 1rem;border-right:1px solid var(--g-line);background:var(--g-card)}
}
.g-side__nav{display:grid;gap:.25rem;list-style:none;margin:0;padding:0}
.g-side__label{font:700 .72rem/1 var(--g-sans);letter-spacing:.14em;text-transform:uppercase;color:var(--g-muted);margin:.75rem .75rem .25rem}
.g-side__link{display:flex;align-items:center;gap:.75rem;min-height:2.75rem;padding:.55rem .75rem;border-radius:.8rem;text-decoration:none;color:var(--g-soft);font-weight:500}
.g-side__link svg{width:1.25rem;height:1.25rem;flex:none}
.g-side__link:hover{background:var(--g-raise);color:var(--g-text)}
.g-side__link[aria-current="page"]{background:var(--g-grad);color:var(--g-on);font-weight:700;box-shadow:0 8px 24px -10px color-mix(in srgb,var(--g-hot) 80%,transparent)}
.g-side__link .g-pill{margin-left:auto}
.g-side__foot{margin-top:auto;display:grid;gap:.75rem}
.g-mini-plan{padding:1rem;border-radius:1rem;background:linear-gradient(180deg,var(--g-tint),transparent),var(--g-raise);border:1px solid var(--g-line)}
.g-mini-plan b{display:block;font-family:var(--g-serif);font-weight:400;font-size:1.25rem}
.g-mini-plan span{color:var(--g-muted);font-size:.85rem}
.g-user{display:flex;align-items:center;gap:.7rem;min-width:0}
.g-user__txt{min-width:0;line-height:1.25}.g-user__txt b{display:block;font-size:.92rem}.g-user__txt span{display:block;font-size:.8rem;color:var(--g-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.g-avatar{text-decoration:none;flex:none;width:2.6rem;height:2.6rem;border-radius:50%;display:grid;place-items:center;background:var(--g-grad);color:var(--g-on);font:700 .9rem var(--g-sans)}
.g-logout{display:flex;align-items:center;justify-content:center;gap:.5rem;width:100%}
.g-main{min-width:0;padding-bottom:6.5rem}
@media (min-width:1024px){.g-main{padding-bottom:2rem}}
.g-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:.6rem;min-height:4rem;padding:.6rem var(--g-pad);background:var(--g-veil);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--g-line)}
.g-top .g-brand{margin-right:auto}
.g-top__search{display:none;align-items:center;gap:.5rem;flex:1;max-width:26rem;margin-right:auto;min-height:2.75rem;padding:0 .9rem;border-radius:.8rem;border:1px solid var(--g-line);background:var(--g-card);color:var(--g-muted)}
.g-top__search input{flex:1;min-width:0;border:0;background:none;color:var(--g-text);font:inherit;outline:0;text-overflow:ellipsis}
.g-top__search input::placeholder{color:var(--g-muted)}
@media (min-width:1024px){.g-top .g-brand{display:none}.g-top__search{display:flex}}
.g-top__search:focus-within{border-color:var(--g-accent-text)}
.g-iconbtn{position:relative;flex:none;width:2.75rem;height:2.75rem;display:inline-grid;place-items:center;border-radius:.7rem;border:1px solid var(--g-line);background:var(--g-card);color:var(--g-text);text-decoration:none}
.g-iconbtn svg{width:1.25rem;height:1.25rem}
.g-dot{position:absolute;top:.55rem;right:.6rem;width:.55rem;height:.55rem;border-radius:50%;background:var(--g-grad);box-shadow:0 0 0 2px var(--g-card)}
.g-dash{display:grid;gap:clamp(1rem,2.5vw,1.5rem);padding:clamp(1rem,3vw,2rem) var(--g-pad) 0;max-width:80rem;margin-inline:auto}
.g-hello{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:.75rem 1.5rem}
.g-hello .g-h2{font-size:clamp(1.75rem,5vw,2.6rem)}
.g-hello p{margin:.3rem 0 0;color:var(--g-soft)}
.g-grid{display:grid;gap:clamp(1rem,2.5vw,1.5rem)}
@media (min-width:1100px){.g-grid--main{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}}
.g-panel{border-radius:1.25rem;border:1px solid var(--g-line);background:var(--g-card);padding:clamp(1rem,3vw,1.4rem);min-width:0}
.g-panel__head{display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:1rem}
.g-panel__title{margin:0;font:700 1.05rem/1.3 var(--g-sans)}
.g-link{color:var(--g-accent-text);font-weight:600;font-size:.9rem;text-decoration:none;display:inline-flex;align-items:center;min-height:2.75rem}
.g-link:hover{text-decoration:underline}
/* balance card = the one glowing card on the dashboard (G10) */
.g-balance{position:relative;padding-top:clamp(2.2rem,6vw,2.6rem)}
.g-balance .g-badge{left:auto;right:1.25rem;transform:translateY(-50%)}
.g-balance__label{margin:0;color:var(--g-soft);font-size:.95rem}
.g-balance .g-price{margin:.35rem 0 .2rem}
.g-balance .g-price__amt{font-size:clamp(3rem,11vw,4.6rem)}
.g-balance__sub{margin:0;color:var(--g-muted);font-size:.9rem}
.g-balance__actions{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.25rem}
.g-balance__actions .g-btn{flex:1 1 9rem}
.g-kpis{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,10.5rem),1fr))}
.g-kpi{padding:1rem;border-radius:1rem;border:1px solid var(--g-line);background:var(--g-card);min-width:0}
.g-kpi__top{display:flex;align-items:center;gap:.6rem;color:var(--g-soft);font-size:.88rem}
.g-kpi__icon{flex:none;width:2.25rem;height:2.25rem;border-radius:.7rem;display:grid;place-items:center;background:var(--g-raise);color:var(--g-accent-text);border:1px solid var(--g-line)}
.g-kpi__icon svg{width:1.1rem;height:1.1rem}
.g-kpi__n{font-family:var(--g-serif);font-size:clamp(1.8rem,5vw,2.2rem);line-height:1;margin:.7rem 0 .25rem;font-feature-settings:var(--g-tabular)}
.g-kpi__n small{font:500 .45em var(--g-sans);color:var(--g-muted);margin-left:.2rem}
.g-kpi__hint{margin:0;color:var(--g-muted);font-size:.82rem}
.g-up{color:var(--g-accent-text);font-weight:700}
.g-bar{height:.45rem;border-radius:var(--g-pill);background:var(--g-raise);overflow:hidden;margin-top:.6rem;border:1px solid var(--g-line)}
.g-bar>i{display:block;height:100%;border-radius:inherit;background:var(--g-grad);width:var(--p,0%)}
/* progress without inline styles (CSP): g-bar--0 … g-bar--100 in steps of 5 */
.g-bar--0>i{width:0%}.g-bar--5>i{width:5%}.g-bar--10>i{width:10%}.g-bar--15>i{width:15%}.g-bar--20>i{width:20%}.g-bar--25>i{width:25%}.g-bar--30>i{width:30%}.g-bar--35>i{width:35%}.g-bar--40>i{width:40%}.g-bar--45>i{width:45%}.g-bar--50>i{width:50%}.g-bar--55>i{width:55%}.g-bar--60>i{width:60%}.g-bar--65>i{width:65%}.g-bar--70>i{width:70%}.g-bar--75>i{width:75%}.g-bar--80>i{width:80%}.g-bar--85>i{width:85%}.g-bar--90>i{width:90%}.g-bar--95>i{width:95%}.g-bar--100>i{width:100%}
.g-lessons{list-style:none;margin:0;padding:0;display:grid;gap:.6rem}
.g-lesson{display:flex;align-items:center;gap:.9rem;padding:.75rem;border-radius:1rem;border:1px solid var(--g-line);background:var(--g-raise);text-decoration:none;color:inherit;min-width:0}
.g-lesson:hover{border-color:color-mix(in srgb,var(--g-accent-text) 50%,transparent)}
.g-thumb{flex:none;width:3.4rem;height:3.4rem;border-radius:.8rem;display:grid;place-items:center;background:var(--g-grad);color:var(--g-on)}
.g-thumb svg{width:1.35rem;height:1.35rem}
.g-lesson__txt{flex:1;min-width:0}
.g-lesson__txt b{display:block;font-size:.95rem;line-height:1.3}
.g-lesson__txt span{display:block;color:var(--g-muted);font-size:.82rem;margin-top:.15rem}
.g-lesson__pct{flex:none;font-weight:700;font-size:.85rem;color:var(--g-soft);font-feature-settings:var(--g-tabular)}
.g-challenge{display:grid;gap:.9rem}
.g-challenge__top{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}
.g-pill{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .7rem;border-radius:var(--g-pill);font:700 .78rem/1.2 var(--g-sans);background:var(--g-raise);border:1px solid var(--g-line);color:var(--g-soft);white-space:nowrap}
.g-pill--hot{background:var(--g-grad);color:var(--g-on);border-color:transparent}
.g-pill--ok{color:#5fd496;background:color-mix(in srgb,#2f9e5e 12%,transparent);border-color:transparent}
[data-mode="light"] .g-pill--ok{color:#17703f}
.g-pill--wait{color:var(--g-accent-strong);background:color-mix(in srgb,var(--g-hot) 12%,transparent);border-color:transparent}
.g-challenge h3{margin:0;font-family:var(--g-serif);font-weight:400;font-size:clamp(1.4rem,4vw,1.75rem);line-height:1.15}
.g-challenge p{margin:0;color:var(--g-soft);font-size:.93rem}
.g-countdown{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}
.g-countdown div{text-align:center;padding:.6rem .25rem;border-radius:.8rem;background:var(--g-raise);border:1px solid var(--g-line)}
.g-countdown b{display:block;font-family:var(--g-serif);font-weight:400;font-size:1.6rem;line-height:1;font-feature-settings:var(--g-tabular)}
.g-countdown span{font-size:.75rem;color:var(--g-muted)}
.g-rows{list-style:none;margin:0;padding:0}
.g-row{display:flex;align-items:center;gap:.8rem;padding:.8rem 0;border-top:1px solid var(--g-line);min-width:0}
.g-row:first-child{border-top:0;padding-top:0}
.g-row__txt{flex:1;min-width:0}
.g-row__txt b{display:block;font-size:.93rem;font-weight:600}
.g-row__txt span{display:block;font-size:.8rem;color:var(--g-muted)}
.g-row__amt{text-align:right;font-weight:700;font-feature-settings:var(--g-tabular);white-space:nowrap}
.g-row__amt .g-pill{margin-top:.25rem}
.g-row__amt div{display:grid;justify-items:end;gap:.25rem}
.g-opps{display:grid;gap:.6rem}
.g-opp{display:flex;align-items:center;gap:.8rem;padding:.8rem;border-radius:1rem;border:1px solid var(--g-line);background:var(--g-raise);min-width:0}
.g-opp__txt{flex:1;min-width:0}.g-opp__txt b{display:block;font-size:.93rem}.g-opp__txt span{display:block;font-size:.8rem;color:var(--g-muted)}
.g-opp__pay{font-family:var(--g-serif);font-size:1.3rem;white-space:nowrap;font-feature-settings:var(--g-tabular)}
/* phone tab bar */
.g-tabbar{position:fixed;left:.6rem;right:.6rem;bottom:max(.6rem,env(safe-area-inset-bottom));z-index:30;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;
  padding:.4rem .3rem;border-radius:1.25rem;background:var(--g-sticky-bg);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid var(--g-line);box-shadow:0 10px 30px -10px rgb(0 0 0 / .45)}
@media (min-width:1024px){.g-tabbar{display:none}}
.g-tab{display:grid;justify-items:center;gap:.2rem;min-height:3.1rem;padding:.3rem 0;text-decoration:none;color:var(--g-muted);font:600 .72rem/1.1 var(--g-sans);text-align:center}
.g-tab svg{width:1.35rem;height:1.35rem}
.g-tab[aria-current="page"]{color:var(--g-accent-text)}
.g-tab--main span:first-child{width:3.3rem;height:3.3rem;margin-top:-1.6rem;border-radius:1.1rem;display:grid;place-items:center;background:var(--g-grad);color:var(--g-on);box-shadow:var(--g-glow)}
.g-tab--main{color:var(--g-text)}
.g-top__search svg{width:1.15rem;height:1.15rem;flex:none}
.g-grid--main{align-items:start}
a.g-avatar{width:2.75rem;height:2.75rem}

/* ---------- 13. glass: <html data-glass="soft|strong"> ----------
   Cards, bars, menus and panels become frosted glass over a soft backdrop made from the theme colours.
   Text stays on a solid-enough layer: glass is at least 50% opaque in dark mode and 52% in white mode (G4). */
[data-glass]{--g-glass:rgb(18 12 10 / .62);--g-glass-line:rgb(255 255 255 / .12);--g-glass-hi:inset 0 1px 0 rgb(255 255 255 / .07);--g-blur:18px}
[data-glass="strong"]{--g-glass:rgb(22 16 14 / .5);--g-glass-line:rgb(255 255 255 / .16);--g-blur:26px}
[data-mode="light"][data-glass]{--g-glass:rgb(255 255 255 / .66);--g-glass-line:rgb(255 255 255 / .75);--g-glass-hi:inset 0 1px 0 rgb(255 255 255 / .9),0 8px 30px -18px rgb(60 30 20 / .35)}
[data-mode="light"][data-glass="strong"]{--g-glass:rgb(255 255 255 / .52)}
@media (prefers-color-scheme:light){[data-mode="auto"][data-glass]{--g-glass:rgb(255 255 255 / .62);--g-glass-line:rgb(255 255 255 / .75);--g-glass-hi:inset 0 1px 0 rgb(255 255 255 / .9),0 8px 30px -18px rgb(60 30 20 / .35)}}
[data-glass] body{background:var(--g-bg)}
[data-glass] body::before{content:"";position:fixed;inset:-10%;z-index:-1;pointer-events:none;
  background:radial-gradient(36% 32% at 12% 8%,color-mix(in srgb,var(--g-from) 30%,transparent),transparent 70%),
             radial-gradient(40% 36% at 92% 18%,color-mix(in srgb,var(--g-to) 26%,transparent),transparent 70%),
             radial-gradient(42% 40% at 50% 96%,color-mix(in srgb,var(--g-hot) 22%,transparent),transparent 70%)}
[data-glass="strong"] body::before{filter:saturate(1.3)}
[data-glass] :is(.g-panel,.g-kpi,.g-plan,.g-feature,.g-stat,.g-steps li,.g-quote,.g-row-plan,.g-side,.g-top,.g-nav,.g-tabbar,.g-sticky,.g-lesson,.g-opp,.g-mini-plan,.g-switch,.g-iconbtn,.g-mode,.g-cta-band,.g-countdown div,.g-btn--ghost,.g-top__search,.g-swatch-card,.g-seg){
  background:var(--g-glass);-webkit-backdrop-filter:blur(var(--g-blur)) saturate(1.4);backdrop-filter:blur(var(--g-blur)) saturate(1.4);border-color:var(--g-glass-line);box-shadow:var(--g-glass-hi)}
[data-glass] :is(.g-plan:not(.g-plan--quiet),.g-cta-band){box-shadow:var(--g-glow),var(--g-glass-hi)}
[data-glass] .g-plan:not(.g-plan--quiet){background:linear-gradient(180deg,var(--g-tint),transparent 45%),var(--g-glass)}
[data-glass] .g-plan.is-live{animation:none}
[data-glass] .g-hero::before{display:none}
[data-glass] .g-faq details{background:var(--g-glass);-webkit-backdrop-filter:blur(var(--g-blur));backdrop-filter:blur(var(--g-blur));padding-inline:.9rem;border-radius:.9rem;border:1px solid var(--g-glass-line);margin-top:.6rem}
[data-glass] .g-faq{border-top:0}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){[data-glass]{--g-glass:var(--g-card)}}

/* ---------- 14. admin appearance page (examples/admin-theme.html) ---------- */
.g-swatches{display:grid;gap:.6rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,8.5rem),1fr))}
.g-swatch-card{position:relative;display:grid;gap:.5rem;padding:.55rem .55rem .7rem;border-radius:1rem;border:1px solid var(--g-line);background:var(--g-raise);cursor:pointer;min-height:2.75rem}
.g-swatch-card input{position:absolute;opacity:0;pointer-events:none}
.g-swatch{display:block;height:3.2rem;border-radius:.7rem;box-shadow:inset 0 0 0 1px rgb(255 255 255 / .12)}
.g-swatch-card b{font-size:.9rem;padding-inline:.15rem;display:flex;align-items:center;justify-content:space-between;gap:.4rem}
.g-swatch-card:has(input:checked){border-color:var(--g-accent-text);box-shadow:0 0 0 2px var(--g-accent-text)}
.g-swatch-card:has(input:checked) b::after{content:"✓";color:var(--g-accent-text);font-weight:800}
.g-swatch-card:has(input:focus-visible){outline:3px solid var(--g-accent-text);outline-offset:3px}
.g-swatch--custom{background:conic-gradient(from 200deg,#ff5f6d,#ffc371,#47e5bc,#4facfe,#a18cd1,#ff5f6d)}
.g-seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:.3rem;border-radius:.95rem;border:1px solid var(--g-line);background:var(--g-raise);gap:.25rem}
.g-seg label{position:relative;display:grid;place-items:center;gap:.15rem;min-height:2.9rem;padding:.4rem .5rem;border-radius:.7rem;cursor:pointer;color:var(--g-soft);font-weight:600;font-size:.92rem;text-align:center}
.g-seg input{position:absolute;opacity:0;pointer-events:none}
.g-seg label:has(input:checked){background:var(--g-grad);color:var(--g-on)}
.g-seg label:has(input:focus-visible){outline:3px solid var(--g-accent-text);outline-offset:2px}
.g-field{display:grid;gap:.4rem}
.g-field>span{font-weight:600;font-size:.92rem}
.g-color{display:flex;align-items:center;gap:.6rem;min-height:2.9rem;padding:.35rem .6rem .35rem .35rem;border-radius:.8rem;border:1px solid var(--g-line);background:var(--g-raise)}
.g-color input[type=color]{width:2.3rem;height:2.3rem;border:0;padding:0;border-radius:.55rem;background:none;cursor:pointer;flex:none}
.g-color input[type=color]::-webkit-color-swatch-wrapper{padding:0}.g-color input[type=color]::-webkit-color-swatch{border:0;border-radius:.55rem}
.g-color code{background:none;padding:0;font-size:.9rem;color:var(--g-soft)}
.g-form-row{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr))}
.g-check-line{display:flex;align-items:center;gap:.5rem;font-size:.88rem;color:var(--g-soft);margin:0}
.g-check-line b{color:var(--g-text)}
.g-ok{color:#2f9e5e}.g-bad{color:#e5484d}
[data-mode="light"] .g-ok{color:#17703f}[data-mode="light"] .g-bad{color:#c22a2f}
.g-actions-bar{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:flex-end}
.g-code{margin:0;padding:1rem;border-radius:.9rem;background:var(--g-raise);border:1px solid var(--g-line);overflow-x:auto;font:500 .82rem/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--g-soft);white-space:pre-wrap;word-break:break-word}
.g-toast{position:fixed;left:50%;bottom:6.5rem;transform:translate(-50%,1rem);opacity:0;pointer-events:none;z-index:70;padding:.8rem 1.1rem;border-radius:.9rem;background:var(--g-text);color:var(--g-bg);font-weight:600;font-size:.92rem;transition:opacity .2s,transform .2s;max-width:calc(100vw - 2rem);text-align:center}
.g-toast.is-on{opacity:1;transform:translate(-50%,0)}
@media (min-width:1024px){.g-toast{bottom:2rem}}
.g-preview{display:grid;gap:1rem}
.g-admin-grid{display:grid;gap:clamp(1rem,2.5vw,1.5rem)}
@media (min-width:1180px){.g-admin-grid{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:start}.g-admin-grid>.g-preview{position:sticky;top:5rem}}
.g-preview .g-plan{padding-top:2.4rem}
.g-preview .g-price__amt{font-size:clamp(3rem,10vw,4.2rem)}
.g-fieldset{border:0;margin:0;padding:0;min-width:0}
fieldset.g-seg{padding:.3rem}
.g-small{font-size:.88rem;margin:0 0 .75rem}
.g-contrast{margin-top:1rem;--g-gap:.35rem}
.g-bar{display:block}
/* the logo follows the theme colours */
.g-brand__mark stop:first-child{stop-color:var(--g-from)}.g-brand__mark stop:last-child{stop-color:var(--g-to)}
.g-brand__mark path[stroke]{stroke:var(--g-accent-text)}

/* ---------- 15. gradient containers: <html data-fill="soft|vivid">  or one container: .g-fill / .g-fill--vivid / .g-fill--bold ----------
   Containers get a gradient made from the theme colours. Text stays readable: tints stay under 30% (dark) / 22% (white) and
   .g-fill--bold switches the text inside to --g-on (the colour that passes on the gradient). */
:root{--g-fill-a:16%;--g-fill-b:10%;--g-fill-angle:135deg}
[data-fill="vivid"],.g-fill--vivid{--g-fill-a:30%;--g-fill-b:20%}
[data-mode="light"]{--g-fill-a:12%;--g-fill-b:8%}
[data-mode="light"][data-fill="vivid"],[data-mode="light"] .g-fill--vivid{--g-fill-a:22%;--g-fill-b:15%}
@media (prefers-color-scheme:light){[data-mode="auto"]{--g-fill-a:12%;--g-fill-b:8%}[data-mode="auto"][data-fill="vivid"]{--g-fill-a:22%;--g-fill-b:15%}}
[data-fill] :is(.g-panel,.g-kpi,.g-feature,.g-stat,.g-steps li,.g-quote,.g-row-plan,.g-lesson,.g-opp,.g-mini-plan,.g-plan--quiet,.g-swatch-card,.g-countdown div,.g-cta-band),
.g-fill,.g-fill--vivid{background:linear-gradient(var(--g-fill-angle),color-mix(in srgb,var(--g-from) var(--g-fill-a),var(--g-card)),color-mix(in srgb,var(--g-to) var(--g-fill-b),var(--g-card)));border-color:color-mix(in srgb,var(--g-hot) 28%,var(--g-line))}
/* each card in a row leans a different way, so a grid of cards looks alive, not striped */
[data-fill] :is(.g-kpis,.g-features,.g-stats,.g-quotes,.g-steps,.g-opps,.g-lessons,.g-plans)>:nth-child(4n+2){--g-fill-angle:225deg}
[data-fill] :is(.g-kpis,.g-features,.g-stats,.g-quotes,.g-steps,.g-opps,.g-lessons,.g-plans)>:nth-child(4n+3){--g-fill-angle:315deg}
[data-fill] :is(.g-kpis,.g-features,.g-stats,.g-quotes,.g-steps,.g-opps,.g-lessons,.g-plans)>:nth-child(4n+4){--g-fill-angle:45deg}
/* inner tiles sit on the gradient: give them a light veil instead of the flat card colour */
[data-fill] :is(.g-kpi__icon,.g-check,.g-pill:not(.g-pill--hot):not(.g-pill--ok):not(.g-pill--wait),.g-countdown div){background:color-mix(in srgb,var(--g-card) 70%,transparent)}
[data-fill] .g-lessons .g-lesson,[data-fill] .g-opps .g-opp{background:color-mix(in srgb,var(--g-card) 55%,transparent)}
/* the glowing offer card keeps its own look; glass + fill = tinted glass */
[data-fill][data-glass] :is(.g-panel,.g-kpi,.g-feature,.g-stat,.g-steps li,.g-quote,.g-row-plan,.g-mini-plan,.g-plan--quiet,.g-cta-band){
  background:linear-gradient(var(--g-fill-angle),color-mix(in srgb,var(--g-from) var(--g-fill-a),transparent),color-mix(in srgb,var(--g-to) var(--g-fill-b),transparent)),var(--g-glass)}
/* full-colour container for one highlight (a promo, a summary): text switches to the on-gradient colour */
.g-fill--bold{background:var(--g-grad-safe)!important;border-color:transparent!important;color:var(--g-on);
  --g-text:var(--g-on);--g-soft:var(--g-on);--g-muted:var(--g-on);--g-accent-text:var(--g-on);--g-accent-strong:var(--g-on);--g-line:color-mix(in srgb,var(--g-on) 40%,transparent);--g-raise:transparent;--g-card:transparent}
.g-fill--bold .g-pill{background:transparent;border-color:color-mix(in srgb,var(--g-on) 55%,transparent);color:var(--g-on)}
.g-fill--bold .g-grad-text{background:none;-webkit-text-fill-color:var(--g-on);color:var(--g-on)}
.g-fill--bold .g-btn--ghost{border-color:color-mix(in srgb,var(--g-on) 45%,transparent);color:var(--g-on)}
.g-fill--bold .g-btn--glow{background:transparent;color:var(--g-on);border:1px solid color-mix(in srgb,var(--g-on) 60%,transparent);box-shadow:none}

/* accent text inside tinted containers uses the stronger accent so it keeps 4.5:1 on the gradient */
[data-fill] :is(.g-panel,.g-kpi,.g-feature,.g-stat,.g-steps li,.g-quote,.g-row-plan,.g-lesson,.g-opp,.g-mini-plan,.g-plan--quiet,.g-swatch-card,.g-cta-band),.g-fill,.g-fill--vivid{--g-accent-text:var(--g-accent-strong)}
[data-fill] .g-pill--ok{background:color-mix(in srgb,var(--g-card) 75%,transparent)}

/* promo strip (full-colour box) */
.g-promo{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.25rem}
.g-promo__icon{flex:none;width:3rem;height:3rem;border-radius:.9rem;display:grid;place-items:center;border:1px solid color-mix(in srgb,var(--g-on) 45%,transparent)}
.g-promo__icon svg{width:1.4rem;height:1.4rem}
.g-promo__txt{flex:1 1 14rem;min-width:0}
.g-promo__txt p{margin:.2rem 0 0;font-size:.92rem}
.g-promo .g-btn{flex:0 1 auto}
```
<!-- CSS:END -->

## Appendix B · glow/glow.js
<!-- JS:BEGIN -->
```js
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
```
<!-- JS:END -->
