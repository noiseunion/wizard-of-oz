# Wizard of Oz production site: design

Date: 2026-12-04

## Intent

A single place where the cast, crew and families of a community theater
production of The Wizard of Oz find the cast list, schedules and rehearsal
materials. Modeled on the sections of the DLHS Frozen site
(sites.google.com/detlakes.k12.mn.us/dlfrozen).

The directors post day-to-day content themselves. Changes to the site itself
go through Claude.

## Goals

- Directors post the cast list, schedules and rehearsal materials without
  touching code, using Google tools they already know.
- Free hosting.
- The site owner changes text, pages and look by asking Claude.
- Reads well on a phone; most visitors will be parents and cast on phones.

## Non-goals

- Ticket sales or public marketing.
- Logins or accounts on the site.
- A content management system or admin screen.

## Anti-goals

- The site owner becoming the bottleneck for routine posts.
- Anything that needs a paid plan, a server or a build step to keep running.

## Approaches considered

1. **Custom static site that reads from Google Drive (chosen).** Directors
   post through a Google Sheet, a Google Calendar and a Drive folder; the site
   displays them. Site changes go through Claude. Chosen because directors can
   post on their own and the site can look better than Google Sites.
2. **Google Sites.** Directors can edit everything, but it looks generic,
   Claude cannot build or edit it, and it is all manual work.
3. **Custom site with all content written into the pages.** Simplest build,
   but every cast list or schedule change has to go through the site owner.

## Design

### Pages

| Page | Content | Who updates it, and how |
|------|---------|-------------------------|
| Home | Welcome, key dates (auditions, first rehearsal, show dates), announcements | Site owner, through Claude |
| Cast List | Roles and names | Directors, in a Google Sheet |
| Schedule | Rehearsal and show calendar | Directors, in a Google Calendar |
| Rehearsal Materials | Vocal practice tracks, dance videos, show materials | Directors, by adding files to Drive folders |
| About the Show | Show summary and character summaries | Site owner, through Claude |

The Frozen site's nine menu items collapse into these five: its two calendar
pages become Schedule, and its tracks, dance videos and show materials become
sections of Rehearsal Materials.

### How the Google pieces connect

- **Cast list:** the site fetches the sheet as CSV and draws its own table,
  so it matches the site's look. Columns: Role, Name, and an optional Group
  (for example Principals, Munchkins, Crew) used as section headings. Until a
  sheet is connected, the page says the cast list has not been posted yet.
- **Schedule:** the standard Google Calendar embed, agenda view by default on
  phones.
- **Rehearsal materials:** Google Drive's embedded folder view, one folder per
  section. A new file appears without any site change.
- All three need "anyone with the link can view" sharing (the calendar needs
  to be public).

### Settings

One file, `config.js`, holds everything that varies: theater name, show
dates, the sheet ID, calendar ID and folder IDs. Connecting a Google piece is
a one-line change. Sections with no ID show a "coming soon" note.

### Build and hosting

- Plain HTML, CSS and JavaScript. No framework and no build step, so any
  future Claude session can edit it directly.
- Hosted on GitHub Pages from a GitHub repository. Publishing a change is a
  push.
- Pages carry a "noindex" tag so search engines do not list the site. It is a
  hub for the company, not an advert.

### Look

Original artwork in an Oz palette: emerald green, yellow-brick gold, poppy
red. A yellow brick road motif leads down the home page. No imagery from the
1939 film, which is under copyright.

## Calls made by the builder (not decided by the site owner)

- GitHub Pages over Cloudflare Pages: both are free; GitHub needs one account
  instead of two.
- Five pages instead of the Frozen site's nine.
- No-index by default.
- Placeholder text for theater name, dates and welcome copy until supplied.

## Open point for the site owner

Practice tracks and scripts are licensed materials. "Anyone with the link"
sharing is unlisted but not private. If the licence requires limiting access
to the company, the materials folders can be shared with specific Google
accounts instead; visitors then sign in to Google to see them. The site works
either way.

## Needed from the site owner

- Theater company name, show dates and venue.
- A GitHub account to host under.
- Later: the Google Sheet, Calendar and Drive folders (or the builder
  documents how to create them).
