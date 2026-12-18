# Ergonomics and You — Accessible Rebuild

A WCAG 2.2 AA remediation of [ergonomicsandyou.com](https://www.ergonomicsandyou.com/)
(Kim Granata-Clark, Certified Applied Ergonomist, Tampa FL), rebuilt in plain
HTML, CSS, and vanilla JavaScript.

**All content, images, and PDFs © Kim Granata-Clark, Ergonomics and You.**
This repository is a non-commercial accessibility/portfolio demonstration.

## Why

The live Squarespace site ships solid fundamentals but fails a handful of
WCAG 2.2 AA checks: broken heading hierarchy, filename alt text, duplicated
image announcements, weak page titles, and required-contact-friction on the
conversion path. The full audit and the fix-by-fix mapping live in
[AUDIT.md](AUDIT.md).

## What changed

| # | Issue on live site | WCAG | Fix here |
|---|---|---|---|
| 1 | `/contact` has zero `<h1>` | 1.3.1, 2.4.6 | Descriptive h1 on every page |
| 2 | Blog listing marks all 10 post titles as `<h1>` | 1.3.1 | Page h1, post titles h2 |
| 3 | Skipped heading levels (h2→h4); prices marked as h4 headings | 1.3.1 | Sequential levels; prices are `<p class="price">` |
| 4 | `alt="ergonomics assessments in florida.jpg"`-style filename alts | 1.1.1 | Real descriptive alt text |
| 5 | Same image announced twice (mobile+desktop variants, verbose alts) | 1.1.1 | Single instance, concise alt |
| 6 | Homepage `<title>` is just "Ergonomics and You" | 2.4.2 | Unique, descriptive titles |
| 7 | Theme token traps (cream-on-white = 1.00:1) | 1.4.3 | Fixed token set, all pairs ≥ 4.5:1 |
| 8 | PDFs likely untagged | 1.3.1 | Text-extract verified; tagging noted as open item |
| 9 | Phone + message both required on contact form | 3.3.1–3.3.3 | Only name/email required, inline errors, focus management |
| 10 | SMS consent enabled with no disclosed terms (TCPA, not WCAG) | — | SMS consent removed from demo form |
| + | Focus visibility not guaranteed by platform | 2.4.7 | Explicit `:focus-visible` outlines |
| + | Captcha (cognitive test) on contact | — | Removed; honeypot spam trap instead |

## Stack

- Static HTML (16 pages: 5 core, blog index + 10 posts, accessibility statement)
- One CSS file, CSS custom properties, no framework
- One progressive-enhancement JS file (form validation; site works with JS off)
- Images and PDFs are hot-linked from the original site's CDN (nothing redistributed)

## Verify it yourself

```sh
python3 -m http.server 8901
# then check any page with your tooling of choice, e.g.:
npx axe-cli http://localhost:8901/
# or Lighthouse → Accessibility in Chrome DevTools
```

Keyboard: Tab should land on the skip link first, then header nav, then
content. No JS is required for reading, navigation, or the booking link.

## Deployment

GitHub Pages serves this repository at
https://orbitmechanic.github.io/ergonomics-and-you-accessible/

## License

Code: MIT. Content/images/PDFs: © Kim Granata-Clark, Ergonomics and You —
included here solely for the accessibility demonstration; do not redeploy
commercially.
