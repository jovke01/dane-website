# Marketing Website Blueprint

How to build a one-page sales site plus blog for a small business or a freelancer. Distilled from a working site. The template in `site/` already follows it. Use this file to understand, change, or extend the site.

## 1. What this site is

- One long landing page that walks a visitor from problem to contact form.
- A small blog for search traffic.
- A privacy page.
- Static output, no server. Content is files in the repo. The owner edits through a local editor (Keystatic) or by asking Claude.

Design goals: strong hierarchy, mobile first, fast load, accessible contrast, one primary call to action (the contact form) visible above the fold. Look: professional, calm, trustworthy.

## 2. Stack

| Part | Choice | Why |
|---|---|---|
| Framework | Astro, static output | Fast pages, no JS by default |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` | Utility classes, theme tokens in CSS |
| Content | JSON (`landing.json`, `site.json`) | One file per concern, easy to edit |
| Blog | Markdoc (`.mdoc`) in an Astro content collection | Markdown-like, typed frontmatter |
| Editor | Keystatic, local mode, dev only | Client-friendly forms over the JSON |
| Fonts | `@fontsource/sora`, `@fontsource/ibm-plex-mono` | Self-hosted, no Google request |
| Form | External endpoint (Web3Forms, Formspree, Resend) | No backend needed |
| Hosting | Cloudflare Pages (any static host works) | Free, fast |

The Keystatic editor is added only for `astro dev` through a small integration in `astro.config.mjs`. The production build stays static and ships no editor.

## 3. Folder layout (speed-dating)

```
<project>/
  00-strategy.md          source of truth: audience, offer, sections, stack
  01-backlog.md           living task list and open decisions
  copy/                   date-prefixed copy drafts (YYYY-MM-DD-...)
  site/                   the Astro site (the deliverable)
  _research/              fuel: competitors, notes, this blueprint
