# NOVA X — Premium Product Showcase

## Project name, goals, and main features

**NOVA X — The Future on Your Wrist** is a fictional luxury technology product website for a futuristic 2035 AI smartwatch. The goal is to demonstrate senior-level front-end execution through cinematic storytelling, handcrafted motion, premium visual design, semantic HTML, accessible interactions, and production-ready vanilla JavaScript architecture.

The experience is designed to feel like a premium global technology launch: minimal, immersive, glassmorphic, aurora-lit, and interaction-rich.

## 1. Folder Structure

```text
/
├── index.html
├── README.md
├── assets/
│   └── .gitkeep
├── css/
│   ├── main.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── animation.js
│   ├── cursor.js
│   └── scroll.js
├── images/
│   └── .gitkeep
├── icons/
│   └── nova-mark.svg
└── fonts/
    └── .gitkeep
```

## 2. Design System

- **Layout system:** fluid container width, CSS Grid, Flexbox, sticky split layouts, horizontal snap strips.
- **Component system:** glass cards, animated gradient-border cards, premium CTA buttons, sticky navigation, responsive mobile menu, FAQ accordion, specification table, comparison cards, gallery tiles, contact form, toast notification.
- **Motion system:** scroll reveal, parallax, floating product, animated auroras, particle field, custom cursor, magnetic buttons, ripple buttons, animated counters, product light response, sticky storytelling.
- **Accessibility system:** semantic landmarks, skip link, visible focus states, keyboard-operable cards/menu/FAQ/forms, ARIA labels, prefers-reduced-motion support, contrast-aware dark/light theme.

## 3. Color Palette

| Token | Usage |
| --- | --- |
| Deep Black `#05060a` | Primary luxury background |
| Space Gray `#11151e` | Secondary surfaces and gradients |
| Electric Blue `#39a6ff` | CTA, lighting, progress, accents |
| Aurora Purple `#9e6cff` | Premium gradients and aurora lighting |
| Cyan Glow `#89f7ff` | Highlights, particles, focus rings |
| Soft White `#f7f8ff` | Text and high-contrast UI |

Light mode automatically remaps surfaces and text tokens while preserving the NOVA X aurora identity.

## 4. Typography

- Uses a high-performance system sans-serif stack: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`.
- Fluid typography via `clamp()` for cinematic hero headlines and responsive section titles.
- Tight luxury letter spacing on large headings and tracked uppercase eyebrow labels.

## 5. HTML

`index.html` contains the complete semantic landing page:

- Hero with massive animated headline and CSS-built product render
- Product story section with sticky narrative panels
- Product overview and animated statistics
- Feature grid with expandable cards
- Technology orbit section
- Lifestyle mode strip
- Interactive gallery
- Product specifications
- Comparison section
- Customer reviews
- Founder pricing/pre-order section
- FAQ accordion
- Contact form
- Final cinematic CTA

## 6. CSS

CSS is split by responsibility:

- `css/main.css` — design tokens, layout, core components, product render, themes, glassmorphism, cards, forms, navigation.
- `css/animations.css` — keyframes, reveal states, ripple animation, reduced-motion handling.
- `css/responsive.css` — tablet/mobile breakpoints, menu behavior, responsive grids, mobile product viewer adjustments.

All visuals are handcrafted with CSS; no Bootstrap, Tailwind, or external UI libraries are used.

## 7. JavaScript

JavaScript is modular ES6:

- `js/app.js` — bootstraps the site, loader, theme toggle, navigation, gallery, forms, FAQ behavior, toast notifications.
- `js/animation.js` — product viewer tilt/lighting, particles, ripple buttons, expandable cards.
- `js/cursor.js` — custom cursor and magnetic interaction system.
- `js/scroll.js` — scroll progress, sticky header state, scroll reveal, scroll spy, back-to-top, animated counters.

## Currently completed features

- Cinematic premium NOVA X product landing page.
- Fully handcrafted HTML/CSS/vanilla JS implementation.
- Dark mode and light mode with persisted theme preference.
- Loading animation.
- Custom cursor and mouse spotlight on fine pointers.
- Sticky navigation with scroll spy.
- Mobile menu with ARIA state management.
- Hero product viewer with mouse-reactive lighting and 3D tilt.
- CSS-generated smartwatch render; no heavy raster assets required.
- Aurora background, particles, floating UI, soft gradient lighting.
- Scroll reveal and parallax effects.
- Animated statistics counters.
- Magnetic CTA buttons and ripple interactions.
- Interactive gallery with toast feedback.
- FAQ accordion.
- Contact form with client-side acknowledgement toast.
- Back-to-top button.
- Responsive desktop, laptop, tablet, and mobile layouts.
- `prefers-reduced-motion` support.
- Browser console tested via Playwright: no console output/errors captured.

## Functional entry URIs

Static routes and anchors:

- `/index.html` — main NOVA X landing page.
- `/index.html#hero` — hero/product intro.
- `/index.html#story` — cinematic product story.
- `/index.html#features` — futuristic feature grid.
- `/index.html#technology` — technology systems.
- `/index.html#lifestyle` — lifestyle adaptation modes.
- `/index.html#gallery` — interactive material/display gallery.
- `/index.html#specs` — specifications.
- `/index.html#comparison` — comparison section.
- `/index.html#reviews` — customer reviews.
- `/index.html#pricing` — Founder release/pre-order CTA.
- `/index.html#faq` — FAQ accordion.
- `/index.html#contact` — contact form.
- `/index.html#final` — final cinematic CTA.

No URL parameters are required.

## Public URLs

- Production URL: Not published yet. Use the **Publish tab** to publish the static website and obtain the live URL.
- API endpoints: No external APIs or Table API endpoints are used.

## Data models, structures, and storage services used

- No backend database is used.
- No RESTful Table API schema is required for the current implementation.
- Client-side storage used:
  - `localStorage.nova-theme` — stores the selected theme (`dark` or `light`).
- Contact/pre-order actions are demo interactions only and show local toast notifications; they do not persist or transmit data.

## Features not yet implemented

- Real e-commerce checkout or reservation backend.
- Persistent lead capture for the contact form.
- Real product imagery/video assets.
- Analytics/event tracking.
- Localization beyond the current English product-marketing content.
- Automated visual regression tests.

## Recommended next steps for development

1. Add art-directed product renders or WebP/AVIF image sequences for an even richer product viewer.
2. Connect contact and pre-order forms to a CORS-enabled, authorization-free endpoint or the provided Table API if persistence is desired.
3. Add structured product metadata and Open Graph preview images.
4. Add end-to-end tests for navigation, theme switching, FAQ, and form feedback.
5. Run a Lighthouse audit after publishing and tune final production metrics.
6. Add localized content variants if the project is intended for multilingual portfolio presentation.
