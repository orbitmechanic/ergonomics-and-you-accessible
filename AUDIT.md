# Accessibility Audit & Remediation Record
**Site:** ergonomicsandyou.com (Squarespace) · **Target:** WCAG 2.2 AA
**Method:** static HTML + stylesheet analysis of home, services, about, contact, blog, accessibility-statement; theme tokens extracted from the site stylesheet and contrast computed programmatically. Interactive behaviors (focus order in a live browser, hover states, iframe behavior) were not directly exercised and are listed under "residual risk."

## Baseline issues found on the live site

| # | Location | Issue | WCAG 2.2 | Severity |
|---|---|---|---|---|
| 1 | /contact | Zero `<h1>` on the page | 1.3.1 Info & Relationships; 2.4.6 Headings and Labels | Serious |
| 2 | /blog | Every post title in the listing is an `<h1>` (10 H1s on one page) | 1.3.1 | Serious |
| 3 | home, services, about | Skipped heading levels (h2→h4); service prices marked up as `<h4>` headings | 1.3.1 | Minor |
| 4 | home, services | Filename as alt text ("ergonomics assessments in florida.jpg", "unsplash-image-BlIhVfXbi9s.jpg") | 1.1.1 Non-text Content | Minor |
| 5 | home, services | Newsletter-subscribe image announced twice (mobile/desktop duplicates, verbose object-description alts) | 1.1.1 | Minor |
| 6 | home | `<title>` is only "Ergonomics and You" | 2.4.2 Page Titled | Minor |
| 7 | global theme | "white" token is actually cream; cream-on-white text renders at 1.00:1 (latent trap) | 1.4.3 Contrast (Minimum) | Minor |
| 8 | all lead-magnet PDFs | Likely untagged/no reading order (Text Neck flyer is mostly artwork, ~1.5k extractable chars) | 1.3.1 (PDF) | Minor |
| 9 | /contact form | Phone and free-text message both required (conversion friction; error-handling surface) | 3.3.1–3.3.3 | Verify (platform-rendered) |
| 10 | /contact form | SMS consent enabled with no disclosed terms / privacy URL (TCPA exposure, not WCAG) | — | Verify (legal) |

## What the live site already does right

Kept as-is in the rebuild: skip link, `<main>`/`<nav>` landmarks, `lang` attribute, aria-labelled social icons, descriptive alt text on people/workspace photos, specific link text (zero "click here"), Calendly as primary CTA, dark-red/navy/cream brand palette.

## Remediations applied in this rebuild

| # | Fix | Where |
|---|---|---|
| 1 | Descriptive `<h1>` on every page; exactly one per page | all pages |
| 2 | Post titles demoted to h2 in listing and given a real h1 on post pages | blog |
| 3 | Heading levels strictly sequential; prices are `<p class="price">` | services, home |
| 4 | Every `<img>` has descriptive alt or empty alt for decoration | all pages |
| 5 | No duplicate image instances; mobile/desktop variants collapsed | all pages |
| 6 | Unique, descriptive `<title>` per page | all pages |
| 7 | Fixed token set (`--navy/--blue/--light/--red/--cream`); every used text/bg pair verified ≥ 4.5:1 (large text/UI ≥ 3:1) | css/style.css |
| 8 | PDFs ship as-is; tagging flagged as an open item for the site owner | pdf/ |
| 9 | Form: only name+email required; visible labels; inline errors tied via `aria-describedby`; first invalid field receives focus on submit; honeypot replaces captcha | contact |
| 10 | SMS consent removed from the demo form | contact |
| + | Explicit `:focus-visible` outlines (3px, brand red) site-wide | css/style.css |
| + | `prefers-reduced-motion` honored | css/style.css |
| + | Google Fonts loaded with `display=swap`; system-font fallback stack | all pages |

## Computed contrast table (theme tokens, WCAG formula)

| Foreground | Background | Ratio | Needed |
|---|---|---|---|
| Navy #1B2541 | White | 15.13:1 | 4.5 |
| Navy | Light #DCE2EE | 11.64:1 | 4.5 |
| Blue #344C80 | White | 8.43:1 | 4.5 |
| Red #660000 | White | 13.42:1 | 4.5 |
| Cream #F6F6D0 | Red #660000 | 12.15:1 | 4.5 |
| Cream | Navy | 13.70:1 | 4.5 |
| Green status #0F5C2E | #E2F3E8 | 7.03:1 | 4.5 |
| Error #8A0013 | White | 10.05:1 | 4.5 |

## Residual risk / manual verification still recommended

- Full keyboard pass in a real browser (Tab order, visible focus, no traps) — no JS-dependent functionality except form validation.
- Screen-reader pass (NVDA/VoiceOver): form error announcements, landmark navigation.
- 400% zoom / 320px viewport reflow check.
- PDF tagging remediation (open item; needs the source documents).
- The original Squarespace site's own contact form (which this demo replaces) still needs fixes #9/#10 applied by the site owner in the Squarespace editor.

## Reproduce the audit

```sh
# serve the rebuild
python3 -m http.server 8901

# automated check (example)
npx axe-cli http://localhost:8901/

# contrast: the table above is reproducible from the tokens in css/style.css
```
