# Glow UI · v2.4

Glowing, responsive **landing pages, pricing pages and member dashboards** with **12 colour themes the admin can change**, **dark or white mode**, optional **glass** and **gradient containers**: serif headlines, an orange-to-pink glow card with a badge, big gradient prices, a monthly/yearly switch and a sticky phone button.
It's plain HTML with **one CSS file and one JS file**. There's no build step and no framework, and it is CSP-safe.

| Pricing page (phone) | Full site (phone) |
|---|---|
| ![](screenshots/pricing-phone.jpg) | ![](screenshots/landing-phone.jpg) |

| Admin: appearance (pick theme, mode, glass) | Glass: 4 themes on phones |
|---|---|
| ![](screenshots/admin-appearance.jpg) | ![](screenshots/glass-themes.jpg) |

![Gradient containers: Sunset dark and Ocean white](screenshots/gradient-containers.jpg)

| Member dashboard (dark) | Member dashboard (white) |
|---|---|
| ![](screenshots/dashboard-dark.jpg) | ![](screenshots/dashboard-white.jpg) |

| White mode: pricing (phone) | White mode: full site (desktop) |
|---|---|
| ![](screenshots/white-pricing-phone.jpg) | ![](screenshots/white-landing-desktop.jpg) |

![Pricing page on desktop](screenshots/pricing-desktop.jpg)
![Landing page on desktop](screenshots/landing-desktop.jpg)

## Start
1. Copy the `glow/` folder next to your page.
2. Copy `examples/pricing.html` (one offer on one screen), `examples/landing.html` (full website) or `examples/dashboard.html` (member area). Change the `../glow/` paths to `glow/`.
3. Change the words and prices. To change colour, add `data-glow="ocean"` (or `lime`, `violet`, `gold`) to `<html>`, or set your own `--g-from` / `--g-to`.
   **Admin:** `examples/admin-theme.html` lets an admin pick one of 12 themes or their own two colours (made readable automatically), dark/white/auto and glass off/soft/strong, then save. Container colours: Plain, Soft gradient or Vivid gradient (`data-fill`), plus `.g-fill--bold` for one full-colour box. `page.html?theme=ocean&glass=soft&fill=vivid` previews any look.
   **White mode:** add `data-mode="light"` to `<html>` (or `auto` to follow the device). Every example has a sun/moon button that switches and remembers the choice, and `page.html?mode=white` opens a page in white.
4. Check it: `pip install playwright && python -m playwright install chromium`, then `python3 tools/check.py your-page.html`.

**With an AI tool** (Claude, Cursor, Copilot, Gemini, Codex…), use a brief like this:
```text
Use the Glow UI skill (SKILL.md + RULES.md). Build index.html: landing page for "Clipforge Academy", an AI video course.
Push the yearly plan: $55/yr instead of $108 paid monthly. Fallback: $9/mo. Colour: sunset.
Proof I can show: 24,000 members, 7-day money-back guarantee. No testimonials yet.
```
The tool reads `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` / `.cursor/rules/glow.mdc` / `.github/copilot-instructions.md`. All of them repeat the rules from `RULES.md`. It then runs `tools/check.py` and pastes the result.

## Files (31)
```
glow/glow.css, glow/glow.js, glow/fonts/ (3 woff2)    the design system
examples/pricing.html, landing.html, dashboard.html, admin-theme.html, index.html   copy-and-edit starting points (index.html = GitHub Pages home)
SKILL.md   recipes + the full CSS/JS in an appendix (works even without the repo)
RULES.md   G1–G12, the single source for the AI entry files
tools/check.py   checks dark + white mode at 360/390/412/768/1366 px + large text; --sync regenerates the AI files from RULES.md
AGENTS.md CLAUDE.md GEMINI.md .cursor/rules/glow.mdc .github/copilot-instructions.md   AI tool entry files (generated)
screenshots/   11 previews (dark, white, themes, glass, gradient containers, admin)
```

## Upload to GitHub
- **On the website:** create the repository, then choose **Add file → Upload files** and drag in the *contents* of this folder (31 files, well under the 100-file limit). On macOS, press `Cmd+Shift+.` in Finder to show the hidden `.github` and `.cursor` folders before dragging. The site works without them; they only help AI tools.
- **With git:** `git init && git add . && git commit -m "Glow UI v2" && git branch -M main && git remote add origin https://github.com/<you>/glow-landing-ui.git && git push -u origin main`
- **Free hosting:** Settings → Pages → Branch `main` / root. `index.html` links to both examples.

## Notes
- The brand "Clipforge Academy" and all numbers in the examples are made up. Replace them with your own real figures (rule G11).
- Fonts: DM Serif Display and Inter, both under the SIL Open Font License 1.1 and self-hosted from Fontsource.
