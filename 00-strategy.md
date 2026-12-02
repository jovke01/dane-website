# Dane Analytics Strategy

Source of truth for the basketball match analyst marketing site. Check all copy, design, and code against this file.

## Goal

Turn clubs, coaches and individual players into paying clients through the contact form. The site also proves expertise: it must look professional, load fast, and read clearly.

## What the site sells

The site markets a human analytics service: a freelance analyst delivers match reviews and player profiles. It is not a software product. No app, dashboard, login, trial or "features" language. Copy talks about reports, insight, delivery time and the analyst, never about a tool or platform.

## Problem we solve

Analysis like this exists for professional clubs, but it is far too expensive for smaller clubs. Many smaller clubs think they do not need it at their level. Others know it would help but fear the price. Copy sells the value, not the price: never say cheap or affordable. Prices stay public and fixed, but are not the headline.

## Authenticity

This is not amateur work from someone who thinks he knows. The analyst has 12 years as a player and 6 years as a coach. One dedicated Experience section carries the full story. Elsewhere use only a light sprinkle (hero trust line, FAQ, short mentions of "player and coach"). Do not claim a combined total until confirmed (12 + 6 may overlap). Add concrete details (teams, levels, roles) when provided. Never invent them.

## Audience

- Who: basketball clubs and coaches, and individual players.
- What they want: clear, usable insight into their games and their own play, delivered fast enough to act on.
- What they fear: generic reports not made for their team, slow delivery, hidden costs, stats jargon.
- Language: en. Plain words, no trade slang.

## Positioning

- Who you are: solo freelance basketball analyst, [X years of experience], direct contact with the analyst himself.
- Core message: [one sentence, e.g. tailored match analysis you can use before the next game].
- Promise: "[one sentence promise, tied to delivery speed and fixed price]".
- Trust signals: [X years of experience], sample report, fixed prices, clear process, direct contact. No client names yet, do not invent references.

## Brand

- Name: Dane Analytics.
- Primary color: #c2410c (`brand-700`, buttons and links). A deep orange, chosen because light orange fails white-text contrast. Scale in `site/src/styles/global.css`.
- Look: professional, calm, trustworthy. Not flashy.
- Fonts: Sora (headings), IBM Plex Mono (logo). Swap in `global.css` and `package.json`.

## Offer

Fixed public prices, sold by frequency, with two tabs: club analytics and individual analytics (same prices). Services inside: post-game video and stats review, individual player profile.

| | 1 Match | 4 Matches |
|---|---|---|
| Price | 60 EUR | 200 EUR (240 EUR struck through, Save 17%) |
| Analyses | 1 | 4, one per week |
| Delivery | Full analysis in a few days [confirm] | Same, every week |

- Add-on: none.
- The price is fixed and public on the page. No quote, no negotiation. The call to action sends the client to email: video, roster or player name, questions.
- Featured package: 4 Matches (to confirm).
- Free sample report available as proof.

## Core promises

- The analysis arrives at the agreed time, early enough that the client can really use it.
- Few clients on purpose, so the analyst can focus on each one.
- Full analysis in just a few days.
- Your personal analyst: one person, direct contact.

## Landing page requirements

- Copy flow: problem, solution, proof, offer, call to action.
- One clear primary call to action (contact form).
- Sections, in order: hero, problem, solution, requirements (optional), services, why a blog (optional), packages, add-on (optional), guarantee band, process, about, references, FAQ, contact.
- Message emphasis: BASKETBALL first (say basketball in hero, problem, solution, services, FAQ; the site must never read as multi-sport), leave the data to me, keep your energy on the court (never say coaches cannot do it themselves), pro-level analysis for smaller clubs, real experience (12 years player, 6 years coach), value over price, fast delivery, fixed price with no surprises.
- UI/UX: strong hierarchy, mobile first, fast load, accessible contrast, visible CTA above the fold.

## Stack

- Astro (static output), Tailwind CSS v4.
- Content: JSON for landing page and site settings, Markdoc for blog posts.
- CMS: Keystatic, local editor in `astro dev` only.
- Form: Web3Forms, key set in `site/.env`.
- Analytics: [Plausible / Umami / Cloudflare Web Analytics].
- Hosting: Cloudflare Pages: root dir `site`, build `npm run build`, output `dist`.

## Folder map

- `00-strategy.md`: this file.
- `01-backlog.md`: living task list and open decisions.
- `copy/`: date-prefixed copy drafts, one per ship date.
- `site/`: the Astro site (the deliverable).
- `_research/`: competitors, notes, and `website-blueprint.md` (how this site is built).
