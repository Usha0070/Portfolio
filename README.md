# Md. Usha Khan — Portfolio

**Full-Stack Developer · Chemistry Instructor · BUET CSE**

🌐 **Live:** https://mdushakhan.vercel.app
📧 mdushakhan007@gmail.com
🐙 **GitHub:** https://github.com/Usha0070/Portfolio

---

## Local Development

1. Open the `portfolio/` folder in **VS Code**
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**

---

## Update & Deploy

Every push to `main` auto-deploys on Vercel in ~20 seconds:

```powershell
git add .
git commit -m "describe your change"
git push
```

**After editing any CSS or JS file**, bump the `?v=` number on its `<link>`/`<script>` tag at the
bottom/top of `index.html` (e.g. `?v=2026.10.20-2` → `?v=2026.11.02`) so returning visitors don't get a cached old copy.

**Replacing the CV or an image?** Everything in `assets/` is cached by browsers for a year (`vercel.json`),
so save the new file under a **new name** (e.g. `Usha_Khan_CV_2026-11.pdf`) and update the links in `index.html`.

**Vercel dashboard:** https://vercel.com/dashboard

---

## Design

One single UI (the old Instructor/Developer toggle was removed).

| | |
|---|---|
| **Palette** | "Flame Test" — split-complementary colours from real flame-test emissions: Cu²⁺ blue-green `#14C8B4`, Sr²⁺ crimson `#FF4D6D`, Na⁺ amber `#FFB627` (+ K⁺ lilac, Ba²⁺ green, Cs⁺ blue and Ca²⁺ orange `#FF8A3D` for skill groups) on deep ink `#0B0F14`. Defined in OKLCH in `css/theme.css`; gradients interpolate in OKLCH. All text passes WCAG AA. |
| **Fonts** | Bricolage Grotesque (display), Inter (body), JetBrains Mono (labels) |
| **Motion** | GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 smooth scroll, loaded from CDN (version-pinned) |
| **Hero** | 3D caffeine molecule (C₈H₁₀N₄O₂) as a particle cloud — drag to spin, tap for a shockwave — that morphs into `</>` on scroll (`js/scenes.js`) |
| **Themes** | Dark (default) and light, toggled from the top bar and remembered. Light colours are the same flame hues darkened to pass WCAG AA. Every surface colour is a token at the top of `css/theme.css`. |
| **Language** | English ⇄ বাংলা toggle in the top bar, remembered. English lives in the HTML; elements with `data-t="key"` swap to the Bangla in `js/i18n.js`. **When you change English text, update its Bangla line in `js/i18n.js` too.** |
| **GitHub (live)** | Stats, contribution heatmap, language mix and recent repos, fetched in the visitor's browser from the GitHub API on every visit (`js/github.js`) — no token, cached 15 min. |
| **Analytics** | Vercel Web Analytics (cookie-free) — switch it on once in Vercel → project → **Analytics** → Enable. The script tag is already in `index.html`. |
| **Background** | Whole-page canvas: drifting molecules (react to the cursor, parallax with scroll) over slow flame-aurora waves (`js/scenes.js`) |
| **Sound** | Generative ambient music + soft click/scroll/open sounds, made live with Web Audio — no audio files (`js/sound.js`). On by default: browsers only allow audio after a user gesture, so it starts with the visitor's first click, tap or key press (a toast says how to mute). The nav sound button mutes it and the choice is remembered. |
| **Project previews** | Every project card shows a small animated mock-up built in HTML/CSS/SVG (no screenshots): Allin1Exam mock test, Allin1Book library shelf, Question Portal review queue with an approve stamp, Chemputer sodium atom, Air Defense radar, CampusX feed post, PromptCraft prompt and spinning wireframe model, IPL client/server network, Sudoku King mid-game grid. Styles are under "PROJECT PREVIEWS" in `css/sections.css`. |
| **Focus view** | Any About / Experience / Project / Education / Story card opens full-screen (✕, Esc or click outside to close). Extra detail for that view lives in each card's hidden `.more` block in `index.html`. |
| **Signature sections** | Preloader with the "Uk" element tile · scroll-drawn experience timeline with highlight filters · pinned horizontal project showcase with featured Allin1Exam (swipe on mobile) · Periodic Table of Skills · admission results · scroll-lit story quote |
| **Accessibility** | Everything is readable without JS; `prefers-reduced-motion` gets a calm, static version |

---

## Contact Form (Formspree) ✅ Live

- Endpoint: `https://formspree.io/f/mdawaean` → messages land in `mdushakhan007@gmail.com`
- Free tier = 50 messages/month
- To change it: in `index.html`, find `action="https://formspree.io/f/mdawaean"` and replace the ID.

---

## Google Search

Address: **https://mdushakhan.vercel.app** (old `portfolio-psi-eight-…vercel.app` redirects here).

In the code (done): canonical URL, Open Graph, sitemap and `robots.txt` point to the new address;
Schema.org `Person` data lists every name form (Md. Usha Khan, Usha Khan, Usha, মো. ইউশা খান, ইউশা খান…)
and the social profiles; the Bangla name is also visible in the footer; social links carry `rel="me"`.

Search Console (do once, in your Google account):
1. Vercel → Domains → set the old address's redirect to **308 Permanent**.
2. Search Console → **Add property** → URL prefix → `https://mdushakhan.vercel.app/` → verify with the HTML file
   (`google710df23056d5f7f3.html` is already deployed; if Google issues a different file, add it to the project root).
3. **Sitemaps** → submit `sitemap.xml`. **URL Inspection** → the home page → **Request indexing**.
4. In the *old* property → Settings → **Change of address** → pick the new property.
5. Put `https://mdushakhan.vercel.app` in the Website field of LinkedIn, GitHub, Facebook, YouTube, Instagram and X.

---

## File Structure

```
portfolio/
├── index.html                      ← Whole site (single page) + SEO
├── robots.txt / sitemap.xml        ← Search engine crawling
├── vercel.json / netlify.toml      ← Deployment headers
├── google710df23056d5f7f3.html     ← Search Console verification
├── css/
│   ├── theme.css                   ← Palette tokens, base, nav, menu, cursor, preloader, overlays
│   └── sections.css                ← Hero, marquee, bento, timeline, projects, periodic table, gallery…
├── js/
│   ├── main.js                     ← Smooth scroll, scroll animations, cursor, filters, focus view, modals, form
│   ├── scenes.js                   ← 3D caffeine hero (spin, morph to </>) + page background (molecules + aurora)
│   ├── i18n.js                     ← English ⇄ বাংলা dictionary and switcher
│   ├── github.js                   ← Live GitHub stats, heatmap, languages, repos
│   └── sound.js                    ← Generative ambient music + UI sound effects
└── assets/
    ├── Usha_Khan_CV_2026-11-30.pdf ← The CV downloaded from the site (source: cv/Usha_Khan_CV.html)
    ├── favicon-uk.ico / icon-32/48/180/192/512.png  ← "Uk" element-tile icons
    └── images/                     ← Photos used in About, Gallery and Education
```