```

Rules: numbers sort reading order, dates sort schedule, never mix them in one folder. `CLAUDE.md` is the owner's file. Do not write it unless asked.

## 4. Site file map

```
site/
  astro.config.mjs        integrations, tailwind plugin, editor-in-dev hook
  keystatic.config.ts     editor schema, mirrors landing.json
  .env.example            PUBLIC_FORM_ENDPOINT, PUBLIC_FORM_ACCESS_KEY
  public/favicon.svg      brand icon
  src/
    styles/global.css     @theme tokens: brand colors, fonts, radii
    layouts/Layout.astro  <html lang>, meta, favicon, body
    lib/content.ts        exports site, landing, rich() helper
    content.config.ts     blog collection schema
    content/
      site.json           name, email, phone, SEO title and description
      landing.json        all homepage copy
      blog/*.mdoc         posts
    components/
      Header.astro        sticky nav + CTA button
      Footer.astro        brand, contact, copyright, privacy link
      Logo.astro          text logo
      Section.astro       section wrapper: eyebrow, title, subtitle, tone, framed
      Icon.astro          line icons by name
      ContactForm.astro   form + fetch submit + status message
    pages/
      index.astro         the landing page, one block per section
      privacy-policy.astro
      blog/index.astro    post list
      blog/[id].astro     single post
```

## 5. Design tokens

All colors come from the `brand-*` scale in `global.css`. Components never hardcode a hue. Neutrals use Tailwind `slate`.

| Token | Used for |
|---|---|
| `brand-50` | Tinted backgrounds, hero gradient start, icon chips |
| `brand-100` | Rings and borders on tinted items, text on the dark band |
| `brand-600` | Featured card border, blockquote rule |
| `brand-700` | Primary buttons, links, accents. Must give 4.5:1 contrast with white text |
| `brand-800` | Dark answer bands |
| `brand-900` | Button hover, dark guarantee band |

Scale derivation used by the scaffold script, with the chosen primary color as 700: 50 = mix 94% white, 100 = 85% white, 600 = 15% white, 800 = 15% black, 900 = 35% black.

Other tokens: `--font-display` (headings), `--font-logo`, and small radii (4 to 10 px) for a restrained look. Section rhythm: `py-20 md:py-24`, container `max-w-6xl px-6`, alternate `white` and `soft` (`bg-slate-50`) tones.

To change the brand later: edit the six `--color-brand-*` lines. To change fonts: swap the `@fontsource` packages in `package.json`, the two `@import` lines and the `--font-*` values.

## 6. Landing page sections, in order

Each section maps to one key in `landing.json` and one block in `index.astro`. Copy rule: problem, solution, proof, offer, call to action.

| # | Section | Key | Job | Optional |
|---|---|---|---|---|
| 1 | Hero | `hero` | Promise, two buttons, trust line. Gradient `brand-50` to white | no |
| 2 | Problem | `problem` | Name the pain, prior bad experiences, the "I already have customers" objection, 3 pain points, answer band | no |
| 3 | Solution | `solution` | One person, one process. 3 numbered pillars | no |
| 4 | Requirements | `requirements` | What the client must hand over, and why it is safe | yes |
| 5 | Services | `services` | 6 icon cards plus one highlighted extra. Anchor `#services` | no |
| 5b | Why a blog | `blog` | Customer questions as speech bubbles, answer band, 4 benefit cards, honest note | yes |
| 6 | Packages | `packages` | 2 cards, one featured with badge. Price note, custom-work box. Anchor `#packages` | no |
| 6b | Add-on | `addon` | 3 reasons, description, price, mock preview card. CTA ticks a form checkbox | yes |
| 7 | Guarantee band | `promise` | Dark `brand-900` strip: ownership or price lock | no |
| 8 | Process | `steps` | 4 numbered steps, delivery time. Anchor `#process` | no |
| 9 | About | `about` | Photo placeholder, 2 paragraphs, bold closing. Anchor `#about` | no |
| 10 | References | `references` | 3 project tiles, one quote. Anchor `#references` | no |
| 11 | FAQ | `faq` | `<details>` accordion, 8 to 10 questions. Anchor `#faq` | no |
| 12 | Contact | `contact` | Title, body, form card. Anchor `#contact` | no |

Header nav links: Services, Packages, Process, About, FAQ, Blog, plus the CTA button to `#contact`. On mobile only Blog and the CTA show.

## 7. Writing the copy

- Write for the owner's customer, not the owner. Plain words, no trade slang.
- Hero title: the outcome, not the service. 12 words or fewer.
- Trust line: three signals (years, fixed price, reply time).
- Problem: start from what the customer already tried and why it failed. Say it is not their fault.
- Always answer the objection "I already have enough customers".
- Packages: two only. Feature the one you want to sell. State that the exact price is given after a free talk and does not change.
- Be honest about the blog: results take months.
- FAQ answers real objections: cost, ownership, safety, time, "what if I do not know what I need".
- Put every unknown in `[BRACKETS]`. Never invent numbers, clients, quotes, or guarantees.
- Bold inside a string with `**text**` where the component uses `rich()` (problem answer, guarantee intro).
- Draft in `copy/YYYY-MM-DD-landing-page-copy.md`, get approval, then move into the JSON.

## 8. Adding, removing, reordering sections

**Remove a section** (example: add-on):
1. Delete its block in `index.astro`.
2. Delete its key from `landing.json`.
3. Delete its `fields.object` in `keystatic.config.ts`.
4. Remove its checkbox from `ContactForm.astro` and any `data-check` links.
5. Remove the nav link if it had one.

**Add a section:** add a key to `landing.json`, a `fields.object` in `keystatic.config.ts` with the same key, and a `<Section>` block in `index.astro`. Reuse card patterns: `rounded-xl border border-slate-200 bg-white p-6`, tinted `bg-brand-50`, dark `bg-brand-800 text-white`.

**Reorder:** move the block in `index.astro`. Update the numbering labels in `keystatic.config.ts`.

**New icon:** add an SVG path string to `Icon.astro` and a select option in `keystatic.config.ts`. Icons are 24 px, stroke 1.75, `currentColor`.

## 9. Components, how they behave

- `Section`: props `id`, `title`, `subtitle`, `eyebrow`, `tone` (`white` or `soft`), `framed` (rounded border box). Title and subtitle keep line breaks (`\n` in JSON).
- `Header`: sticky, blurred white. Nav underline animates on hover. Edit the `links` array.
- `ContactForm`: posts `FormData` with `fetch` to `PUBLIC_FORM_ENDPOINT`. Honeypot field `botcheck`. Shows green or red status text. Any element with `data-check="<field name>"` ticks that checkbox on click.
- `Logo`: text logo using the logo font. Replace with an `<img>` when a real logo exists.
- `rich(text, strongClass)`: escapes HTML, turns `**x**` into `<strong>`.

## 10. Blog

- Posts: `src/content/blog/<slug>.mdoc` with frontmatter `title`, `description`, `date`, `draft`.
- Drafts show in dev with a Draft badge and are hidden in production.
- Edit in the editor at `/keystatic` (dev only) or as files.
- Body styles: the `.prose-content` rules at the bottom of `global.css`.

## 11. Forms, analytics, SEO

- Form: pick Web3Forms, Formspree, or Resend. Put the endpoint (and key) in `.env`. Without an endpoint the form posts to the page itself, so test with a real endpoint before launch.
- Analytics: choose a privacy-friendly one (Plausible, Umami, Cloudflare Web Analytics). Add its script tag in `Layout.astro`. If cookies are used, add a consent notice and update the privacy page.
- SEO: `pageTitle` and `pageDescription` in `site.json`, `lang` in `Layout.astro`, one `h1` per page, descriptive link text, `alt` text on images.
- Privacy page: fill the `[BRACKETS]` and have an expert check it.

## 12. Build, preview, deploy

```bash
cd site
npm install
npm run dev        # http://localhost:4321, editor at /keystatic
npm run build      # static output in dist/
npm run preview
```

Cloudflare Pages: root directory `site`, build command `npm run build`, output `dist`, Node 22 or newer. Environment variables go in the host settings, prefixed `PUBLIC_`.

## 13. Quality checklist before launch

- [ ] No `[BRACKETS]` left: `grep -rn "\[" site/src/content`
- [ ] One `h1` per page, headings in order.
- [ ] Button text has 4.5:1 contrast.
- [ ] Mobile layout checked at 360 px, 768 px, desktop.
- [ ] Form sends a real test message and the status text shows.
- [ ] Favicon and Open Graph basics present.
- [ ] Privacy page filled and checked.
- [ ] Lighthouse 90+ on performance, accessibility, SEO.
- [ ] Drafts hidden in `npm run build` output.
- [ ] Domain in the client's name, DNS connected, HTTPS on.

## 14. Reuse checklist for a new profession

1. Fix the audience and the one-sentence promise in `00-strategy.md`.
2. Choose the primary color. Check contrast with white.
3. Decide the two packages and the add-on (or drop it).
4. Decide the blog: keep if customers search for answers, else drop.
5. Draft copy in `copy/`, approve, move into `landing.json`.
6. Swap icons, logo, favicon, photo, references.
7. Wire form and analytics, test, deploy.
