# Vayashkem Yaakov · וישכם יעקב

Website of the weekly Torah digest, live at https://vayashkem.com. Static site: no build step.

- `index.html`, `app.js`: the site. All interface text is in the `T` table in `app.js` (Hebrew, English, French, Portuguese, Italian, Spanish).
- `data/issues.json`: the list of issues, newest first.
- `data/text.json`: page text for search, normalized as in `norm()` in `app.js`.
- `data/read/`: large-type reading text, for issues that have it.
- `pages/`: page images and covers. `pdf/`: printable editions.

Run locally: `python3 -m http.server`, then open http://localhost:8000.

Contact: vayashkemyakov@gmail.com
