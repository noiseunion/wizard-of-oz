(function () {
  "use strict";
  var S = window.SITE || {};
  var PAGES = [
    ["index.html", "Home"],
    ["cast.html", "Cast list"],
    ["schedule.html", "Schedule"],
    ["materials.html", "Rehearsal materials"],
    ["about.html", "About the show"]
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      if (arguments[i]) node.appendChild(arguments[i]);
    }
    return node;
  }
  function byId(id) { return document.getElementById(id); }
  function fill(selector, text) {
    document.querySelectorAll(selector).forEach(function (n) { n.textContent = text; });
  }

  // ---- Header and footer, shared by every page ----
  function chrome() {
    var header = byId("site-header");
    if (header) {
      var nav = el("nav", { "aria-label": "Site" });
      PAGES.forEach(function (p) {
        var a = el("a", { href: p[0], text: p[1] });
        if (p[0] === here) a.setAttribute("aria-current", "page");
        nav.appendChild(a);
      });
      header.appendChild(el("div", { class: "bar" },
        el("a", { class: "brand", href: "index.html", text: S.show || "" }), nav));
      header.appendChild(el("div", { class: "gingham", "aria-hidden": "true" }));
    }
    var footer = byId("site-footer");
    if (footer) {
      var line = el("p", {});
      line.appendChild(S.companyUrl
        ? el("a", { href: S.companyUrl, text: S.company || "" })
        : document.createTextNode(S.company || ""));
      line.appendChild(document.createTextNode(" presents " + (S.show || "")));
      footer.appendChild(line);
      var c = S.contact || {};
      if (c.email) {
        var p = el("p", { text: "Questions? Contact " + (c.name ? c.name + " at " : "") });
        p.appendChild(el("a", { href: "mailto:" + c.email, text: c.email }));
        footer.appendChild(p);
      }
    }
    fill("[data-company]", S.company || "");
    fill("[data-season]", S.season || "");
    fill("[data-venue]", S.venue || "");
  }

  // ---- Home: the spiral start of the road ----
  function road() {
    var svg = byId("road");
    if (!svg) return;
    var cx = 200, cy = 200, a = 14, b = 48 / (2 * Math.PI), turns = 3;
    var d = "";
    for (var t = 0; t <= turns * 2 * Math.PI + 0.001; t += 0.08) {
      var r = a + b * t;
      d += (d ? "L" : "M") + (cx + r * Math.cos(t)).toFixed(1) + " " + (cy + r * Math.sin(t)).toFixed(1);
    }
    var endX = cx + a + b * turns * 2 * Math.PI;
    d += "L" + endX.toFixed(1) + " " + cy + "L" + endX.toFixed(1) + " 900";
    ["road-base", "road-joints"].forEach(function (cls) {
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      p.setAttribute("class", cls);
      svg.appendChild(p);
    });
  }

  // ---- Home: the holographic sheen follows the pointer ----
  function holo() {
    var hero = document.querySelector(".hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
      hero.classList.add("holo-live");
      hero.style.setProperty("--hx", x + "%");
      hero.style.setProperty("--hy", y + "%");
    });
    hero.addEventListener("pointerleave", function () { hero.classList.remove("holo-live"); });
  }

  // ---- Home: key dates, read from labelled calendar events ----
  var COLORS = { lavender: "1", sage: "2", grape: "3", flamingo: "4", banana: "5", tangerine: "6",
    peacock: "7", graphite: "8", blueberry: "9", basil: "10", tomato: "11" };

  function fmt(date, opts) {
    opts.timeZone = opts.timeZone || S.timezone || "America/Chicago";
    return new Intl.DateTimeFormat("en-US", opts).format(date);
  }
  var DAY = { weekday: "short", month: "short", day: "numeric" };
  var TIME = { hour: "numeric", minute: "2-digit" };

  function when(ev) {
    if (ev.start.date) { // all-day; Google's end date is the day after the last day
      var first = new Date(ev.start.date + "T12:00:00Z");
      var last = new Date(new Date(ev.end.date + "T12:00:00Z").getTime() - 864e5);
      var a = fmt(first, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
      var b = fmt(last, { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
      return a === b ? a : a + " to " + b;
    }
    var start = new Date(ev.start.dateTime), end = new Date(ev.end.dateTime);
    var sameDay = fmt(start, DAY) === fmt(end, DAY);
    return fmt(start, DAY) + ", " + fmt(start, TIME) + " to " +
      (sameDay ? "" : fmt(end, DAY) + ", ") + fmt(end, TIME);
  }

  function plain(html) {
    var doc = new DOMParser().parseFromString(String(html || "").replace(/<br\s*\/?>/gi, "\n"), "text/html");
    return (doc.body.textContent || "").trim();
  }

  function keyDates() {
    var section = byId("key-dates-section"), list = byId("key-dates");
    var colorId = COLORS[String(S.keyDateColor || "").toLowerCase()];
    if (!section || !list || !S.googleApiKey || !S.calendarId || !colorId) return;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var url = "https://www.googleapis.com/calendar/v3/calendars/" + encodeURIComponent(S.calendarId) +
      "/events?singleEvents=true&orderBy=startTime&maxResults=250" +
      "&timeMin=" + encodeURIComponent(today.toISOString()) +
      "&fields=" + encodeURIComponent("items(summary,description,location,start,end,colorId)") +
      "&key=" + encodeURIComponent(S.googleApiKey);
    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        var events = (data.items || []).filter(function (ev) {
          return ev.colorId === colorId && ev.start && ev.end;
        });
        if (!events.length) return; // nothing labelled: the section stays hidden
        events.forEach(function (ev) {
          var note = plain(ev.description);
          list.appendChild(el("li", {},
            el("h3", { text: ev.summary || "Untitled" }),
            el("p", { class: "when", text: when(ev) }),
            ev.location ? el("p", { class: "note", text: ev.location }) : null,
            note ? el("p", { class: "note", text: note }) : null));
        });
        section.hidden = false;
      })
      .catch(function (e) { if (window.console) console.warn("Key dates could not be loaded", e); });
  }

  // ---- Home: announcements, read from a Google Sheet ----
  function sheetCsv(id, tab) {
    var url = "https://docs.google.com/spreadsheets/d/" + encodeURIComponent(id) +
      "/gviz/tq?tqx=out:csv&headers=1" + (tab ? "&sheet=" + encodeURIComponent(tab) : "");
    return fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (text) {
        if (/^\s*</.test(text)) throw new Error("not shared");
        return parseCsv(text);
      });
  }

  function announcements() {
    var box = byId("announcements");
    if (!box || !S.announcementsSheetId) return;
    sheetCsv(S.announcementsSheetId, S.announcementsSheetTab).then(function (rows) {
      if (!rows.length) return;
      var head = rows[0].map(function (h) { return h.toLowerCase(); });
      var iDate = head.indexOf("date"), iText = head.indexOf("announcement");
      if (iText < 0) return;
      // New rows are added at the bottom of the sheet, so show the last first.
      var items = rows.slice(1).filter(function (r) { return r[iText]; }).reverse();
      if (!items.length) return; // nothing to announce: the section stays hidden
      var ul = el("ul", { class: "notices" });
      items.forEach(function (r) {
        ul.appendChild(el("li", {},
          iDate >= 0 && r[iDate] ? el("span", { class: "notice-date", text: r[iDate] }) : null,
          el("span", { text: r[iText] })));
      });
      box.appendChild(el("h2", { text: "Announcements" }));
      box.appendChild(ul);
      box.hidden = false;
    }).catch(function (e) { if (window.console) console.warn("Announcements could not be loaded", e); });
  }

  function note(text) { return el("p", { class: "empty", text: text }); }

  // ---- Cast list, read from a Google Sheet ----
  function parseCsv(text) {
    var rows = [], row = [], cell = "", quoted = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (quoted) {
        if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") { row.push(cell); cell = ""; }
      else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (ch !== "\r") cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.map(function (r) { return r.map(function (c) { return c.trim(); }); })
      .filter(function (r) { return r.some(Boolean); });
  }

  function renderCast(box, rows) {
    var head = rows[0].map(function (h) { return h.toLowerCase(); });
    var iRole = head.indexOf("role"), iName = head.indexOf("name"), iGroup = head.indexOf("group");
    var body = rows.slice(1);
    if (iRole < 0 || iName < 0) { iRole = 0; iName = 1; iGroup = -1; body = rows; }
    var groups = [], index = {};
    body.forEach(function (r) {
      if (!r[iName]) return; // a role with no name yet stays off the site
      var g = iGroup >= 0 ? (r[iGroup] || "") : "";
      if (!(g in index)) { index[g] = groups.length; groups.push({ name: g, rows: [] }); }
      groups[index[g]].rows.push(r);
    });
    if (!groups.length) { box.appendChild(note("The cast list hasn't been posted yet.")); return; }
    groups.forEach(function (g) {
      if (g.name) box.appendChild(el("h2", { text: g.name }));
      var dl = el("dl", { class: "cast" });
      g.rows.forEach(function (r) {
        dl.appendChild(el("div", {},
          el("dt", { text: r[iRole] || "" }),
          el("dd", { text: r[iName] || "" })));
      });
      box.appendChild(dl);
    });
  }

  function cast() {
    var box = byId("cast");
    if (!box) return;
    if (!S.castSheetId) {
      box.appendChild(note("The cast list hasn't been posted yet. Check back after auditions."));
      return;
    }
    var loading = note("Loading the cast list.");
    box.appendChild(loading);
    sheetCsv(S.castSheetId, S.castSheetTab)
      .then(function (rows) {
        loading.remove();
        if (rows.length) renderCast(box, rows);
        else box.appendChild(note("The cast list hasn't been posted yet."));
      })
      .catch(function () {
        loading.textContent = "The cast list couldn't be loaded. Try again in a minute. " +
          "Directors: check that the sheet is shared so anyone with the link can view.";
      });
  }

  // ---- Schedule, a Google Calendar ----
  function schedule() {
    var box = byId("calendar");
    if (!box) return;
    if (!S.calendarId) {
      box.appendChild(note("The schedule hasn't been posted yet."));
      return;
    }
    var mode = window.matchMedia("(max-width: 700px)").matches ? "AGENDA" : "MONTH";
    var frame = el("iframe", { title: "Rehearsal and show calendar", loading: "lazy" });
    var buttons = el("div", { class: "toggle", role: "group", "aria-label": "Calendar view" });
    function show(m) {
      mode = m;
      frame.src = "https://calendar.google.com/calendar/embed?src=" + encodeURIComponent(S.calendarId) +
        "&ctz=" + encodeURIComponent(S.timezone || "America/Chicago") +
        "&mode=" + m + "&showTitle=0&showPrint=0&showTabs=0&showCalendars=0";
      buttons.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.value === m));
      });
    }
    [["MONTH", "Month"], ["AGENDA", "List"]].forEach(function (o) {
      var b = el("button", { type: "button", value: o[0], text: o[1] });
      b.addEventListener("click", function () { show(o[0]); });
      buttons.appendChild(b);
    });
    box.appendChild(buttons);
    box.appendChild(frame);
    show(mode);
  }

  // ---- Rehearsal materials, Google Drive folders ----
  function materials() {
    var box = byId("materials");
    if (!box) return;
    (S.materials || []).forEach(function (m) {
      var section = el("section", {}, el("h2", { text: m.title }),
        m.blurb ? el("p", { text: m.blurb }) : null);
      if (m.folderId) {
        var id = encodeURIComponent(m.folderId);
        section.appendChild(el("iframe", {
          title: m.title, loading: "lazy", class: "folder",
          src: "https://drive.google.com/embeddedfolderview?id=" + id + "#list"
        }));
        section.appendChild(el("p", { class: "hint", text: "If the box above is empty, nothing has been posted here yet." }));
        section.appendChild(el("p", {}, el("a", {
          href: "https://drive.google.com/drive/folders/" + id,
          text: "Open " + m.title.toLowerCase() + " in Google Drive"
        })));
      } else {
        section.appendChild(note("Nothing posted here yet."));
      }
      box.appendChild(section);
    });
  }

  chrome(); road(); holo(); announcements(); keyDates(); cast(); schedule(); materials();
})();
