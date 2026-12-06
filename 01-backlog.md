# Backlog

Living task list for Dane Analytics. Resume from the first unchecked item.

## Now

- [x] Fill `00-strategy.md` (goal, audience, positioning, offer).
- [x] Draft the landing page copy in `copy/2026-12-02-landing-page-copy.md`.
- [x] Move the approved copy into `site/src/content/landing.json` and `site.json`.
- [x] Delete sections the offer does not need (blog, add-on, references). Blog collection and `/blog` page still exist but are not linked.
- [ ] Fill every `[BRACKET]` in `landing.json` and `site.json`: years of experience, prices, currency, delivery times, reply time, email, phone, data policy, extra, video formats.
- [x] Decide featured package (4 Matches, in both club and player tabs).
- [ ] Replace `site/public/favicon.svg` and the text logo in `site/src/components/Logo.astro`.
- [ ] Fill the privacy policy in `site/src/pages/privacy-policy.astro` and have an expert check it.
- [x] Write the anonymized sample report and decide how to offer it (PDF download and blog deep dive).

## Before launch

- [ ] Web3Forms: set `site/.env`, send a test message.
- [ ] Pick analytics and add its script to `site/src/layouts/Layout.astro`.
- [x] Remove or finish the unlinked blog (`/blog`). Finished and linked in the header.
- [ ] Add a photo to the About section.
- [ ] UI/UX pass: mobile, contrast, speed (Lighthouse 90+).
- [ ] Connect the repo to Cloudflare Pages and set the domain.

## Report delivery (PIN-protected link, plan in `_research/2026-12-06-report-delivery-plan.md`)

- [x] Local first: report page `/r/<code>` with `noindex`, using hand-made data from the sample PDF.
- [ ] Next: get Dane's Excel file, then write the parser that fills the report page.
- [ ] Make the repo private before the first real report.
- [ ] Connect Cloudflare Pages, add the adapter, set up the Keystatic Cloud editor.
- [ ] Pages Function on `/r/*`: PIN form, signed cookie, rate limit.
- [ ] Video upload to R2 and playback on the report page.
- [ ] Fix wrong percentages in the public sample PDF (ask Dane).

## Open decisions

- [ ] Add-on: none for now.
- [ ] Refund or satisfaction policy: not promised.

## Later

- [ ] Real client references and quotes once they exist.
- [ ] Blog posts on how to read a basketball game.
