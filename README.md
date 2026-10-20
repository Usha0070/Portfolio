# Md. Usha Khan — Portfolio

**Full-Stack Developer · Chemistry Instructor · BUET CSE**

🌐 **Live:** https://portfolio-psi-eight-9g1elpxvis.vercel.app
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
bottom/top of `index.html` (e.g. `?v=2026.10.20` → `?v=2026.11.02`) so returning visitors don't get a cached old copy.

**Vercel dashboard:** https://vercel.com/dashboard

---

## Design

One single UI (the old Instructor/Developer toggle was removed).

| | |
|---|---|
| **Palette** | "Flame Test" — split-complementary colours from real flame-test emissions: Cu²⁺ blue-green `#14C8B4`, Sr²⁺ crimson `#FF4D6D`, Na⁺ amber `#FFB627` (+ K⁺ lilac, Ba²⁺ green for skill groups) on deep ink `#0B0F14`. Defined in OKLCH in `css/theme.css`; gradients interpolate in OKLCH. All text passes WCAG AA. |
| **Fonts** | Bricolage Grotesque (display), Inter (body), JetBrains Mono (labels) |
| **Motion** | GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 smooth scroll, loaded from CDN (version-pinned) |
| **Hero** | Canvas particle molecule that repels from the cursor and morphs into `</>` on scroll (`js/scenes.js`) |
| **Signature sections** | Preloader with the "Uk" element tile · scroll-drawn experience timeline with filters · pinned horizontal project showcase (swipe on mobile) · Periodic Table of Skills · scroll-lit story quote |
| **Accessibility** | Everything is readable without JS; `prefers-reduced-motion` gets a calm, static version |

---

## Contact Form (Formspree) ✅ Live

- Endpoint: `https://formspree.io/f/mdawaean` → messages land in `mdushakhan007@gmail.com`
- Free tier = 50 messages/month
- To change it: in `index.html`, find `action="https://formspree.io/f/mdawaean"` and replace the ID.

---

## Google Search Indexing ✅ Submitted

- ✅ Google Search Console verified (`google710df23056d5f7f3.html`)
- ✅ Sitemap submitted (`sitemap.xml`)
- ✅ Schema.org structured data, meta keywords and Open Graph tags in `index.html`

**Still to do — add the site URL to your profiles (backlinks speed up ranking):**
LinkedIn (Contact info → Website) · GitHub (profile Website field) · Instagram bio ·
YouTube Chemputer Studio (Customise Channel → Links) · Facebook Teaching Page (About → Website) · X profile.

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
│   ├── main.js                     ← Smooth scroll, scroll animations, cursor, filters, modals, form
│   └── scenes.js                   ← Hero particle molecule → code morph
└── assets/
    ├── Usha_Khan_CV.pdf            ← The CV downloaded from the site
    ├── favicon.ico / favicon-32.png / favicon-180.png
    └── images/                     ← Photos used in About, Gallery and Education
```
