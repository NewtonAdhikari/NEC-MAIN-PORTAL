# NEC PREP — Central Landing Website

<p align="center">
  <strong>Nepal Engineering Council Licence Examination Preparation Platform</strong>
</p>

<p align="center">
  <em>Prepare with Knowledge. Practice with Confidence. Achieve with Excellence.</em>
</p>

<p align="center">
  A premium, responsive and accessible landing website connecting engineering students with dedicated NEC Licence Examination preparation portals.
</p>

<p align="center">
  <img src="assets/images/og-image.webp" alt="NEC PREP — Central Website Preview" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-Design-2E8B57?style=for-the-badge" alt="Responsive Design">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License">
</p>

---

## 1. Overview

**NEC PREP** is a centralized web platform designed to introduce students to the Nepal Engineering Council (NEC) Licence Examination preparation environment.

The website provides a single entry point for students to discover available resources, understand the registration process, explore platform features and access their respective departmental preparation portals.

The platform currently connects two dedicated departments:

- **Civil Engineering**
- **Computer Science & Engineering (CSE)**

The central landing website is developed using standard web technologies without frontend frameworks, build tools or package installation.

### Main objectives

- Provide a professional online presence for NEC PREP.
- Introduce students to the available preparation resources.
- Direct students to the appropriate departmental portal.
- Explain free-trial and paid-access registration procedures.
- Present platform features and examination preparation workflows.
- Provide a responsive and accessible experience across devices.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and page content |
| CSS3 | Layout, responsive design, visual effects and animations |
| Vanilla JavaScript | Navigation, interactions, counters and dynamic behavior |
| SVG | Scalable icons, illustrations and decorative elements |
| Google Fonts | Playfair Display and Inter typography |
| Google Forms | External registration forms |
| Intersection Observer API | Scroll-triggered animations |

**No frameworks or build tools are required.**

The project does not require React, Vue, Angular, Bootstrap, Tailwind CSS, Node.js or npm.

## 3. Project Structure

```text
nec-prep-landing/
│
├── index.html
│
├── README.md
│
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── animations.js
│   └── faq.js
│
└── assets/
    │
    ├── images/
    │   ├── og-image.png
    │   └── nec-prep-hero.png
    │
    ├── icons/
    │   └── favicon.svg
    │
    └── logo/
        └── logo.svg
```

### File responsibilities

| File | Description |
|---|---|
| `index.html` | Main landing page and semantic content |
| `style.css` | Brand design system and component styling |
| `animations.css` | Animation keyframes and motion effects |
| `responsive.css` | Responsive layouts and mobile breakpoints |
| `main.js` | Page loader, back-to-top and placeholder-link handling |
| `navigation.js` | Sticky header, mobile menu and scroll navigation |
| `animations.js` | Scroll reveals, counters and workflow animations |
| `faq.js` | Accessible FAQ accordion |
| `og-image.png` | Social media preview image |
| `nec-prep-hero.png` | Main static hero background artwork |
| `favicon.svg` | Browser tab icon |
| `logo.svg` | Full brand logo asset |

## 4. Design System

NEC PREP uses a premium academic visual identity built around maroon, antique gold and warm cream.

### Brand colors

| Color | Hex | Usage |
|---|---|---|
| Primary Maroon | `#861426` | Primary brand elements |
| Dark Maroon | `#65101E` | Dark backgrounds and emphasis |
| Accent Red | `#A51F2D` | Highlights and secondary accents |
| Antique Gold | `#D5AA43` | Buttons, borders and decorative elements |
| Warm Cream | `#FBF3E5` | Main background |
| White | `#FFFFFF` | Cards and content surfaces |
| Dark Ink | `#34231F` | Primary text |

### Typography

- **Playfair Display:** Headings and editorial emphasis.
- **Inter:** Body text, navigation, buttons and interface elements.

The website uses system font fallbacks when Google Fonts are unavailable.

## 5. Website Sections

The landing page is organized into the following sections.

| Section | Description |
|---|---|
| Header | Utility bar, student portal links and primary navigation |
| Hero | Main introduction, registration CTAs and platform highlights |
| About | Platform overview and core objectives |
| Departments | Civil Engineering and CSE portal access |
| Registration | Free-trial and paid-access instructions |
| Features | Twelve platform capabilities |
| How It Works | Seven-step student journey |
| Why Choose NEC PREP | Platform benefits |
| Workflow | Central website and departmental portal structure |
| FAQ | Frequently asked questions |
| Contact | Email-based support information |
| Footer | Navigation, contact details and disclaimer |

