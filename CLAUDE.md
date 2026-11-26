# Robin's personal website

Personal portfolio hosted on GitHub Pages at `https://<username>.github.io`.
Goal: get a recruiter or hiring manager to think "I want to interview this person" within 30 seconds.

## Audience and positioning
- Readers: recruiters and engineers at Swiss banks/corporates (graduate programs), big tech, ML/medtech companies and startups. Write for all of them: credible and polished, but technically specific.
- Positioning (one line, used in the hero): ETH Zurich computer scientist who builds machine learning that works in the real world, from medical imaging research to production-grade cloud systems.
- Tone: confident, concrete, short sentences. Show results and numbers, not adjectives. No buzzwords ("passionate", "leverage", "cutting-edge").

## Tech stack (keep it simple)
- Plain HTML + CSS + vanilla JS. No framework, no build step, no npm. Must work by opening `index.html` directly.
- All visible text lives in `content/en.js` (later `content/de.js`). Layout code never hard-codes copy.
- Colors only through CSS custom properties in `css/tokens.css`. Light and dark themes: follow `prefers-color-scheme`, plus a toggle that remembers the choice (localStorage, wrapped in try/catch).
- Language toggle EN/DE in the header (DE content comes later; hide the toggle until `de.js` exists).
- Mobile-first and responsive. Accessible: semantic HTML, alt text, visible focus states, contrast AA, `prefers-reduced-motion` respected.
- Subtle motion only (fade/slide on scroll). Page weight under 2 MB total.

## Design
- Style: inspired by figma.com's design language. Reference screenshots are in `_source/inspiration/`; look at them before any layout work.
  - Very large, tight, bold sans-serif headlines; generous whitespace; short punchy section intros.
  - Big rounded cards (24–32px radius) and full-width colour-block sections that alternate light/dark.
  - Pill-shaped buttons; dark primary pill, accent pill for the main CTA.
  - Playful touches used sparingly: a cursor-with-name-tag pointing at my name in the hero, sticker-like tags, slight hover tilt on project cards.
  - Projects shown big and visual, like product showcases.
  - Take the design language only. No Figma logo, name, illustrations or their proprietary font.
- Typeface: `Open Sauce One` for headlines and body (same font as my Canva thesis deck; SIL OFL). Self-host woff2 in `assets/fonts/`, `font-display: swap`, never a Google Fonts link. Weights: 400 body, 600/700 headlines. Fallback stack: `"Open Sauce One", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif`. Canva Sans (also in the deck) is proprietary to Canva and must never be used or shipped.
- Colours: `css/tokens.css` is given and finished. Use only its semantic tokens (`--bg`, `--surface`, `--text`, `--cta-bg`, …) in `style.css`, never raw hex or palette names, so the accent can be swapped in one place.
  - Accent is cornflower `#7EA8FF` (palette: navy, cornflower, beige + supporting sand/harbor). Not pink.
  - Accent colour is for fills, underlines, icons and big headline words. Never as text on beige (cornflower on Linen is ~2:1); in light mode headline accent words use the `--mark-bg` block behind navy text.
  - Text on accent buttons is `--cta-text` (Midnight), not white.

## Page structure (one scrolling page)
1. Hero: photo, name, one-line positioning, 3 buttons (Download CV, LinkedIn, GitHub) + email.
2. Highlights strip: 3–4 quick facts (degree, focus areas, a standout result).
3. Experience: timeline, each entry 1–2 lines focused on impact.
4. About: why tech, max 80 words. TODO: hidden (commented out in index.html) until Robin writes it.
5. Featured projects (2–3): large card with image, one-line hook, 2–3 sentences (problem → what I did → result), tech tags, link if public.
6. More projects: compact grid, image optional.
7. Skills: grouped lists (ML, systems, languages, tools). No progress bars or percentages.
8. Contact footer.

## Files
- `_source/` holds my CV, project notes, photo and inspiration screenshots. It is gitignored: never copy private notes verbatim into the site, never commit this folder.
- Project images are hand-drawn isometric sketches (style spec: `_source/diagram-specs.md`), baked to static files — never load rough.js at runtime.
  - Featured projects: full portrait sketch, `assets/img/projects/<slug>.webp`, 1080x1920, under 300 KB.
  - Compact grid: 16:10 crop of the same drawing, `assets/img/projects/<slug>-wide.webp`, max 1600px wide, under 300 KB.
  - Missing images use `assets/img/placeholder.svg`.
- `assets/Robin_CV.pdf` is the public download (source: `_source/CV email-phone-free.pdf`, already stripped of phone and email).

## Links and site assets
- GitHub: `https://github.com/RobGibsoon`. LinkedIn: `https://linkedin.com/in/robin-gibson-281719226`.
- Site URL is `https://robgibsoon.github.io` — no custom domain, no `CNAME` file. Revisit later; until then don't hard-code an absolute domain anywhere except the Open Graph tags.
- Favicon: the initials `RG`, accent background, `assets/favicon.svg` (+ a 180px PNG for `apple-touch-icon`).
- Social share image (`og:image`, 1200x630, `assets/og.png`): name + the one-line positioning on a plain token-coloured background.
- TODO: both favicon and share image are placeholders for now — revisit the visual design of them later.

## Rules
- IMPORTANT: no real patient images or clinical data from Balgrist or the echocardiography datasets. Use diagrams, architecture figures or abstract visuals.
- No phone number or home address anywhere.
- DECIDED: no email address on the site at all. Contact is LinkedIn only. `content/en.js` keeps
  `email: { user: "", domain: "" }` and `js/main.js` then skips the button entirely. Don't add an
  address back without being asked. If it is ever added, this rule applies:
- Email is never written in plain text in the HTML or in `content/en.js`. Store it as two base64 parts (user, domain) and assemble the `mailto:` in JS on first click/focus. Link text stays readable ("Email me"); no image-of-text, no CSS reversal tricks, no `<noscript>` fallback that spells the address out.
- Don't invent facts, numbers or grades. If something is missing, leave a `TODO:` and tell me.
- After a visual change, tell me what to look at in the browser; don't spend tokens re-reading every file.
- Keep this file short. When compacting, keep the list of changed files and open TODOs.
