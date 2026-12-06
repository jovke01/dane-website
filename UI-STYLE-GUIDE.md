# UI style guide

Source of truth: the blog page `/blog/sample-report-deep-dive`.
Code lives in `site/src/styles/global.css` (section "Design system") and
`site/src/pages/blog/[id].astro`. Landing page: `site/src/pages/index.astro`.

When a design change is requested, read this file first. Reuse the classes
below before inventing new ones. If a new pattern is needed, add it to
`global.css` and document it here in the same change.

## Character

Bold sports look. Scoreboard, stat card, court line art. Dark slate blocks
against white. One accent: burnt orange. Big numbers. Uppercase mono labels.
Short, hard rules instead of soft shadows.

## Tokens

| Token | Value | Use |
|---|---|---|
| `brand-50` | `#fbf4f0` | Tint backgrounds |
| `brand-100` | `#f6e3db` | Tint borders, text on dark brand |
| `brand-600` | `#cb5e30` | Accent on dark, rules, bullets |
| `brand-700` | `#c2410c` | Primary accent, buttons, numbers |
| `brand-800` / `900` | `#a5370a` / `#7e2a08` | Hover, text on tint |
| `slate-950` / `#0f172a` | | Dark blocks, headings, rules |
| `#fff1ea` | | Callout and hover tint |
| Good / bad | `#22c55e` / `#ef4444` (text `#4ade80` / `#f87171` on dark) | Stat tone only |

Do not add new colors. Do not use blue or purple.

## Type

- Display: `font-display` (Sora). Headlines, big numbers, card titles. Weight 700 to 800. Tight tracking (`-0.01em` to `-0.05em`).
- Body: system sans. Size `1.0625rem`, line height 1.75. Lead text `1.25rem`.
- Label: `font-logo` (IBM Plex Mono). Uppercase. Tracking `0.08em` to `0.2em`. Size `0.62rem` to `0.75rem`. Used for eyebrows, step labels, meta, page refs.
- Text color: `slate-900` headings, `slate-700` body, `slate-500` muted.

## Shape and spacing

- Radius: small. `0.25rem` chips and buttons, `0.5rem` cards. No pill shapes except the savings badge.
- Rules: `4px` solid slate (`#0f172a`) on top of sections. `4px` orange on the left of callouts and cards.
- Shadows only on hover and on dark blocks. Style: `0 18px 30px -14px rgb(2 6 23 / .7)`.
- Section spacing: `py-20 md:py-28`. Gap between cards `0.75rem` to `1.5rem`.
- Container: `max-w-6xl px-6` on the landing page, `max-w-7xl` for article with sidebar.

## Patterns (CSS classes)

| Class | What | Source in blog |
|---|---|---|
| `.sec-head` | Section header. Slate top rule with short orange cap. | Article `h2` |
| `.kicker` | Mono uppercase orange eyebrow | `.it-eyebrow` |
| `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-dark` | Buttons. Radius `0.25rem`. Bold. | Sidebar CTA |
| `.stat`, `.stat-good`, `.stat-bad`, `.stat-grid` | Dark stat card with 4px top bar and big number. Hover lifts and tilts. | Stat cards |
| `.card` | White card, 1px slate border, 4px orange left or top accent, hover lift | Intro, vs box |
| `.card-dark` | Dark card (slate-950) with orange top bar | Matchup card |
| `.tile-num` | Square dark number tile (`1`, `2`, `3`) | Ordered list marker |
| `.callout`, `.callout-warning`, `.callout-coach` | Left bar callout. Orange tint, yellow, or dark. | Callouts |
| `.chip` | Small mono uppercase tag | `.h2-ref` |
| `.check-list` | List with orange dot bullets | `ul > li::before` |
| `.check-list.check-list-box` | Same list with ticked orange checkbox squares instead of dots | `ul > li::before` |
| `.band-dark` | Full-width dark band with orange gradient rule at the bottom | Hero bottom rule |
| `.court-art` | Court line art, orange, low opacity, slow drift | Hero svg |
| `[data-reveal]` | Fade and rise on scroll. Needs the reveal script. | Article blocks |

## Hero

Dark (`bg-slate-950 text-white`). Court svg at right, orange, opacity `.25`.
Bottom rule: `h-1.5` gradient `brand-700` to `brand-600` to transparent.
Title: display 800, `md:text-6xl`, animation `hero-title`. Eyebrow `.kicker` sits under the title.
Proof line: split into `.chip` items.

## Report page (`/r/<code>`)

Private client page: logo header and `.band-dark` hero. After the hero
scrolls away, a dark fixed bar slides and fades in (0.5s, same easing as reveal)
 with logo, match title, eyebrow,
score and download. Blog `.toc-list` contents (sidebar, or dropdown
on mobile), floating "back to start" button, `noindex`. Body reuses `.prose-content > article` for numbered section titles.
A donut sits beside the chart before it on desktop. Blocks live in `site/src/components/ReportBlock.astro`: scrollable table,
percentages as the same scoreboard table without bars, counts as a full-width scoreboard table (dark title, column rules, big display numbers, "made" in orange), donut (orange and slate), and a dark shot map with made/attempted
tiles (green 50% or more, red below, slate for no attempts).

## Motion

- Reveal on scroll: rise 24px, `0.7s`, `cubic-bezier(.2,.8,.2,1)`.
- Hover lift: `translateY(-4px)` to `-6px`, `0.25s` to `0.35s`.
- Only animate `transform` and `opacity`, bar `width`.
- Respect `prefers-reduced-motion`: no animation, final state shown.
- Respect no-JS: hide content only inside `@media (scripting: enabled)`.

## Rules for new work

1. Dark block, white block, alternate. Never two soft-gray sections in a row.
2. One orange accent per block. Do not color every word.
3. Numbers get display type and orange or tone color.
4. Labels get mono uppercase. Sentences never do.
5. Keep copy in `landing.json` and `*.mdoc`. Do not hard-code text in markup.
6. Mobile first. Check 375px width. No horizontal scroll.
7. Keep contrast: orange text on white must be `brand-700` or darker.
