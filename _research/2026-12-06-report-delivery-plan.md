# Report delivery: upload a PDF, get a PIN-protected page

Status: planned, nothing built.

## Goal

Dane makes a PDF report and a video by hand. The client gets one link and a PIN. The link shows the report as a web page, plays the video, and offers both files for download.

## Flow

1. Dane opens the editor on the live site and logs in with Keystatic Cloud.
2. Dane enters client, opponent, game date and PIN, uploads the Excel file and the PDF, and names the video.
3. Save commits to GitHub. Cloudflare Pages builds the site.
4. A build step reads the Excel file and creates the page at `/r/<code>`.
5. Dane checks the page, then emails the link and PIN.
6. The client enters the PIN, reads the page, watches the video and downloads the files.

No local setup for Dane, no script to run, no print step. Dane's PDF is the downloadable PDF.

## PDF to HTML

The page has the same content and order as the PDF, in the site design (`UI-STYLE-GUIDE.md`). It is not a visual copy.

Decided: Dane has an Excel file and a PDF. The build reads the Excel file. The PDF is only the download.

Assume the layout changes between reports.

The sample report (`site/public/report/sample-match-report.pdf`, 10 pages) holds, per team:

- Player box score tables and a per-quarter table.
- Shots by position and by value, with a shot map.
- Shots by play type, and a notes heading.
- Bar charts and a donut chart.

Approach: walk the Excel sheets in order and find each table by its title and header row, never by cell position. Show every table found. Draw charts and the shot map only for tables with known headers; show the rest as plain tables. The build warns about content it cannot read, so Dane checks the page against the PDF before sending.

Copy and paste into the editor was rejected: tables lose their structure and charts are lost.

## Keystatic Cloud

- Editors need no GitHub account.
- Free for up to 3 users per team.
- The project connects to a GitHub repository. Uploaded files appear to be stored there (the docs do not say so directly).
- The live editor needs server routes, so the site needs the Cloudflare adapter. Not tested.

Source: https://keystatic.com/docs/cloud

## Hosting and protection

- Production is Cloudflare Pages. GitHub Pages is staging only and cannot gate pages.
- A Pages Function on `/r/*` shows the PIN form, sets a signed cookie, limits wrong tries and serves the page and files.
- Reports are `noindex`.
- The repository must be private before the first real report. It is public today.
- The PIN stops accidental sharing, not a determined leak.

## Video

GitHub rejects files over 100 MB, so the video does not go into git. Options:

| Option | Dane's work | Note |
|---|---|---|
| Upload to R2, enter the file name | Second upload in the Cloudflare dashboard | Behind the PIN, downloadable |
| Paste a private video link (Vimeo or similar) | Paste one link | Link works without the PIN, download depends on the service |

Decided: Dane uploads the video separately, to R2.

## Decisions

- Links expire after 7 days. The PIN Function enforces this.

## Open questions

- Send a real Excel file that matches the sample PDF.
- One PIN per report (assumed) or per client?
- PIN in the same email (assumed) or a second one?

## Build order

1. Local report page with hand-made data from the sample PDF.
2. Excel parser, once Dane sends the file. This is still the biggest risk.
3. Private repo, Cloudflare Pages and adapter, Keystatic Cloud editor.
4. PIN Function and video from R2.
