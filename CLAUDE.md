# Wizard of Oz production site

A cast, crew and family hub for a community theater production. Plain HTML,
CSS and JavaScript with no build step, hosted on GitHub Pages. Pushing to
`main` publishes the site.

- `js/config.js`: theater name, dates, announcements and the Google IDs.
  Most content requests are an edit to this file.
- `js/site.js`: builds the header and footer and loads the cast list
  (Google Sheet), schedule (Google Calendar) and materials (Drive folders).
- `css/site.css`: the look. Palette and fonts are variables at the top.
- `index.html`, `cast.html`, `schedule.html`, `materials.html`, `about.html`:
  page text. To add a page, copy one and add it to `PAGES` in `js/site.js`.

Directors post day-to-day content in Google, not here. Keep links relative;
the site is served from a subfolder. Do not use imagery from the 1939 film.
Preview with `python3 -m http.server` in this folder.
