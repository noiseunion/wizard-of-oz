// Everything that changes from production to production lives here.
// Leave an ID as "" and that part of the site shows a "not posted yet" note.
window.SITE = {
  company: "Your Theater Company",
  show: "The Wizard of Oz",
  season: "Dates to be announced",
  venue: "Venue to be announced",

  // Shown on the home page, in order, as stops along the road.
  keyDates: [
    { label: "Auditions", when: "To be announced", note: "Everyone who wants a part needs to audition." },
    { label: "First rehearsal", when: "To be announced", note: "" },
    { label: "Tech week", when: "To be announced", note: "Required for all cast and crew." },
    { label: "Performances", when: "To be announced", note: "All performances are required." }
  ],

  // Short notices on the home page. Newest first. Example:
  // { date: "Jan 12", text: "Cast list is posted." }
  announcements: [],

  // Cast list: the long ID from the Google Sheet's address
  // (docs.google.com/spreadsheets/d/THIS_PART/edit).
  // The sheet needs a header row with Role and Name, and optionally Group.
  castSheetId: "13Y0HlTXEcxInCyKseoYs0u_yQ4siw8PawJVPqWWutec",
  castSheetTab: "", // tab name; leave "" to use the first tab

  // Schedule: the calendar ID from Google Calendar settings,
  // under "Integrate calendar". It usually looks like an email address.
  calendarId: "c_711134577cf726514110270d292d9e704ebab87f3a880ab5897eeb1b784d1651@group.calendar.google.com",
  timezone: "America/Chicago",

  // Rehearsal materials: one Drive folder per section. The ID is the last
  // part of the folder's address (drive.google.com/drive/folders/THIS_PART).
  materials: [
    { title: "Vocal practice tracks", blurb: "Practice tracks for each vocal line.", folderId: "" }, // folder is created, not yet shared: 1jFEdxr-O82_PE6tXy9x77kYhgy1kZMEh,
    { title: "Dance videos", blurb: "Choreography videos to practice with at home.", folderId: "" } /* folder is created, not yet shared: 1AjNk3wf2kk7AJuZ3fVuBq7xBN6JoJEN1 */,
    { title: "Show materials", blurb: "Forms, handouts and anything else the directors share.", folderId: "" } /* folder is created, not yet shared: 1X5itdp_19pvD1O3EhddEa0AIyRu79wKA */
  ],

  // Shown in the footer. Leave email "" to hide the line.
  contact: { name: "", email: "" }
};
