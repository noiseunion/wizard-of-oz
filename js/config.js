// Everything that changes from production to production lives here.
// Leave an ID as "" and that part of the site shows a "not posted yet" note.
window.SITE = {
  company: "The Historic Holmes Theatre",
  companyUrl: "https://www.dlccc.org/holmes-theatre/", // the footer links the company name here
  show: "The Wizard of Oz",
  season: "Dates to be announced",
  venue: "The Historic Holmes Theatre",


  // Announcements on the home page: a Google Sheet with a header row of
  // Date and Announcement. The newest row (the bottom one) shows first, and
  // the section is hidden when the sheet has no rows.
  announcementsSheetId: "1W1UgeVd4KppNczzc2YhtfxmKNzdyHK5aNgpsAvWPSkc",
  announcementsSheetTab: "", // tab name; leave "" to use the first tab

  // Cast list: the long ID from the Google Sheet's address
  // (docs.google.com/spreadsheets/d/THIS_PART/edit).
  // The sheet needs a header row with Role and Name, and optionally Group.
  castSheetId: "13Y0HlTXEcxInCyKseoYs0u_yQ4siw8PawJVPqWWutec",
  castSheetTab: "", // tab name; leave "" to use the first tab

  // Schedule: the calendar ID from Google Calendar settings,
  // under "Integrate calendar". It usually looks like an email address.
  calendarId: "3406ef9ae7a690c66418db1b57c91509f92fcb4da1713c7512ba22179dbf38c7@group.calendar.google.com",
  timezone: "America/Chicago",

  // Key dates on the home page come from the calendar: every upcoming event
  // with this colour label becomes a stop on the road. The section is hidden
  // when there are none. Use Google's colour name: Tomato, Flamingo,
  // Tangerine, Banana, Sage, Basil, Peacock, Blueberry, Lavender, Grape or
  // Graphite. Needs googleApiKey below.
  keyDateColor: "",

  // An event is also a key date if this tag appears anywhere in its title or
  // description. The tag itself is not shown on the site.
  keyDateTag: "#keydate",

  // A Google API key limited to this site's address and to the Calendar and
  // Drive APIs. It only reads what is already public.
  googleApiKey: "AIzaSyA97bXCIqhQwTrNktAXf8wgUWPqRnvBYHw",

  // Rehearsal materials: one Drive folder per section. The ID is the last
  // part of the folder's address (drive.google.com/drive/folders/THIS_PART).
  materials: [
    { title: "Vocal practice tracks", blurb: "Practice tracks for each vocal line.", folderId: "1jFEdxr-O82_PE6tXy9x77kYhgy1kZMEh" },
    { title: "Dance videos", blurb: "Choreography videos to practice with at home.", folderId: "1AjNk3wf2kk7AJuZ3fVuBq7xBN6JoJEN1" },
    { title: "Show materials", blurb: "Forms, handouts and anything else the directors share.", folderId: "1X5itdp_19pvD1O3EhddEa0AIyRu79wKA" }
  ],

  // Shown in the footer. Leave email "" to hide the line.
  contact: { name: "", email: "" }
};
