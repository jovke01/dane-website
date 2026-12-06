# Report delivery: PIN-protected link + video

Status: brainstorm, nothing built. Goal: keep complexity minimal.

## Problem

Dane (the analyst) finishes a report and a video for a club or player. He needs to send them one link by email. Only the person with the PIN may open it. The PIN arrives in the same email (or a second message).

Current strategy file says the site has no "login, app or dashboard". A PIN page for delivery is fine as long as marketing copy does not mention it as a feature.

## Requirements

- One link per delivery, unguessable.
- PIN gate before the report and video load.
- Report shown as an HTML page, with the video playing on the same page.
- One button downloads a zip with the PDF report and the MP4 video.
- Dane can create a delivery in under 5 minutes, without code changes.
- Cheap or free at 1 to 20 deliveries per month.
- Works on a phone (clubs and coaches open email on mobile).

## Non-goals (for now)

- Client accounts, passwords, dashboards.
- Payments, analytics per viewer, comments.
- Strong DRM. A PIN stops accidental sharing, not a determined leak.

## Options

### A. Static page, client-side encrypted (no backend)

Build the delivery as a static page and encrypt it with the PIN (StatiCrypt style: AES-GCM, key derived from PIN). Host anywhere static.

- Good: zero servers, zero cost, fits the current Astro static site.
- Bad: the encrypted file is public. A short numeric PIN can be brute-forced offline if someone finds the URL. Mitigate with a long random slug plus a 6+ character PIN.
- Bad: large video cannot sit inside the encrypted blob. Video must live elsewhere (see Video).

### B. Cloudflare Pages Function + R2 storage (small server check)

Files live in a private R2 bucket. A Pages Function checks the PIN and streams files.

- `GET /r/<slug>`: shows the PIN form.
- `POST /r/<slug>`: compares the PIN hash from `meta.json`. On success sets a signed, HttpOnly cookie scoped to that slug.
- `GET /r/<slug>/report` and `/video`: check the cookie, stream from R2 (support HTTP Range so video seeks).
- Rate limit: 5 wrong tries, then lock for 15 minutes (KV counter or a Cloudflare rate limit rule).
- Good: real server-side protection, big video works, PIN can be short.
- Bad: needs a Cloudflare account setup, a Function, and a bucket. About 100 lines of code.
- Fits the plan: strategy already names Cloudflare Pages as hosting.

### C. Cloudflare Access one-time PIN (no code)

Put `/r/*` behind Cloudflare Access. The client enters their email. Cloudflare emails them a one-time PIN.

- Good: no code, PIN is sent by Cloudflare, free up to 50 users.
- Bad: Dane must add each client email in the dashboard per delivery. The PIN is not "sent by Dane along with the link". Client sees a Cloudflare login screen.
- Good fit only if clients are repeat and few.

### D. Third-party tools (no hosting)

Report as a PDF in Google Drive or Notion. Video on Vimeo with password.

- Good: nothing to build.
- Bad: two links, two passwords, looks unprofessional, no single branded page.

## Video hosting

| Choice | Cost | Protection | Notes |
|---|---|---|---|
| MP4 in R2, served by Function (with B) | Storage only, no egress fee | Behind PIN | Simplest with B. Needs MP4 H.264, keep under about 500 MB |
| Cloudflare Stream | About 5 USD per 1000 minutes stored | Signed URLs | Adaptive quality, better on bad mobile networks. Extra moving part |
| Vimeo or YouTube unlisted, embedded in the page | Free to low | Link only | With A, put the embed URL inside the encrypted payload. Anyone who gets the embed URL skips the PIN |

## Recommendation

Start with **B** (Pages Function + R2, MP4 served from R2). It is the smallest design that gives a real PIN check and handles video. Use Stream later only if mobile playback is a problem.

Fallback if Dane wants zero backend this week: **A** with the video as an unlisted embed. Accept the weaker protection.

## Delivery flow (option B)

1. Dane finishes `report.html` (self-contained, or with its assets in a folder), `report.pdf` and `video.mp4`.
2. Dane runs one command: `./new-delivery.sh <client-name> report.html report.pdf video.mp4`.
3. Script generates a random slug (about 12 characters) and a 6-digit PIN.
4. Script builds `<client-name>.zip` (PDF + MP4) on Dane's machine. Script uploads the HTML, MP4, zip and `meta.json` (`{ client, pinHash, createdAt, expiresAt }`) to R2. The Function never zips on the fly: Workers have tight CPU limits and the MP4 is large.
5. Script prints a ready email text with the link and PIN.
6. Dane pastes it into his email. Link and PIN can go in two separate emails for a little more safety.
7. Client opens the link, enters the PIN, reads the HTML report, plays the video, and can download the zip.

Delivery page: reuse site layout and tokens from `UI-STYLE-GUIDE.md`. Add `noindex` and `Disallow: /r/` in robots. Branded header, PIN form, the HTML report, video player, "Download PDF + video (zip)" button. Zip file size shown on the button.

HTML report options: (1) store the report as a standalone HTML file in R2 and serve it inside the delivery page via iframe or fetch, or (2) author it as Markdoc/Astro content and build it into the site. Option 1 keeps delivery separate from site deploys, so no rebuild per client. Prefer 1.

## Decisions to make

- Report format: decided. HTML page to read, plus PDF and MP4 in a zip.
- How does Dane produce the HTML report and the PDF from one source (print stylesheet, headless Chrome "print to PDF")?
- Expiry: links live 30 days, 90 days, or forever?
- One PIN per delivery, or one per client reused?
- Video download: decided. Client can download it (inside the zip).
- Is a second email for the PIN worth the friction?
- Hosting: production will be Cloudflare Pages. GitHub Pages (`site` and `base` in `site/astro.config.mjs`) is staging only. Option B cannot run on GitHub Pages, so test delivery on a Cloudflare preview deploy. When going live, remove the `/dane-website` base.

## Next steps

- [x] Hosting: Cloudflare Pages in production, GitHub Pages is staging only.
- [ ] Connect repo to Cloudflare Pages (preview deploy) so the Function can be tested.
- [ ] Answer the decisions above.
- [ ] Spike: Pages Function with PIN form, cookie, and R2 stream for one test delivery.
- [ ] Decide the HTML report template and the HTML-to-PDF step.
- [ ] Write `new-delivery.sh` (follow the clean shell rules).
- [ ] Style the delivery page per `UI-STYLE-GUIDE.md`.
- [ ] Add a line to `01-backlog.md` once the plan is approved.

## Chosen direction (update)

Use Keystatic as the report editor. Each report is an entry in a `reports` collection (fixed header fields plus a blocks list for the body). Astro prerenders each entry to a static page at `/r/<slug>`. A Cloudflare Pages Function on `/r/*` gates the page behind the PIN and serves it with `env.ASSETS.fetch`. R2 holds only the MP4, PDF and zip, never git.

Flow: Dane fills the schema in Keystatic locally, pushes, Cloudflare builds. `new-delivery.sh` prints the PDF from `/r/<slug>/print`, zips PDF and MP4, uploads to R2, and prints the email text with link and PIN.

Catches: Keystatic runs only in `astro dev` (needs a local setup or a hosted editor); client data lands in git (repo must be private); one rebuild per delivery (about 1 to 2 minutes). This replaces the Markdoc-file idea and option A.

Tasks live in `01-backlog.md`, section "Report delivery".
