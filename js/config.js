// Everything that changes from production to production lives here.
// Leave an ID as "" and that part of the site shows a "not posted yet" note.
window.SITE = {
  company: "The Historic Holmes Theatre",
  companyUrl: "https://www.dlccc.org/holmes-theatre/", // the footer logo links here
  companyLogo: "historic-holmes-theatre-white.svg", // white logo shown in the footer; "" shows the name as text
  show: "The Wizard of Oz",
  season: "March 4–7, 2027",
  venue: "The Historic Holmes Theatre",


  // Announcements on the home page: a Drive folder of Google Docs. Each
  // document is one announcement; its name is the headline. Newest first.
  // The section is hidden when the folder has no documents.
  // Needs googleApiKey below.
  announcementsFolderId: "1LVPbApNx1Mw__vRfbV23AQbc234EbcuS",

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

  // Credit shown in the footer. Leave name "" to hide it.
  builtBy: { name: "RWX Consulting", url: "https://rwx.services" },

  // Shown in the footer. Leave email "" to hide the line.
  contact: { name: "", email: "" }
};
