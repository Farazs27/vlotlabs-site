# Vlotlabs – studio site (vlotlabs.nl)

Static, bilingual (NL default, EN toggle via `?lang=en` or the NL/EN switch) site. Plain HTML/CSS/vanilla JS, no build step, self-hosted Inter font (latin subset), no cookies/trackers. Works on GitHub Pages with the `CNAME` (vlotlabs.nl).

## Files
- `index.html` – home: hero, tools strip, services, process, demo cases, pricing, trust, FAQ, contact (mailto form)
- `privacy.html` – AVG/GDPR privacy statement (NL+EN)
- `voorwaarden.html` – algemene voorwaarden summary (NL+EN)
- `404.html` – uses absolute `/assets/…` paths (custom-domain root)
- `robots.txt`, `sitemap.xml`, `CNAME`, `.nojekyll`
- `assets/` – style.css, main.js, inter.woff2, favicon.svg, favicon-32.png, apple-touch-icon.png, og.png (1200×630)

## Fill in later (search for HTML comments)
- KvK / BTW numbers: footer of every page + voorwaarden.html + privacy.html (`<!-- KvK ... -->`)
- Real testimonials (only with written permission): `<!-- TESTIMONIALS -->` in index.html (#waarom)
- Replace demo cases with real client cases once allowed
- Contact email is j9rh1kqp@mail.grokbot.com; swap for an @vlotlabs.nl address once mail is set up

## Rebuild assets / screenshots
Sources in ../site-src (og.html, icon*.html, shoot.js). `node ../site-src/shoot.js all` regenerates og.png/icons and screenshots into ../site-screens (needs puppeteer-core in ../.tools).
