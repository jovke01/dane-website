# Backlog

Living task list for Dane Analytics. Resume from the first unchecked item.

## Now

- [x] Fill `00-strategy.md` (goal, audience, positioning, offer).
- [x] Draft the landing page copy in `copy/2026-12-02-landing-page-copy.md`.
- [x] Move the approved copy into `site/src/content/landing.json` and `site.json`.
- [x] Delete sections the offer does not need (blog, add-on, references). Blog collection and `/blog` page still exist but are not linked.
- [ ] Fill every `[BRACKET]` in `landing.json` and `site.json`: years of experience, prices, currency, delivery times, reply time, email, phone, data policy, extra, video formats.
- [ ] Decide featured package (currently Player Profile).
- [ ] Replace `site/public/favicon.svg` and the text logo in `site/src/components/Logo.astro`.
- [ ] Fill the privacy policy in `site/src/pages/privacy-policy.astro` and have an expert check it.
- [ ] Write the anonymized sample report and decide how to offer it (download button, replaces references).

## Before launch

- [ ] Web3Forms: set `site/.env`, send a test message.
- [ ] Pick analytics and add its script to `site/src/layouts/Layout.astro`.
- [ ] Remove or finish the unlinked blog (`/blog`).
- [ ] Add a photo to the About section.
- [ ] UI/UX pass: mobile, contrast, speed (Lighthouse 90+).
- [ ] Connect the repo to Cloudflare Pages and set the domain.

## Report delivery (PIN-protected link, plan in `_research/2026-12-06-report-delivery-plan.md`)

- [ ] Confirm the GitHub repo is private (report data lands in git), or move reports to a private repo.
- [ ] Confirm Dane can run the Keystatic editor locally and push to git. If not, price a hosted editor.
- [ ] Connect the repo to Cloudflare Pages (GitHub Pages is staging only). Remove the `/dane-website` base on go-live.
- [ ] Add a `reports` Keystatic collection: header fields (client, opponent, date, score, video file, PDF file, PIN hash, expiry) plus a blocks list (text, stat grid, table, image, callout).
- [ ] Add the static page `/r/<slug>` and a `/r/<slug>/print` page. Reuse blog components and `UI-STYLE-GUIDE.md`. Add `noindex`.
- [ ] Pages Function on `/r/*`: PIN form, signed cookie, rate limit, serve prerendered HTML via `env.ASSETS.fetch`, stream zip from R2.
- [ ] Print CSS: page breaks, final counter values, color adjust, embedded Sora font, cover page.
- [ ] `new-delivery.sh`: print PDF with headless Chrome, build zip (PDF + MP4), upload to R2, generate slug and PIN, print email text.
- [ ] Decide: link expiry, one PIN per delivery or per client, second email for the PIN.

## Open decisions

- [ ] Add-on: none for now.
- [ ] Refund or satisfaction policy: not promised.

## Later

- [ ] Real client references and quotes once they exist.
- [ ] Blog posts on how to read a basketball game.
