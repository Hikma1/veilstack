# VeilStack

The personal portfolio of **Hikma Ibrahim**, a computer science student at Addis Ababa University. It tells the story of my work in layers, from the surface down to the core, the way a back-end system is built.

---
https://veilstack.vercel.app/

## Table of contents

1. [Features](#features)
2. [Tech stack](#tech-stack)
3. [Pages](#pages)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Editing the content](#editing-the-content)
7. [Contact form](#contact-form)
8. [Deployment](#deployment)
9. [Design notes](#design-notes)
10. [Accessibility](#accessibility)
11. [Author](#author)

---

## Features

- **Layered cover:** four stacked layers (Surface, Projects, Craft, The core) that drift, tilt toward the mouse and spread apart on hover. Each layer previews what lives at that depth, from an interface sketch to a database fed by an Arduino and an API. On touch screens a tap opens and closes the stack.
- **Project pages told in steps:** every project has its own page that walks from what it does, to how it works, to where it stands, with links to the live app and the code.
- **Content in data files:** projects, skills, timeline, social links and the CV link live in two small files. Any field left empty is simply not shown.
- **Animated details:** a typing line, a scrolling skills strip, cards that fade in on scroll, a glow that follows the cursor on cards, a timeline that fills as you scroll, and a scroll-progress bar.
- **Working contact form** (through Formspree), plus email and social links.
- **CV download** button on the cover and on the About page.
- **Arabic touches:** the name in Arabic calligraphy-style type on the cover and the About page, and an Arabic divider above the footer.
- **Responsive** from phone to desktop, with a mobile menu and a back-to-top button.

---

## Tech stack

| Area | Tools |
|---|---|
| Framework | React, Vite |
| Routing | React Router |
| Styling | Tailwind CSS v4 |
| Fonts | Fraunces, Inter, JetBrains Mono and Aref Ruqaa (Google Fonts) |
| Contact form | Formspree |
| Hosting | Vercel |

Animations are plain CSS and small React hooks. There are no animation libraries.

---

## Pages

| Route | What it shows |
|---|---|
| `/` | The cover: headline, intro, animated layer stack, skills strip |
| `/projects` | Project cards with stack tags and hover effects |
| `/projects/:slug` | One project told in numbered steps, with links |
| `/core` | The About page: intro, stack, languages, CV and timeline |
| `/contact` | Email, contact form and social links |
| `*` | A styled "page not found" page |

---

## Project structure

```
veilstack-portfolio/
├── public/
│   ├── favicon.svg
│   └── (CV and share-preview image go here)
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # header, mobile menu, footer
│   │   ├── LayerStack.jsx      # the animated cover stack
│   │   ├── Typewriter.jsx
│   │   ├── Marquee.jsx
│   │   ├── Reveal.jsx          # fade-in on scroll
│   │   ├── SpotlightCard.jsx
│   │   ├── Timeline.jsx
│   │   ├── Divider.jsx
│   │   ├── BackToTop.jsx
│   │   ├── CursorGlow.jsx
│   │   └── ScrollProgress.jsx
│   ├── data/
│   │   ├── projects.js         # all project content
│   │   └── profile.js          # intro, skills, timeline, contact, socials, CV
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Core.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx                 # route map
│   ├── main.jsx
│   └── index.css               # theme colours, fonts, animations
├── index.html
├── vercel.json                 # lets deep links work after a refresh
├── vite.config.js
└── package.json
```

---

## Getting started

### Prerequisites

- Node.js 18 or newer
- Git

### Run it locally

```bash
git clone https://github.com/Hikma1/veilstack.git
cd veilstack
npm install
npm run dev
```

Open the address the terminal prints, usually `http://localhost:5173`.

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |

---

## Editing the content

### Profile

Everything about me lives in `src/data/profile.js`: the intro, skills, languages, timeline, contact details, social links and the CV path. To show the CV button, put the PDF in `public/` and set:

```js
export const cv = '/Hikma-Ibrahim-CV.pdf'
```

An empty value hides the matching section or button.

### Projects

Projects live in `src/data/projects.js`. To add one, add an object to the array:

```js
{
  slug: 'my-project',            // used in the address: /projects/my-project
  title: 'My project',
  hook: 'One sentence about it.',
  role: 'Optional: my role',
  stack: ['React', 'Node.js'],
  repo: 'https://github.com/...',
  demo: 'https://...',           // optional: shows an "Open live app" button
  story: [
    { title: 'What it does', text: '...' },
    { title: 'How it works', text: '...' },
  ],
}
```

Only `slug` and `title` are required. Anything missing, such as `role`, `demo` or a story step, is left out of the page.

### Theme

Colours and fonts are defined once in the `@theme` block of `src/index.css` and used as Tailwind classes such as `bg-ink`, `text-amber` and `font-serif`.

---

## Contact form

The site is static, so messages are sent through [Formspree](https://formspree.io). To use it, create a form, copy its endpoint and set it in `src/pages/Contact.jsx`:

```jsx
const FORM_URL = 'https://formspree.io/f/your-form-id'
```

While `FORM_URL` is empty, the form is hidden and only the email and social links show.

---

## Deployment

The site is deployed on **Vercel**.

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`).
4. Every push to `main` redeploys the site.

`vercel.json` sends all addresses to `index.html`, so a refresh on a page such as `/projects/tarteeb` still works:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

For link previews on social media, add a 1200 × 630 image at `public/og.png` and set the site address in the `og:` tags in `index.html`.

---

## Design notes

- **Concept:** a story told in layers. The cover stack mirrors a real system, with the interface at the top and the data at the core.
- **Palette:** deep navy background (`#10131f`), layered blues for depth, and one amber accent (`#f5b94c`).
- **Type:** Fraunces for headings, Inter for body text, JetBrains Mono for small technical labels, and Aref Ruqaa for the Arabic.
- **Motion:** used to guide attention, not to decorate. Everything respects reduced-motion settings.

---

## Accessibility

- Animations switch off for visitors who have asked their device for reduced motion.
- Interactive elements are reachable by keyboard and show a visible amber focus outline.
- Decorative elements (the Arabic backdrop, glow effects and animated icons) are hidden from screen readers.
- The typing line exposes its full text to screen readers instead of announcing each letter.

---

## Author

**Hikma Ibrahim**, computer science student at Addis Ababa University.

- GitHub: [@Hikma1](https://github.com/Hikma1)
- LinkedIn: [hikma-ibrahim-ahmed](https://www.linkedin.com/in/hikma-ibrahim-ahmed-5777ab32b)