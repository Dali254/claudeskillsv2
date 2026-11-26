# Glow UI rules (single source)

Rules marked *(check: …)* are tested by `python3 tools/check.py` on every page; the others are checked in review.
AI tools: read this file fully before writing code. Restate the 5 rules most relevant to the task. If a rule conflicts with the request, ask before breaking it.

- **G1** MUST link `glow/glow.css` and `glow/glow.js` (in `<head>`, without `defer`, so a saved white/dark mode applies before the page paints) and use `g-` classes. MUST NOT add a CSS framework, a build step, or a second design system.
- **G2** MUST NOT scroll sideways at 360, 390, 412, 768 or 1366 px, or with large text (html 20px). Text wraps; only short groups (a price, "for $55") may use `g-nowrap`. *(check: sideways scroll, text past the edge)*
- **G3** MUST NOT clip or overlap text: no fixed heights on text boxes, and no `overflow:hidden` without an ellipsis. *(check: clipped text, overlap)*
- **G4** In dark **and** white mode, text MUST pass 4.5:1 contrast (3:1 for text ≥ 24px or bold ≥ 18.7px). Gradient-filled text is only for large numbers and headline words. Small text on black uses `--g-soft`/`--g-muted`, never darker. *(check: contrast)*
- **G5** Buttons, links in nav, menu and form controls MUST be at least 44px tall. *(check: tap targets)*
- **G6** MUST NOT use inline `style=""`, inline `<script>` or `on…=` handlers. Pages ship with a CSP meta tag (`style-src 'self'; script-src 'self'`). *(check: static + console)*
- **G7** Each page MUST have `<html lang>`, the viewport meta, a meta description, exactly one `<h1>`, headings in order, `alt` on every `<img>`, and a skip link when there is a nav. *(check: static + headings)*
- **G8** Prices MUST use the serif display font with tabular numbers. The `$` is a smaller superscript, the period (`/yr`, `/mo`) is in the sans font, and an old price is `<s>` with the red strike. MUST NOT use monospace for numbers.
- **G9** Behaviour MUST work: the billing switch changes every price, and the phone menu opens and sets `aria-expanded`. The white/dark switch (`[data-g-mode-toggle]`) flips the mode and remembers it. Motion respects `prefers-reduced-motion`. *(check: behaviour)*
- **G10** One glowing card per screen. It holds the offer you want people to pick, and other plans use `g-plan--quiet` or `g-row-plan`. Exactly one gradient (`g-btn--glow`) button per card.
- **G11** MUST NOT invent proof. Numbers ("24,000+ creators"), testimonials, logos and guarantees come from the user. Until they do, write them as clearly marked placeholders. MUST NOT copy another company's name, logo or exact copy.
- **G12** Finish by running `python3 tools/check.py` (add your page paths) and paste its last line. MUST NOT say "done" while it reports problems.
- **G13** Colours MUST come from the theme variables (`--g-from`, `--g-to`, `--g-accent-text`, `--g-text`, `--g-soft`, `--g-card`, `--g-line`…). Pick one of the 12 themes with `data-glow`, or let the admin choose with `examples/admin-theme.html`, where custom colours are deepened automatically until text passes G4. Glass uses `data-glass="soft|strong"`, and gradient containers use `data-fill="soft|vivid"` or `.g-fill` / `.g-fill--vivid` / `.g-fill--bold`, only. MUST NOT hard-code colours or make cards more transparent than the built-in glass. *(check: themes + glass samples)*
