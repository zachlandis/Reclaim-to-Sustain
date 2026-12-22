# Reclaim to Sustain — website

Static GitHub Pages website for https://reclaimtosustain.com. No framework, package manager, build step, database or backend required.

## Deploy

For the website update ZIP: extract its contents into the existing publishing root, preserving relative paths and replacing matching files. Do not delete the current root or original Woodworks assets.

1. Back up the current GitHub repository or create a new branch.
2. Extract the website ZIP and copy its **contents** into the existing Pages publishing root (including the hidden `.nojekyll` file). Keep the repository's `.git` directory and GitHub settings. The ZIP already contains `index.html` at its root and the existing `CNAME`.
3. Commit and push to the branch configured in Settings → Pages. Keep the existing custom domain and HTTPS settings.
4. Check the homepage, service categories, a service page, the booking page and the original Woodworks/download paths on desktop and phone.
5. Submit https://reclaimtosustain.com/sitemap.xml in Google Search Console. Request indexing for priority pages. No ranking or indexing guarantees are made.

## Booking and forms

All service booking CTAs route through /book/. The only external Google Calendar booking URL is in book/index.html; edit that single link when changing calendars.

The central booking page is https://reclaimtosustain.com/book/ and its inquiry form is https://reclaimtosustain.com/book/#request. The service-specific inquiry links preselect the requested service.

The appointment schedule is presented as a free 20-minute discovery call by phone or Google Meet. Installation estimates are free, and detailed DIY consultation is paid and arranged separately. In Google Calendar, confirm that the single schedule has Google Meet conferencing enabled, requires a phone number, and asks for the desired call method, service, city/ZIP and project goals. Configure availability, minimum advance notice, buffer time and daily booking limits. The website does not control these settings.

The existing Web3Forms access key and endpoint are preserved. Submit a real test inquiry after deployment and verify receipt; no live inquiry was sent during development. Keep the original Woodworks forms and build plan downloads.

## Content and SEO

- Six service category pages and 60 service pages, ten local landing pages, service and area directories, an about page, booking page, privacy page and custom 404.
- 87 canonical indexable URLs across the main website and Woodworks; complete root sitemap and robots file.
- Every new sitemap page has unique headline/title/description, a branded 1200 × 630 social share image, relevant internal links, canonical URL and appropriate structured data.
- Mobile-first navigation, persistent mobile booking/call buttons, keyboard focus, reduced-motion preferences, local fonts, WebP landscaping imagery, HTML content readable without JavaScript.
- Service landing pages are static HTML so updates can be made directly. Related links, booking CTAs and nav/footer are baked into every page.
- Selected overlapping services share one page. Pergolas, greenhouses, large construction, and chicken coops (not yet confirmed) are not offered.
- Authentic illustrative photos are stored in `assets/photos/` and credited at /photo-credits/. None is represented as an RTS project. Photo-free branded social assets are stored in `assets/share/`; unused old concept images in `assets/services/` may remain in the repository but are no longer referenced.
- Existing Woodworks products and plan PDFs are retained; corrected outdated branding, sitemap and canonical metadata, and added a static free build-plan index.

## Launch checks

Automated local checks parsed all 92 HTML files, validated every JSON-LD script, checked internal page/asset links and anchors, verified sitemap entries against canonical metadata, and confirmed new share-image files exist. JavaScript syntax checks passed. A browser rendering test could not run because the execution environment lacked the actual Chromium browser binary; desktop/mobile visual testing, the live Calendar schedule, and real Web3Forms email delivery still need verification after publishing.

Check that every listed service and city reflects the current business offering. No invented project portfolio, client testimonials, unconfirmed pricing, rebate guarantees, or promises of results are included. Local service-area pages use relevant project considerations, not assertions of completed work in those locations.

The accompanying GBP service reference CSV is a manual publishing aid, not an official import format. In the Google Business Profile Services editor, add services and descriptions; use the UTM-tagged URLs in GBP updates, and the share images as appropriate.
