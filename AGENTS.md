# Repository Guidance

## Run and Verify

- This dependency-free static site has no build, lint, or automated test commands. Serve it instead of opening `index.html` directly, because the app fetches JSON:
  ```bash
  python3 -m http.server 4173
  ```
  Open `http://localhost:4173`.
- After UI or controller changes, check initial rendering, technology filters, search including an empty result, responsive layout, external links, embedded videos, and newsletter feedback.

## Architecture

- `index.html` loads `js/app.js`; it fetches all three JSON collections, constructs `BlogController`, and hands rendering to `js/views/blogView.js`.
- `data/apis.json` is the technology registry: filters and display metadata are built from it. Add a technology there before using its `tech` key in `articles.json` or `videos.json`.
- Keep `escapeHtml()` on every data value interpolated into view HTML.

## Conventions

- Visible site copy and content data are Spanish. JSON IDs use lowercase kebab-case.
- Keep ES module imports relative with the `.js` extension. Reuse the CSS custom properties and existing class names in `styles.css`.
