# Ayinampudi Sriya — Portfolio website

## Run locally
Unzip the entire folder and open `index.html` in a browser. No build, framework, CDN or installation needed. For a local HTTP server, from the extracted folder run `python -m http.server 8000` and visit `http://localhost:8000`.

## Deploy
Upload the entire folder (including `assets` and `projects`) to a static hosting provider such as Netlify Drop, GitHub Pages or any web host. The site uses relative paths and works in a subdirectory. No backend, analytics, cookies or contact form are required. The email and phone links use your device’s default applications. This package has not been deployed to a public URL.

## File structure
- `index.html`: home, filterable work, about, experience and contact.
- `projects/*.html`: seven independent case-study pages.
- `resume.html`: print-friendly profile; use the print action and select Save as PDF.
- `styles.css`: full responsive visual system.
- `app.js`: navigation, filters, image dialog, zoom and print actions.
- `assets/projects/<slug>/<filename>.webp`: locally hosted, captioned PDF-derived imagery.
- `assets/sriya-portfolio.pdf`: unchanged original portfolio.
- `projects.json`: project data reference; static HTML contains the rendered data, so update HTML too when changing metadata.
- `asset-manifest.json`: every image path, source page, crop, caption and dimensions.
- `AUDIT.md`: complete asset inventory, source limitations, links and review notes.

## Swap assets
Replace a WebP with your original image using the same path and filename, or update the `src`/`href` and dimensions in the relevant HTML page. Update `asset-manifest.json` to keep provenance accurate. The technical gallery fits images without cropping; the image viewer provides fit/actual-size and an original image link. Source portfolio sheets are included for context.

## Before public publishing
Confirm the internship duration discrepancy, software icon identifications, LinkedIn URL, current project status, and permission to publish employer/client work and contact details. The PDF links were preserved exactly but their permissions were not tested. The site does not assert sole authorship. The profile is derived from the portfolio, not a separately supplied CV. The styling is an interpretation of the reference site, whose exact CSS was unavailable.
