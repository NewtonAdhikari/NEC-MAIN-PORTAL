# NEC PREP — Central Landing Website

**Nepal Engineering Council Licence Examination Preparation Platform**

> Prepare with Knowledge. Practice with Confidence. Achieve with Excellence.

A premium, fully responsive, accessible single-page landing website that
introduces NEC PREP, explains the free/paid registration flow and directs
students to their departmental preparation portals (Civil Engineering and
Computer Science & Engineering).

Built with **HTML5 + CSS3 + Vanilla JavaScript only** — no frameworks, no
build step, no package installation.

---

## 1. Quick start

1. Download / copy the `nec-prep-landing/` folder.
2. Double-click `index.html` — the site runs immediately in any modern
   browser (Chrome, Edge, Firefox, Safari; desktop and mobile).
3. Optional (nicer URLs, correct MIME types): serve it with any static server,
   e.g. `python3 -m http.server 3000` inside the folder, then open
   `http://localhost:3000`.

No build process, no npm, no dependencies. The Google Fonts link
(Playfair Display + Inter) degrades gracefully to system serif/sans fonts
when offline.

---

## 2. Project structure

```
nec-prep-landing/
├── index.html              ← the entire landing page (semantic HTML5)
├── css/
│   ├── style.css           ← design system, layout, all section styling
│   ├── animations.css      ← keyframes, scroll-reveal system, reduced-motion
│   └── responsive.css      ← breakpoints down to 400px wide phones
├── js/
│   ├── main.js             ← page loader, back-to-top, toasts, form-link guard
│   ├── navigation.js       ← sticky header, mobile menu, smooth scroll, scroll-spy
│   ├── animations.js       ← IntersectionObserver reveals, counters, particles, workflow
│   └── faq.js              ← accessible FAQ accordion
├── assets/
│   ├── images/og-image.png ← 1200x630 Open Graph cover
│   ├── icons/favicon.svg   ← favicon (also used as inline logo base)
│   └── logo/logo.svg       ← full logo lockup (placeholder, replaceable)
└── README.md
```

---

## 3. Customization — the two registration links (IMPORTANT)

The free and paid registration buttons currently use **placeholder URLs**
that the administrator must replace with the real Google Form links:

| Placeholder                   | Where it appears in `index.html`                    |
| ----------------------------- | --------------------------------------------------- |
| `FREE_REGISTRATION_FORM_URL`  | Hero CTA, Free Access card button, footer link (3)  |
| `PAID_REGISTRATION_FORM_URL`  | Paid Access card button, footer link (2)            |

**How to activate:**

1. Open `index.html` in any editor.
2. Search for `FREE_REGISTRATION_FORM_URL` and replace every occurrence with
   the real Google Form URL (e.g. `https://docs.google.com/forms/d/e/.../viewform`).
3. Search for `PAID_REGISTRATION_FORM_URL` and do the same.
4. Done — the buttons already open links in a **new tab** with
   `rel="noopener noreferrer"`.

Until replaced, clicking those buttons shows a friendly on-page notice
("the form is not linked yet…") instead of navigating to a dead URL, and the
browser console prints a reminder for the administrator.

> Honest-flow note baked into the page: submitting the Google Form sends the
> registration for review — username/password are emailed after the account
> is created and approved. The site never pretends the form instant-creates
> an account, and no passwords/payments are collected on this landing page.

## 4. Other customization points

| What                     | Where                                                                    |
| ------------------------ | ------------------------------------------------------------------------ |
| Brand colors             | CSS variables at the top of `css/style.css` (`:root`)                     |
| Site title / description | `<title>` + meta tags in `index.html` `<head>`                            |
| Logo                     | Inline SVG brand marks (see `assets/README.md` for the swap procedure)    |
| Favicon                  | `assets/icons/favicon.svg`                                                |
| Contact email            | `dev@newtonadhikari.cc.cd` appears in header, contact, footer, FAQ; search-replace if it changes |
| Department portals       | The two `https://…gt.tc/?i=1` URLs (header dropdown, mobile menu, department cards, workflow, footer) |
| Subscription fee         | The Registration section states "announced by the administrator" until a confirmed amount exists — add it to the `.pricing-chips` block in `index.html` |
| Statistics counters      | `data-count-to` attributes in the stats band (2 / 12 / 7 / 60 — all verifiable on the page) |

## 5. Feature checklist

- Two-level header: top info bar (exam name, Student Login dropdown to both
  portals, Administrator Login via email, contact email) + sticky main nav
  (Home, About Us, Departments, Features, Registration, How It Works, FAQ,
  Contact) with active-section highlighting and animated mobile overlay.
- Hero: headline, description, 3 CTAs, 6 animated feature indicators,
  CSS/SVG academic illustration (floating badges, orbiting rings, gold
  particles, animated dashboard preview).
- About, Departments (2 premium cards with animated gold borders + external
  portal buttons), Registration (Free vs Paid side-by-side; free highlighted
  with trial ribbon), 12 feature cards, 7-step animated timeline, Why Choose
  band, animated workflow diagram (central site → departments → portals →
  resources), 12-question accessible FAQ, email-only contact, 4-column footer
  with the required copyright and disclaimer.
- Animations: page loader, hero entrance, scroll reveals (IntersectionObserver),
  card lifts, button sheen, counters, accordion transitions, mobile-nav slide,
  back-to-top, smooth scrolling, gold shimmer separators — all disabled under
  `prefers-reduced-motion`.
- Accessibility: skip link, semantic landmarks, keyboard-operable menu /
  dropdown / accordion, visible focus rings, ARIA states, decorative SVGs
  hidden from screen readers, no horizontal overflow on mobile.
- SEO: semantic HTML5, title/meta description, Open Graph + Twitter cards,
  JSON-LD organization data, SVG favicon, descriptive alt/aria labels,
  single lightweight page (no raster images except the OG cover).

## 6. Browser support

Latest Chrome, Edge, Firefox and Safari (desktop + Android/iOS). The layout
uses CSS Grid/Flexbox and `backdrop-filter` (older browsers simply lose the
blur, nothing breaks). JavaScript is non-blocking: with JS disabled, all
content stays visible and readable.

## 7. Deployment

The folder is static — upload it to any host (GitHub Pages, Netlify, cPanel,
gt.tc, etc.). No environment variables, no server code. Replace the two
Google Form placeholders before going live.
