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
      var nav = el("nav", {
        id: "site-nav", "aria-label": "Site",
        class: "hidden w-full flex-col md:flex md:w-auto md:flex-row md:flex-wrap md:gap-x-5 md:gap-y-1"
      });
      PAGES.forEach(function (p) {
        var a = el("a", {
          href: p[0], text: p[1],
          class: "border-t border-white/15 py-3 text-white no-underline hover:text-gold focus-visible:outline-gold " +
            "aria-[current=page]:text-gold md:border-t-0 md:border-b-[3px] md:border-transparent md:py-1.5 " +
            "md:hover:border-white md:aria-[current=page]:border-gold"
        });
        if (p[0] === here) a.setAttribute("aria-current", "page");
        nav.appendChild(a);
      });
      // The menu button only shows on small screens; wider screens show the links.
      var toggle = el("button", {
        type: "button", "aria-controls": "site-nav", "aria-expanded": "false", "aria-label": "Menu",
        class: "group -mr-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] " +
          "text-white focus-visible:outline-gold md:hidden"
      });
      toggle.innerHTML =
        '<svg class="group-aria-expanded:hidden" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">' +
        '<path d="M3 6.5h20M3 13h20M3 19.5h20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
        '<svg class="hidden group-aria-expanded:block" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">' +
        '<path d="M5 5l16 16M21 5L5 21" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
        nav.classList.toggle("hidden", !open);
        nav.classList.toggle("flex", open);
      });
      header.appendChild(el("div", { class: "flex flex-wrap items-center gap-x-8 gap-y-2 px-gutter py-3.5 md:items-baseline" },
        el("a", {
          class: "mr-auto font-display text-[1.375rem] text-gold no-underline hover:text-white focus-visible:outline-gold md:mr-0",
          href: "index.html", text: S.show || ""
        }), toggle, nav));
      header.appendChild(el("div", { class: "gingham", "aria-hidden": "true" }));
    }
    var footer = byId("site-footer");
    if (footer) {
      var bar = el("div", { class: "bg-deep px-gutter py-8" });
      // The company's logo, linked to its site, turned white to sit on the dark
      // footer. Without a logo the company's name is shown as text instead.
      var row = el("div", { class: "flex flex-wrap items-center justify-between gap-x-8 gap-y-4" });
      if (S.companyLogo) {
        var logo = el("img", {
          src: S.companyLogo, alt: S.company || "", width: "399", height: "112",
          class: "-ml-[0.8rem] block h-auto w-[10rem] brightness-0 invert"
        });
        row.appendChild(S.companyUrl
          ? el("a", { href: S.companyUrl, class: "inline-block focus-visible:outline-gold" }, logo)
          : logo);
      } else {
        row.appendChild(S.companyUrl
          ? el("a", { href: S.companyUrl, text: S.company || "", class: "text-gold hover:text-white focus-visible:outline-gold" })
          : el("span", { text: S.company || "" }));
      }
      var credit = S.builtBy || {};
      if (credit.name) {
        var by = el("p", { class: "mt-0 max-w-none", text: "Website built by " });
        by.appendChild(credit.url
          ? el("a", { href: credit.url, text: credit.name, class: "text-gold hover:text-white focus-visible:outline-gold" })
          : document.createTextNode(credit.name));
        row.appendChild(by);
      }
      bar.appendChild(row);
      var c = S.contact || {};
      if (c.email) {
        var p = el("p", { class: "mt-4 max-w-none", text: "Questions? Contact " + (c.name ? c.name + " at " : "") });
        p.appendChild(el("a", { href: "mailto:" + c.email, text: c.email, class: "text-gold hover:text-white focus-visible:outline-gold" }));
        bar.appendChild(p);
      }
      footer.appendChild(bar);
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
    var tag = String(S.keyDateTag || "").toLowerCase();
    if (!section || !list || !S.googleApiKey || !S.calendarId || (!colorId && !tag)) return;
    // An event is a key date if it has the chosen colour, or if the tag
    // appears in its title or description.
    function isKey(ev) {
      if (colorId && ev.colorId === colorId) return true;
      return !!tag && ((ev.summary || "") + " " + plain(ev.description)).toLowerCase().indexOf(tag) >= 0;
    }
    function untag(text) {
      if (!tag) return text;
      var i = text.toLowerCase().indexOf(tag);
      return i < 0 ? text : (text.slice(0, i) + text.slice(i + tag.length)).replace(/[ \t]{2,}/g, " ").trim();
    }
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
          return ev.start && ev.end && isKey(ev);
        });
        if (!events.length) return; // nothing labelled: the section stays hidden
        events.forEach(function (ev) {
          var note = untag(plain(ev.description));
          list.appendChild(el("li", {},
            el("h3", { text: untag(ev.summary || "") || "Untitled" }),
            el("p", { class: "mt-0.5 text-[1.1875rem]", text: when(ev) }),
            ev.location ? el("p", { class: "mt-0.5 text-moss", text: ev.location }) : null,
            note ? el("p", { class: "mt-0.5 whitespace-pre-line text-moss", text: note }) : null));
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

  // Each Google Doc in the Announcements folder is one announcement: the
  // document's name is the headline and its contents are the body.
  function announcements() {
    var box = byId("announcements");
    if (!box || !S.announcementsFolderId || !S.googleApiKey) return;
    var key = "&key=" + encodeURIComponent(S.googleApiKey);
    var listUrl = "https://www.googleapis.com/drive/v3/files?orderBy=" + encodeURIComponent("createdTime desc") +
      "&pageSize=20&q=" + encodeURIComponent("'" + S.announcementsFolderId + "' in parents and trashed = false" +
        " and mimeType = 'application/vnd.google-apps.document'") +
      "&fields=" + encodeURIComponent("files(id,name,createdTime)") + key;
    fetch(listUrl)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) {
        return Promise.all((data.files || []).map(function (f) {
          return fetch("https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(f.id) +
            "/export?mimeType=" + encodeURIComponent("text/html") + key)
            .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
            .then(function (html) { return { file: f, body: docBody(html) }; })
            .catch(function () { return null; }); // skip a document that can't be read
        }));
      })
      .then(function (items) {
        items = items.filter(Boolean);
        if (!items.length) return; // nothing to announce: the section stays hidden
        var ul = el("ul", { class: "mt-5 max-w-measure" });
        items.forEach(function (it) {
          var li = el("li", { class: "mt-3 bg-white px-5 py-4" },
            el("p", { class: "mt-0 text-[0.9375rem] text-moss", text: fmt(new Date(it.file.createdTime), { month: "long", day: "numeric" }) }),
            el("h3", { class: "mt-0.5 font-display text-[1.25rem] font-normal text-emerald", text: it.file.name }));
          li.appendChild(it.body);
          ul.appendChild(li);
        });
        box.appendChild(el("h2", { text: "Announcements" }));
        box.appendChild(ul);
        box.hidden = false;
      })
      .catch(function (e) { if (window.console) console.warn("Announcements could not be loaded", e); });
  }

  // Google's export of a document is full of its own fonts, sizes and colours.
  // This rebuilds it from scratch, keeping only paragraphs, headings, lists,
  // links, bold and italic, so it takes on the site's look and can't carry
  // anything unsafe onto the page.
  function docBody(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var out = el("div", { class: "mt-2" });
    var BLOCK = {
      P: ["p", "mt-3 max-w-none"], LI: ["li", ""],
      UL: ["ul", "mt-3 list-disc pl-6"], OL: ["ol", "mt-3 list-decimal pl-6"],
      H1: ["h4", "mt-4 font-bold"], H2: ["h4", "mt-4 font-bold"], H3: ["h4", "mt-4 font-bold"],
      H4: ["h4", "mt-4 font-bold"], H5: ["h4", "mt-4 font-bold"], H6: ["h4", "mt-4 font-bold"]
    };
    function link(href) {
      try {
        var u = new URL(href, location.href);
        if (/(^|\.)google\.com$/.test(u.hostname) && u.pathname === "/url" && u.searchParams.get("q")) {
          u = new URL(u.searchParams.get("q"));
        }
        return /^(https?|mailto):$/.test(u.protocol) ? u.href : null;
      } catch (e) { return null; }
    }
    function walk(node, into) {
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) { into.appendChild(document.createTextNode(n.nodeValue)); return; }
        if (n.nodeType !== 1) return;
        var tag = n.tagName, target = into, made = null;
        if (tag === "STYLE" || tag === "SCRIPT" || tag === "IMG") return;
        if (tag === "BR") { into.appendChild(el("br", {})); return; }
        if (BLOCK[tag]) {
          made = el(BLOCK[tag][0], BLOCK[tag][1] ? { class: BLOCK[tag][1] } : {});
        } else if (tag === "A" && link(n.getAttribute("href") || "")) {
          made = el("a", { href: link(n.getAttribute("href")), target: "_blank", rel: "noopener" });
        }
        if (made) { target = made; }
        var style = (n.getAttribute("style") || "").toLowerCase();
        var bold = tag === "B" || tag === "STRONG" || /font-weight:\s*(bold|[6-9]00)/.test(style);
        var italic = tag === "I" || tag === "EM" || /font-style:\s*italic/.test(style);
        if (bold) { var s = el("strong", { class: "font-semibold" }); target.appendChild(s); target = s; }
        if (italic) { var i = el("em", {}); target.appendChild(i); target = i; }
        walk(n, target);
        // drop empty paragraphs, which Google uses for blank lines
        if (made && (made.textContent.trim() || made.querySelector("br"))) into.appendChild(made);
      });
    }
    walk(doc.body, out);
    if (out.firstElementChild) out.firstElementChild.classList.remove("mt-3");
    return out;
  }

  function note(text) {
    return el("p", { class: "mt-6 max-w-measure border-l-[6px] border-gold bg-white px-5 py-4", text: text });
  }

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
      var dl = el("dl", { class: "mt-4 max-w-[44rem]" });
      g.rows.forEach(function (r) {
        dl.appendChild(el("div", { class: "grid grid-cols-[minmax(8rem,2fr)_3fr] gap-4 border-b border-rule py-2.5" },
          el("dt", { class: "font-semibold", text: r[iRole] || "" }),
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
    var frame = el("iframe", {
      title: "Rehearsal and show calendar", loading: "lazy", class: "mt-4 block h-[42rem] w-full border-0 bg-white"
    });
    var buttons = el("div", { class: "mt-6 inline-flex", role: "group", "aria-label": "Calendar view" });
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
      var b = el("button", {
        type: "button", value: o[0], text: o[1],
        class: "cursor-pointer border-2 border-emerald bg-white px-[1.1rem] py-1.5 font-semibold text-ink " +
          "not-first:border-l-0 aria-pressed:bg-emerald aria-pressed:text-white"
      });
      b.addEventListener("click", function () { show(o[0]); });
      buttons.appendChild(b);
    });
    box.appendChild(buttons);
    box.appendChild(frame);
    show(mode);
  }

  // ---- Rehearsal materials, Google Drive folders ----
  function fileKind(mime) {
    if (mime === "application/vnd.google-apps.folder") return "Folder";
    if (mime === "application/vnd.google-apps.document") return "Google Doc";
    if (mime === "application/vnd.google-apps.spreadsheet") return "Google Sheet";
    if (mime === "application/vnd.google-apps.presentation") return "Google Slides";
    if (mime === "application/pdf") return "PDF";
    if (/^audio\//.test(mime)) return "Audio";
    if (/^video\//.test(mime)) return "Video";
    if (/^image\//.test(mime)) return "Image";
    return "File";
  }

  // With a Google key the site lists the files itself, so an empty folder can
  // say so. Without one, or if the listing fails, it falls back to Google's
  // own folder frame.
  function listFolder(folderId) {
    var url = "https://www.googleapis.com/drive/v3/files?orderBy=name&pageSize=200" +
      "&q=" + encodeURIComponent("'" + folderId + "' in parents and trashed = false") +
      "&fields=" + encodeURIComponent("files(id,name,mimeType,webViewLink)") +
      "&key=" + encodeURIComponent(S.googleApiKey);
    return fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (data) { return data.files || []; });
  }

  function folderFrame(m) {
    var wrap = el("div", {});
    wrap.appendChild(el("iframe", {
      title: m.title, loading: "lazy", class: "mt-4 block h-[22rem] w-full border-0 bg-white",
      src: "https://drive.google.com/embeddedfolderview?id=" + encodeURIComponent(m.folderId) + "#list"
    }));
    wrap.appendChild(el("p", { class: "text-[0.9375rem] text-moss", text: "If the box above is empty, nothing has been posted here yet." }));
    return wrap;
  }

  function fileList(files) {
    var ul = el("ul", { class: "mt-4 max-w-[44rem] bg-white" });
    files.forEach(function (f) {
      ul.appendChild(el("li", { class: "border-b border-rule last:border-b-0" },
        el("a", {
          href: f.webViewLink, target: "_blank", rel: "noopener",
          class: "flex items-baseline justify-between gap-4 px-4 py-3 text-ink no-underline hover:bg-mist hover:text-ink"
        },
          el("span", { class: "font-semibold text-emerald underline underline-offset-[0.15em]", text: f.name }),
          el("span", { class: "shrink-0 text-[0.9375rem] text-moss", text: fileKind(f.mimeType) }))));
    });
    return ul;
  }

  function materials() {
    var box = byId("materials");
    if (!box) return;
    (S.materials || []).forEach(function (m) {
      var section = el("section", {}, el("h2", { text: m.title }),
        m.blurb ? el("p", { text: m.blurb }) : null);
      box.appendChild(section);
      if (!m.folderId) { section.appendChild(note("Nothing posted here yet.")); return; }
      var driveLink = el("p", {}, el("a", {
        href: "https://drive.google.com/drive/folders/" + encodeURIComponent(m.folderId),
        text: "Open " + m.title.toLowerCase() + " in Google Drive"
      }));
      if (!S.googleApiKey) { section.appendChild(folderFrame(m)); section.appendChild(driveLink); return; }
      var loading = el("p", { class: "text-moss", text: "Loading." });
      section.appendChild(loading);
      listFolder(m.folderId).then(function (files) {
        loading.remove();
        if (!files.length) { section.appendChild(note("Nothing posted here yet.")); return; }
        section.appendChild(fileList(files));
        section.appendChild(driveLink);
      }).catch(function () {
        loading.remove();
        section.appendChild(folderFrame(m));
        section.appendChild(driveLink);
      });
    });
  }

  chrome(); road(); holo(); announcements(); keyDates(); cast(); schedule(); materials();
})();
