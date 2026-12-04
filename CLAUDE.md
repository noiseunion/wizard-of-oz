# Wizard of Oz production site

A cast, crew and family hub for a community theater production. Plain HTML
and JavaScript styled with Tailwind CSS, hosted on GitHub Pages. Pushing to
`main` publishes the site.

Styling is Tailwind v4. `css/site.css` is generated: never edit it by hand.
After changing `src/site.css` or any class name in the HTML or `js/site.js`,
run `npm run build` (after `npm install` on a fresh checkout) and commit the
regenerated `css/site.css` along with the change. GitHub Pages serves the
committed file; there is no build on the server.

- `js/config.js`: theater name, dates, announcements and the Google IDs.
  Most content requests are an edit to this file.
- `js/site.js`: builds the header and footer and loads the cast list
  (Google Sheet), schedule (Google Calendar) and materials (Drive folders).
- `src/site.css`: Tailwind source. Palette, fonts and spacing are in `@theme`;
  default text styles are in the base layer; the drawn and animated pieces
  (hero shimmer, road, logo shine, key-date road, gingham) are in the
  components layer. Layout and spacing are utility classes in the HTML and in
  the strings in `js/site.js`. Write class names out in full so Tailwind
  finds them.
- `index.html`, `cast.html`, `schedule.html`, `materials.html`, `about.html`:
  page text. To add a page, copy one and add it to `PAGES` in `js/site.js`.

Directors post day-to-day content in Google, not here. Keep links relative;
the site is served from a subfolder. Do not use imagery from the 1939 film.
Preview with `python3 -m http.server` in this folder.