## 6. Hero Design

The hero section uses a custom **Flow of Knowledge** visual direction.

Its static background artwork combines:

- Nepal-inspired architectural scenery.
- Engineering structures and bridges.
- Graduation cap and academic symbolism.
- Open books and learning materials.
- Antique-gold flowing ribbon elements.
- Maroon and warm cream composition.

The main website content appears over the open cream-colored region of the background.

The hero includes:

- Examination preparation headline.
- Platform introduction.
- Free registration CTA.
- Department navigation CTA.
- Platform exploration CTA.
- Six preparation feature indicators.

The hero artwork remains static to preserve a clean and premium appearance. Entrance effects on the text and controls are handled separately through CSS animations.

## 7. Animation System

The website uses CSS animations and Vanilla JavaScript to provide a polished interactive experience without external animation libraries.

### Animation categories

| Animation | Behavior |
|---|---|
| Page loader | Displays a branded loading experience |
| Hero entrance | Reveals hero content with staggered timing |
| Scroll reveal | Reveals sections as they enter the viewport |
| Card interaction | Adds subtle lift and shadow effects |
| Button interaction | Provides hover transitions and visual feedback |
| Navigation | Animates mobile navigation and dropdown interactions |
| Statistics counters | Counts numerical values when visible |
| FAQ accordion | Smoothly expands and collapses answers |
| Workflow diagram | Reveals connected workflow elements |
| Back-to-top | Provides convenient return navigation |
| Decorative effects | Adds subtle gold separators and visual transitions |

### Scroll-triggered animations

The Intersection Observer API is used to detect when elements enter the visible viewport.

Supported reveal directions include:

- Fade up
- Fade down
- Fade left
- Fade right
- Staggered card reveals

### Motion accessibility

The website respects the user's operating-system motion preferences.

The `prefers-reduced-motion` media query disables or minimizes nonessential motion effects for users who prefer reduced animation.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Animations are designed to enhance navigation and presentation without interfering with reading or interaction.

## 8. Registration Configuration

The website provides two registration pathways.

### Free Access

The initial free-access period is 60 minutes.

Registration process:

1. Complete the free registration form.
2. Select the engineering department.
3. Provide a valid email address.
4. Wait for registration review.
5. Receive account credentials after account creation and approval.
6. Log in to the appropriate departmental portal.
7. Explore the platform during the free-access period.

### Paid Access

Students who want continued access can submit the paid registration form.

The payment and account activation process is handled separately from the central landing website.

### Configure Google Forms

Replace the following placeholders in `index.html`:

| Placeholder | Purpose | Occurrences |
|---|---|---:|
| `FREE_REGISTRATION_FORM_URL` | Free registration form | 3 |
| `PAID_REGISTRATION_FORM_URL` | Paid registration form | 2 |

To configure:

1. Open `index.html`.
2. Search for `FREE_REGISTRATION_FORM_URL`.
3. Replace every occurrence with the actual Google Forms URL.
4. Search for `PAID_REGISTRATION_FORM_URL`.
5. Replace every occurrence with the actual paid-registration URL.
6. Save and test the registration buttons.

Until configured, the website displays an explanatory notice instead of navigating to an invalid form URL.

**Important:** The landing website does not directly create accounts, collect passwords or process payments. Registration submissions are reviewed separately before account credentials are issued.

## 9. Departmental Portals

NEC PREP currently provides access to two dedicated preparation portals.

### Civil Engineering

**Portal:** https://civil-necexampreparation.gt.tc/?i=1

Provides access to Civil Engineering preparation resources and examination practice.

### Computer Science & Engineering

**Portal:** https://cse-necexampreparation.gt.tc/?i=1

Provides access to CSE preparation resources and examination practice.

Both portals are linked from the header, mobile navigation, department cards and workflow section.

## 10. Quick Start

### Option A — Run locally

No installation is required.

1. Download or clone the repository.
2. Open the project folder.
3. Double-click `index.html`.
4. The website opens in your default browser.

### Option B — Run with a local static server

For a more realistic local development environment, use Python's built-in HTTP server.

```bash
python3 -m http.server 3000
```

Open:

```text
http://localhost:3000
```

On Windows, you can also use:

```powershell
py -m http.server 3000
```

No npm installation or compilation is necessary.

## 11. Customization Guide

