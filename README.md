<div align="center">

# Aether Timi

### An Independent Digital Design & Development Studio

**Digital experiences, thoughtfully designed.**

[Visit the live website](https://aether-timi-portfolio.vercel.app) · [GitHub](https://github.com/aethertimi-ctrl) · [X (@AetherTimi)](https://x.com/AetherTimi) · [TikTok](https://www.tiktok.com/@aethertimi) · [Email](mailto:aethertimi@gmail.com)

</div>

---

## About the Studio

**Aether Timi** is an independent digital design and development studio based in Nigeria and serving clients worldwide, led by **Timi (Founder & AI Creative Developer)**.

All studio pricing is standardised in **USD** with a **7-day standard delivery** timeline and a **60% upfront deposit / 40% upon completion before final handover** payment structure:

- **Essential** — `$150 USD` (landing pages, personal websites, celebration sites, straightforward business websites)
- **Professional** — `$250 USD` (multi-page business websites, WhatsApp stores, advanced interactions & integrations)
- **Signature** — `$400+ USD` (bespoke digital experiences, shortlet platforms, custom interactive functionality)
- **Optional Monthly Care** — `$25 / month USD`

## Five-Page Architecture

- `/` (`index.html`) — **Home:** Editorial hero, studio overview, 4 service categories, selected work, 5-step process, design discipline comparison, authentic testimonials, and CTA.
- `/services` (`services.html`) — **Services & Pricing:** Restructured 4 categories, transparent USD packages, interactive USD Scope Estimator, and 5 essential buyer FAQs.
- `/work` (`work.html`) — **Work & Case Studies:** Filterable case studies (*Business & Commerce*, *Events & Celebrations*, *Experimental Experiences*) with desktop/mobile framing and interactive live preview modal.
- `/about` (`about.html`) — **About & Founder:** Studio introduction, Meet the Founder (*Founder & AI Creative Developer*), Creative Philosophy, and How We Work.
- `/contact` (`contact.html`) — **Contact & Onboarding:** Upgraded 5-step conditional project questionnaire (auto-advance, progress indicator, dynamic brief summary) with WhatsApp and Formspree email integration.

Three curated visual style editions (`Studio Main`, `Bento`, `Swiss`) are powered as live CSS theme skins (`assets/editions.css`) across the entire five-page studio—eliminating content drift while keeping `/bento` and `/swiss` entrypoints active.

## Project Structure

```text
.
├── index.html          # Home
├── services.html       # Services, USD Packages, Scope Estimator & FAQs
├── work.html           # Portfolio & Structured Case Studies
├── about.html          # Combined Studio & Founder page
├── contact.html        # Conditional Project Questionnaire & Direct Contact
├── privacy.html        # Privacy Notice
├── 404.html            # Custom 404 page
├── assets/
│   ├── styles.css      # Shared Architectural Editorial Craft design system
│   ├── editions.css    # Curated live CSS style skins (Bento & Swiss) across all 5 pages
│   ├── data.js         # Lean runtime studio config (projects & editions)
│   ├── site.js         # Shared interactive engine (theme, editions, modals, quiz, forms)
│   ├── demos/          # Project preview imagery
│   └── ...             # Custom A+T monogram SVGs, favicons, founder portrait
├── bento.html          # Lightweight Bento skin activator (/bento)
├── swiss.html          # Lightweight Swiss skin activator (/swiss)
├── og-image.png        # Canva-designed Open Graph social banner (1200×630)
├── robots.txt
├── sitemap.xml
└── vercel.json
```

## Run Locally

```bash
python -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000).

## Deployment

Deployed as a zero-build static website on Vercel (`cleanUrls: true`, `trailingSlash: false`):
**https://aether-timi-portfolio.vercel.app**
