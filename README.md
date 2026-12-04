# The Wizard of Oz: production site

A site for the cast, crew and families: cast list, schedule, rehearsal
materials and a summary of the show.

## Who updates what

| What | Who | How |
|------|-----|-----|
| Cast list | Directors | Edit the Google Sheet |
| Schedule | Directors | Add events to the Google Calendar |
| Rehearsal materials | Directors | Add files to the Drive folders |
| Key dates on the home page | Directors | Give a calendar event the key-date colour label |
| Announcements on the home page | Directors | Add a Google Doc to the Announcements folder |
| Welcome text, look | Site owner | Ask Claude |

## Connecting the Google pieces

Each one is a single line in `js/config.js`. Until it is filled in, that part
of the site shows a "not posted yet" note.

**Cast list.** Create a Google Sheet whose first row is `Role`, `Name` and,
if you want section headings, `Group` (for example Principals, Munchkins,
Crew). Share it as "Anyone with the link: Viewer". Copy the long ID from its
address (`docs.google.com/spreadsheets/d/THIS_PART/edit`) into `castSheetId`.

**Schedule.** Create a Google Calendar for the show. In its settings, turn on
"Make available to public", then copy the Calendar ID from "Integrate
calendar" into `calendarId`.

**Key dates.** The home page lists every upcoming calendar event that has
the colour named in `keyDateColor`, and hides the section when there are
none. It needs `googleApiKey`: a Google Cloud API key restricted to this
site's address and to the Google Calendar API.

**Rehearsal materials.** Create one Drive folder per section and share each
as "Anyone with the link: Viewer". Copy the ID from the folder's address
(`drive.google.com/drive/folders/THIS_PART`) into the matching `folderId`.

Practice tracks and scripts are licensed. If your licence limits them to the
company, share the folders with specific Google accounts instead; visitors
then sign in to Google to see the files.

## Editing with Claude

Open this folder in Claude Code and ask in plain words, for example "add an
announcement that the cast list is posted" or "the show dates are March 12 to
14 at the Historic Holmes Theatre". Then ask it to publish.

## Publishing

The site is served by GitHub Pages from the `main` branch. Pushing a commit
publishes it within a minute or two.

The styling uses Tailwind CSS. `css/site.css` is generated from
`src/site.css` by `npm run build`, and the generated file is committed, so
GitHub Pages needs no build of its own.