| Requirement | File or location |
|---|---|
| Change brand colors | `css/style.css` — `:root` variables |
| Update website title | `index.html` — `<title>` |
| Update SEO description | `index.html` — meta description |
| Change social preview | `assets/images/og-image.png` |
| Change hero artwork | `assets/images/nec-prep-hero.png` |
| Change favicon | `assets/icons/favicon.svg` |
| Replace logo | Inline SVG brand elements and `assets/logo/logo.svg` |
| Change contact email | Search for `dev@newtonadhikari.cc.cd` |
| Change department links | Search for the two departmental portal URLs |
| Configure registrations | Replace Google Forms placeholders |
| Adjust animations | `css/animations.css` and `js/animations.js` |
| Adjust responsive layouts | `css/responsive.css` |
| Change statistics | `data-count-to` attributes in `index.html` |

## 12. Responsive Design

The website is designed to adapt to:

- Desktop monitors.
- Laptops.
- Tablets.
- Android smartphones.
- iPhones and other mobile devices.

The layout uses CSS Grid, Flexbox, fluid sizing and responsive media queries.

The mobile experience includes:

- Collapsible navigation.
- Responsive content sections.
- Mobile-friendly CTA buttons.
- Adapted feature indicators.
- Flexible cards and content grids.
- Reduced image and background overflow.

## 13. Accessibility

Accessibility is considered throughout the website.

Implemented features include:

- Semantic HTML5 landmarks.
- Skip-to-content navigation.
- Keyboard-operable navigation.
- Accessible dropdown controls.
- FAQ accordion ARIA states.
- Visible keyboard focus indicators.
- Descriptive labels and accessible names.
- Decorative SVGs hidden from screen readers.
- Reduced-motion support.
- Responsive text and layouts.

## 14. SEO and Social Sharing

The website includes foundational search and social metadata.

### Search engine metadata

- Page title.
- Meta description.
- Author information.
- Theme color.
- Structured JSON-LD organization data.
- Descriptive page content.

### Social media metadata

- Open Graph title.
- Open Graph description.
- Open Graph image.
- Twitter/X card configuration.
- Social sharing preview image.

The social preview image is located at:

```text
assets/images/og-image.png
```

For production deployment, use absolute image URLs in Open Graph and Twitter metadata to ensure social platforms can retrieve the preview image.

## 15. Deployment

The project is a static website and can be hosted on any service that supports HTML, CSS, JavaScript and static assets.

Compatible hosting options include:

- GitHub Pages
- Netlify
- Vercel
- cPanel hosting
- InfinityFree
- Other static web hosting providers

### Deployment checklist

- [ ] Replace both registration form placeholders.
- [ ] Confirm the hero background image exists.
- [ ] Confirm the social preview image exists.
- [ ] Verify the favicon.
- [ ] Verify both departmental portal links.
- [ ] Check the contact email.
- [ ] Test navigation and FAQ interactions.
- [ ] Test mobile and tablet layouts.
- [ ] Test reduced-motion behavior.
- [ ] Verify all CSS and JavaScript file paths.
- [ ] Test the deployed website over HTTPS.

## 16. Browser Compatibility

Designed for modern versions of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Apple Safari
- Android browsers
- iOS Safari

The project uses standard browser APIs and progressively enhanced CSS features.

Google Fonts and decorative blur effects are optional enhancements; the website retains system-font fallbacks and readable layouts when these features are unavailable.

## 17. Project Limitations

The central landing website is a static frontend application.

It does not independently provide:

- Student account creation.
- Authentication or session management.
- Payment processing.
- Automatic registration approval.
- Backend database operations.
- Examination delivery or evaluation.

These capabilities belong to the separate departmental preparation portals and their backend systems.

## 18. Disclaimer

NEC PREP is an independent educational preparation platform intended to support students preparing for the Nepal Engineering Council Licence Examination.

It is not an official Nepal Engineering Council website and does not represent or claim endorsement by the Council unless formally authorized.

## 19. Author and Contact

**Project:** NEC PREP — Central Landing Website

**Contact:** dev@newtonadhikari.cc.cd

**Project technology:** HTML5, CSS3 and Vanilla JavaScript.

For questions, technical feedback or collaboration, contact the project administrator using the email address above.

---

<p align="center">
  <strong>NEC PREP</strong>
  <br>
  Prepare with Knowledge. Practice with Confidence. Achieve with Excellence.
</p>
