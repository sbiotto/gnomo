/* ==========================================================================
   El Gnomo — SHARED LAYOUT
   Common utilities, header (logo, menu, weather, cuckoo clock), footer and
   the band about the person in the shop. Texts live in content/site.js.
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var root = document.documentElement;
  var BASE = root.getAttribute("data-base") || "";

  /* ---------- Utilities -------------------------------------------------- */
  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function isPlaceholder(text) { return /\[[^\]]*\]/.test(String(text || "")); }
  /* Shows a shop detail: text inside [ ] becomes a visible placeholder */
  function field(text) {
    return escapeHtml(text).replace(/\[[^\]]*\]/g, function (part) { return '<span class="missing-field">' + part + "</span>"; });
  }
  function link(path) { return BASE + path; }
  function image(path) { return BASE + encodeURI(path); }

  var ICONS = {
    // logo: a gnome seen from the front (ochre hat, cream beard, pink nose)
    hat: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11.5 25.5C13.4 15.2 18.6 6.4 26.8 3.2c3.1-1.2 6.4-.2 7.6 2.2-3.2-.3-5.6 1.7-6.1 5 2.3 4.2 4.9 9.4 7 15.1z" fill="#E0A63A"/><path d="M28.3 10.4c-1.5 4.6-1.7 9.6-.9 15" stroke="#C8892A" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M10.6 24.6h26.8a2.7 2.7 0 0 1 0 5.4H10.6a2.7 2.7 0 0 1 0-5.4z" fill="#8A5A34"/><path d="M10.8 30.2c.2 9.2 6.2 15.4 13.2 15.4s13-6.2 13.2-15.4c-1.9 1.4-4 1.2-5.2-.2-1.5 1.8-4.1 1.9-5.6.4-1.5 1.6-4.2 1.6-5.6 0-1.6 1.5-4.1 1.4-5.6-.4-1.2 1.4-3.3 1.6-4.4.2z" fill="#F7F3E9" stroke="#C9A47A" stroke-width=".8" stroke-linejoin="round"/><path d="M18.6 37.5c1.5 1.4 3.4 2.1 5.4 2.1s3.9-.7 5.4-2.1" stroke="#D9CBB0" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="24" cy="32" r="3.6" fill="#D98C7A"/><circle cx="22.9" cy="30.9" r="1" fill="#F0B7A8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon-open"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" class="icon-close"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" class="button__arrow"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="13" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M7 3h12a2 2 0 0 1 2 2v11" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M12 10.5v6M12 7.2v.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    letter: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3.8 7l8.2 6 8.2-6" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>',
    landscape: '<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="1" y="1" width="46" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="35" cy="11" r="4" fill="currentColor"/><path d="M4 31l12-16 8 10 5-6 15 12z" fill="currentColor"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.5 4.1-2 1.4a11 11 0 0 0 6.3 6.3l1.4-2 4.1 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0c0 5-6.5 11.2-6.5 11.2z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><circle cx="12" cy="10.2" r="2.4" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.6V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v2.9h2.5V21z" fill="currentColor"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 3.5h2.7c.3 2.2 1.7 3.6 3.6 3.8v2.8a7 7 0 0 1-3.6-1.1v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 2 2.6z" fill="currentColor"/></svg>',
    mountains: '<svg viewBox="0 0 120 28" aria-hidden="true"><path d="M2 26 L26 8 L36 15 L52 2 L70 18 L80 11 L96 22 L104 17 L118 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
  };
  var WEATHER_ICONS = {
    "sun": '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#E0A63A"/><g stroke="#E0A63A" stroke-width="2" stroke-linecap="round"><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></g></svg>',
    "sun-clouds": '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="11" r="5" fill="#E0A63A"/><g stroke="#E0A63A" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.5M3.5 11H6M5.9 4.9l1.8 1.8M18.1 4.9l-1.8 1.8"/></g><path d="M10 26h14.5a5 5 0 0 0 .4-10 7 7 0 0 0-13.3 1.9A4.1 4.1 0 0 0 10 26z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    "clouds": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 25h16.5a5.5 5.5 0 0 0 .5-11 8 8 0 0 0-15.3 2.2A4.5 4.5 0 0 0 8 25z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    "snow": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 19h16.5a5 5 0 0 0 .4-10 7.5 7.5 0 0 0-14.4 2A4 4 0 0 0 8 19z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/><g fill="#294D3D"><circle cx="11" cy="24" r="1.3"/><circle cx="16" cy="27" r="1.3"/><circle cx="21" cy="24" r="1.3"/></g></svg>'
  };

  /* Image or graphic placeholder.
     photo: { src, alt, placeholder }  —  options: { className, loading, dark } */
  function media(photo, options) {
    options = options || {};
    if (photo && photo.src) {
      return '<img src="' + escapeHtml(image(photo.src)) + '" alt="' + escapeHtml(photo.alt || "") + '"' +
        (options.className ? ' class="' + options.className + '"' : "") +
        ' loading="' + (options.loading || "lazy") + '" decoding="async" width="550" height="413">';
    }
    var label = (photo && photo.placeholder) || "Foto da inserire";
    return '<div class="placeholder' + (options.dark ? " placeholder--dark" : "") + '" role="img" aria-label="Segnaposto: ' + escapeHtml(label) + '">' +
      ICONS.landscape + '<span class="placeholder__label">' + escapeHtml(label) + "</span></div>";
  }

  var longFormat = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });
  var shortFormat = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short" });
  var monthFormat = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric" });
  function parseDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function formatDate(iso, kind) {
    var d = parseDate(iso);
    if (kind === "short") return shortFormat.format(d).replace(".", "");
    if (kind === "month") { var m = monthFormat.format(d); return m.charAt(0).toUpperCase() + m.slice(1); }
    return longFormat.format(d);
  }

  G.util = { BASE: BASE, escapeHtml: escapeHtml, field: field, isPlaceholder: isPlaceholder, link: link, image: image, media: media, formatDate: formatDate, ICONS: ICONS };

  /* ---------- Header ----------------------------------------------------- */
  function header() {
    var page = document.body.getAttribute("data-page");
    var items = G.menu.map(function (v) {
      return '<li><a href="' + escapeHtml(link(v.href)) + '"' + (v.id === page ? ' aria-current="page"' : "") + ">" + escapeHtml(v.label) + "</a></li>";
    }).join("");
    var w = G.weather;

    return '' +
      '<a class="skip-link" href="#main-content">Vai al contenuto</a>' +
      '<header class="site-header">' +
        '<div class="container site-header__row">' +
          '<a class="logo" href="' + escapeHtml(BASE || "./") + '">' + ICONS.hat + '<span>' + escapeHtml(G.shop.name) + '</span><span class="visually-hidden">, torna alla homepage</span></a>' +
          '<nav class="site-nav" id="site-nav" aria-label="Menu principale"><ul class="site-nav__list">' + items + "</ul></nav>" +
          '<div class="site-header__tools">' +
            '<p class="weather" style="margin:0">' + (WEATHER_ICONS[w.icon] || WEATHER_ICONS["sun-clouds"]) +
              '<span class="weather__text">' +
                '<span class="weather__place"><span class="visually-hidden">Meteo: </span>' + escapeHtml(w.place) + ' <span class="weather__degrees">' + escapeHtml(w.temperature) + '°</span><span class="visually-hidden">, ' + escapeHtml(w.description) + "</span></span>" +
                '<span class="weather__note">' + escapeHtml(w.note) + "</span>" +
              "</span>" +
            "</p>" +
            '<div class="cuckoo">' +
              '<button class="cuckoo__clock" type="button" title="Fai suonare il cucù">' +
                '<span class="visually-hidden">Fai suonare il cucù</span>' + clockHouse() +
              "</button>" +
              '<span class="cuckoo__bubble" aria-hidden="true">Cucù!<small>Tocca per sentirlo</small></span>' +
              '<span class="visually-hidden" aria-live="polite" data-cuckoo-announce></span>' +
              '<button class="cuckoo__sound" type="button" aria-pressed="true" title="Suono del cucù: attivo">' +
                '<span class="visually-hidden">Suono del cucù</span>' +
                '<svg class="icon-muted" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
                '<svg class="icon-sound-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>' +
              "</button>" +
            "</div>" +
            '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' +
              ICONS.menu + ICONS.close + '<span class="visually-hidden">Menu</span>' +
            "</button>" +
          "</div>" +
        "</div>" +
      "</header>";
  }

  /* Black Forest cuckoo clock (SVG). The hands show local time; the centre
     of the dial is (24, 46), also used by cuckoo.js. */
  function clockHouse() {
    return '<svg class="clock-house" viewBox="0 0 48 92" aria-hidden="true">' +
      // chains and pine-cone weights (hanging below the house)
      '<g class="clock-house__weights">' +
        '<path d="M16.5 62v13M31.5 62v18" stroke="#E0C089" stroke-width=".9" stroke-dasharray="1.4 .7"/>' +
        '<g fill="#6B4325" stroke="#E6D7BA" stroke-width=".4"><ellipse cx="16.5" cy="79" rx="2.4" ry="4.3"/><ellipse cx="31.5" cy="84" rx="2.4" ry="4.3"/></g>' +
        '<path d="M14.6 77.5l3.8 1.6M14.4 80l4 1.4M29.6 82.5l3.8 1.6M29.4 85l4 1.4" stroke="#C9A47A" stroke-width=".5"/>' +
      '</g>' +
      // leaf-shaped pendulum
      '<g class="clock-house__pendulum"><path d="M24 62v15" stroke="#E0C089" stroke-width=".8"/><path d="M24 76.5c3 1.6 3.4 5 0 8.5-3.4-3.5-3-6.9 0-8.5z" fill="#D9A441" stroke="#8A5A34" stroke-width=".5"/></g>' +
      // chalet body
      '<path d="M9 27h30v33H9z" fill="#8A5A34" stroke="#E6D7BA" stroke-width=".8"/>' +
      '<path d="M12 30v27M36 30v27" stroke="#6B4325" stroke-width="1.2"/>' +
      // carved shelf at the base
      '<path d="M7 60h34l-2.5 3.2h-29z" fill="#6B4325" stroke="#E6D7BA" stroke-width=".6"/>' +
      '<path d="M12 63.2q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0" fill="none" stroke="#E6D7BA" stroke-width=".5"/>' +
      // pitched roof with wooden shingles
      '<path d="M1.5 30.5 24 12 46.5 30.5 43.5 31.5 24 15.6 4.5 31.5z" fill="#5A3920" stroke="#E6D7BA" stroke-width=".8" stroke-linejoin="round"/>' +
      '<path d="M7 27.5 24 14M41 27.5 24 14" stroke="#C9A47A" stroke-width=".5" stroke-dasharray="1.6 1.2"/>' +
      // carved leaf crest and a little bird on the ridge
      '<path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(24 12.5) rotate(-55)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(24 12.5) rotate(55)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -3.0 0 -6 Q-2.2 -3.0 0 0Z" transform="translate(24 12.5) rotate(-20)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -3.0 0 -6 Q-2.2 -3.0 0 0Z" transform="translate(24 12.5) rotate(20)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.4 -3.25 0 -6.5 Q-2.4 -3.25 0 0Z" transform="translate(24 12.5) rotate(0)" fill="#6E9A63" stroke="#E6D7BA" stroke-width=".35"/>' +
      '<path d="M22 6.2c0-1.4 1.2-2.4 2.6-2.4.7 0 1.2.2 1.6.6l1.8-.3-1.1 1.1v.6c0 1.3-1.1 2-2.6 2-.9 0-1.7-.3-2.3-1.6z" fill="#E6D7BA" stroke="#6B4325" stroke-width=".4"/>' +
      // little window with the bird behind the door
      '<rect x="19" y="28.5" width="10" height="8" rx="1" fill="#2A1A10" stroke="#E6D7BA" stroke-width=".6"/>' +
      '<g class="clock-house__bird">' +
        '<path d="M18.5 35.2c0-2.6 2-4.4 4.6-4.4 1.2 0 2.2.4 2.9 1.1l3.3-.6-2 2c.1.4.1.8.1 1.2 0 2.3-2 3.6-4.6 3.6-1.5 0-3-.5-4.3-2.9z" fill="#7A5232"/>' +
        '<path d="M29.3 31.3l3.4-.5-2.9 2z" fill="#E0A63A"/>' +
        '<circle cx="26.4" cy="32.9" r=".9" fill="#F7F3E9"/>' +
        '<path d="M19.6 35.4c1.3.8 3 .9 4.6.2" stroke="#E6D7BA" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="clock-house__door"><rect x="19" y="28.5" width="10" height="8" rx="1" fill="#A64032" stroke="#E6D7BA" stroke-width=".6"/><path d="M24 29.3v6.4" stroke="#7E2F25" stroke-width=".5"/><circle cx="27.4" cy="32.5" r=".6" fill="#F7F3E9"/></g>' +
      // sound waves on both sides of the window (visible while it calls)
      '<g class="clock-house__waves" fill="none" stroke="#FFFDF8" stroke-width="1.1" stroke-linecap="round"><path d="M16.4 29.6q-1.8 2.9 0 5.8M13.8 28.2q-2.8 4.3 0 8.6M31.6 29.6q1.8 2.9 0 5.8M34.2 28.2q2.8 4.3 0 8.6"/></g>' +
      // carved leaves on both sides of the dial
      '<path d="M0 0 Q2.4 -3.0 0 -6 Q-2.4 -3.0 0 0Z" transform="translate(13.5 52) rotate(-35)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(13 45) rotate(-70)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.4 -3.0 0 -6 Q-2.4 -3.0 0 0Z" transform="translate(34.5 52) rotate(35)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(35 45) rotate(70)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/>' +
      // dial with ticks and hands
      '<circle cx="24" cy="46" r="8.6" fill="#FFFDF8" stroke="#E0C089" stroke-width="1.1"/>' +
      '<path d="M24.00 38.80L24.00 40.40M27.60 39.76L27.15 40.54M30.24 42.40L29.46 42.85M31.20 46.00L29.60 46.00M30.24 49.60L29.46 49.15M27.60 52.24L27.15 51.46M24.00 53.20L24.00 51.60M20.40 52.24L20.85 51.46M17.76 49.60L18.54 49.15M16.80 46.00L18.40 46.00M17.76 42.40L18.54 42.85M20.40 39.76L20.85 40.54" stroke="#3A2A1C" stroke-width=".7" stroke-linecap="round"/>' +
      '<line class="clock-house__hour-hand" x1="24" y1="46" x2="24" y2="42" stroke="#2A1A10" stroke-width="1.4" stroke-linecap="round"/>' +
      '<line class="clock-house__minute-hand" x1="24" y1="46" x2="24" y2="40.2" stroke="#2A1A10" stroke-width=".9" stroke-linecap="round"/>' +
      '<circle cx="24" cy="46" r=".9" fill="#A64032"/>' +
      "</svg>";
  }

  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
      if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (toggle.getAttribute("aria-expanded") === "true" && !e.target.closest(".site-header")) setOpen(false);
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (mq) { if (mq.matches) setOpen(false); });
  }

  /* ---------- Footer ----------------------------------------------------- */
  function contact(c) {
    if (!isPlaceholder(c.value)) {
      if (c.type === "phone") return '<a href="tel:' + escapeHtml(c.value.replace(/[^\d+]/g, "")) + '">' + escapeHtml(c.value) + "</a>";
      if (c.type === "email") return '<a href="mailto:' + escapeHtml(c.value) + '">' + escapeHtml(c.value) + "</a>";
    }
    return field(c.value);
  }
  G.util.contact = contact;

  function footer() {
    var s = G.shop;
    return '' +
      '<footer class="site-footer">' +
        '<svg class="site-footer__mountains" viewBox="0 -96 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 64V30L70 8L110 16L190 -30L250 -6L300 -18L380 14L470 -10L560 -50L610 -36L660 -2L740 -24L800 -12L880 -46L930 -30L990 0L1070 -26L1130 -8L1240 -44L1300 -20L1370 4L1440 -8V64Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>' +
        '<div class="container">' +
          '<div class="site-footer__grid">' +
            '<div class="site-footer__brand"><a class="logo" href="' + escapeHtml(BASE || "./") + '">' + ICONS.hat + "<span>" + escapeHtml(s.name) + '</span><span class="visually-hidden">, torna alla homepage</span></a>' +
              '<p class="site-footer__tagline">' + escapeHtml(s.tagline) + "</p></div>" +
            '<div><h2>Indirizzo</h2><ul>' + s.address.map(function (line) { return "<li>" + field(line) + "</li>"; }).join("") + "</ul></div>" +
            '<div><h2>Orari</h2><ul class="site-footer__hours">' +
              s.hours.map(function (h) { return '<li><span class="site-footer__days">' + field(h.days) + "</span> " + field(h.times) + "</li>"; }).join("") +
              (s.hoursNote ? "<li>" + field(s.hoursNote) + "</li>" : "") +
            "</ul></div>" +
            '<div><h2>Contatti</h2><ul>' + s.contacts.map(function (c) { return "<li>" + escapeHtml(c.label) + ": " + contact(c) + "</li>"; }).join("") + "</ul>" +
              // social logos only, each with its name for screen-reader users
              '<ul class="site-footer__social">' + (G.social || []).filter(function (p) { return p.url && !isPlaceholder(p.name); }).map(function (p) {
                return '<li><a href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener" title="' + escapeHtml(p.label) + '">' + (ICONS[p.network] || "") +
                  '<span class="visually-hidden">' + escapeHtml(p.label) + " di " + escapeHtml(s.name) + " (si apre in una nuova scheda)</span></a></li>";
              }).join("") + "</ul>" +
            "</div>" +
          "</div>" +
          '<p class="site-footer__bottom">Proposta di sito per ' + escapeHtml(s.name) + " · mockup dimostrativo, i dati tra parentesi quadre sono da completare.</p>" +
        "</div>" +
      "</footer>";
  }

  /* ---------- Person in the shop ----------------------------------------- */
  function person(container) {
    var p = G.person;
    var extended = container.getAttribute("data-person") === "page";
    var paragraphs = (extended && p.extendedText ? p.extendedText : p.text).map(function (t) { return "<p>" + escapeHtml(t) + "</p>"; }).join("");
    var photoHtml = media(p.photo ? { src: p.photo, alt: p.photoAlt } : { placeholder: p.photoPlaceholder }, { dark: true });
    if (extended) {
      // The shop page: a portrait with a letter, not the green band of the homepage
      container.innerHTML = '' +
        '<div class="container owner__grid">' +
          '<figure class="owner__portrait"><div class="owner__photo">' + media(p.photo ? { src: p.photo, alt: p.photoAlt } : { placeholder: p.photoPlaceholder }) + "</div>" +
            '<figcaption class="owner__caption">' + escapeHtml(p.name) + "</figcaption></figure>" +
          '<div class="owner__letter">' +
            "<h3>" + escapeHtml(p.pageTitle || p.title) + "</h3>" +
            '<div class="owner__text">' + paragraphs + "</div>" +
          "</div>" +
        "</div>";
      return;
    }
    container.innerHTML = '' +
      '<div class="container person__grid">' +
        '<figure class="person__photo"><div class="person__frame">' + photoHtml + '</div><figcaption class="person__name">' + escapeHtml(p.name) + "</figcaption></figure>" +
        "<div>" +
          '<p class="eyebrow">' + escapeHtml(p.eyebrow) + "</p>" +
          "<h2>" + escapeHtml(p.title) + "</h2>" +
          '<div class="person__text">' + paragraphs + "</div>" +
          '<a class="button button--light" href="' + escapeHtml(link(p.cta.href)) + '">' + escapeHtml(p.cta.label) + ICONS.arrow + "</a>" +
        "</div>" +
      "</div>";
  }

  /* ---------- Info card (Find us page) ----------------------------------- */
  function infoCard(container) {
    var s = G.shop;
    function block(title, body) {
      return '<div class="info-card__block"><dt>' + title + "</dt><dd>" + body + "</dd></div>";
    }
    var hours = '<table class="hours-table"><caption class="visually-hidden">Orari di apertura</caption><tbody>' +
      s.hours.map(function (h) { return '<tr><th scope="row">' + field(h.days) + "</th><td>" + field(h.times) + "</td></tr>"; }).join("") +
      "</tbody></table>" + (s.hoursNote ? '<p style="margin-top:.5rem">' + field(s.hoursNote) + "</p>" : "");
    var closures = s.closures && s.closures.length
      ? "<ul>" + s.closures.map(function (c) { return "<li>" + field(c) + "</li>"; }).join("") + "</ul>"
      : "";
    container.innerHTML = '<dl class="info-card">' +
      block("Indirizzo", "<ul>" + s.address.map(function (line) { return "<li>" + field(line) + "</li>"; }).join("") + "</ul>") +
      block("Orari", hours) +
      (closures ? block("Chiusure straordinarie", closures) : "") +
      block("Contatti", "<ul>" + s.contacts.map(function (c) { return "<li>" + escapeHtml(c.label) + ": " + contact(c) + "</li>"; }).join("") + "</ul>") +
    "</dl>";
  }

  /* ---------- «Ti aspettiamo»: closing section of the inner pages --------
     A trail signpost with arrows pointing to the other menu pages */
  function farewell(container) {
    var page = document.body.getAttribute("data-page");
    var destinations = G.menu.filter(function (v) { return v.id !== page && v.id !== "home"; }).slice(0, 3);
    container.innerHTML = '' +
      '<div class="container"><div class="farewell__box">' +
        '<div class="farewell__text">' +
          '<p class="eyebrow">Ti aspettiamo</p>' +
          '<h2 id="farewell-title">Vieni a curiosare tra gli scaffali</h2>' +
          // «aperti tutti i giorni» follows the hours in GNOMO.shop: if they change, update this sentence
          "<p>Siamo in piazza a Caprile, aperti tutti i giorni. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>" +
        "</div>" +
        '<nav class="signpost" aria-label="Prossime tappe">' +
          '<span class="signpost__pole" aria-hidden="true"></span>' +
          destinations.map(function (v, i) {
            return '<a class="signpost__board' + (i % 2 ? " signpost__board--left" : "") + '" href="' + escapeHtml(link(v.href)) + '">' +
              "<span>" + escapeHtml(v.label) + "</span>" + (v.description ? "<small>" + escapeHtml(v.description) + "</small>" : "") + "</a>";
          }).join("") +
        "</nav>" +
      "</div></div>";
    container.setAttribute("aria-labelledby", "farewell-title");
  }

  /* ---------- Reviews (homepage) ----------------------------------------- */
  function reviews(container) {
    var r = G.reviews;
    if (!r || !r.url) { container.hidden = true; return; }
    container.innerHTML =
      '<a class="button" href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener">Leggi le recensioni' + ICONS.arrow + '<span class="visually-hidden"> su ' + escapeHtml(r.site) + " (si apre in una nuova scheda)</span></a>";
  }
  /* Average rating with stars (the fifth one is partly filled: 4.8 → 96%) */
  function rating(container) {
    var r = G.reviews;
    if (!r || !r.rating) { container.hidden = true; return; }
    var text = String(r.rating).replace(".", ",");
    container.className = "rating";
    container.innerHTML =
      '<span class="rating__number" aria-hidden="true">' + escapeHtml(text) + "</span>" +
      '<span class="rating__stars" style="--rating:' + Number(r.rating) + '" aria-hidden="true"></span>' +
      '<span class="rating__source" aria-hidden="true">su ' + escapeHtml(r.site) + "</span>" +
      '<span class="visually-hidden">Voto medio ' + escapeHtml(text) + " su 5 su " + escapeHtml(r.site) + "</span>";
  }

  /* ---------- Staff (The shop page) -------------------------------------- */
  function staff(container) {
    var list = G.staff || [];
    if (!list.length) { container.hidden = true; return; }
    container.innerHTML = '<ul class="staff__cards">' + list.map(function (p) {
      return '<li class="staff__card">' +
        '<div class="staff__photo">' + media(p.photo ? { src: p.photo, alt: p.name } : { placeholder: "Foto" }) + "</div>" +
        "<h3>" + field(p.name) + "</h3>" +
        '<p class="staff__role">' + field(p.role) + "</p>" +
        (p.text ? '<p class="staff__text">' + field(p.text) + "</p>" : "") +
      "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Contact list (homepage, instead of a form) ----------------
     Only phone and email, as two big buttons: here you act (call, write),
     in the footer you look up the details */
  /* subject (optional): becomes the email subject, for example the
     Latest arrivals photo someone is asking about */
  function contactList(container, subject) {
    var actions = {
      phone: { icon: ICONS.phone, label: "Chiama il negozio", href: function (v) { return "tel:" + v.replace(/[^\d+]/g, ""); } },
      email: { icon: ICONS.letter, label: "Scrivi un’email", href: function (v) { return "mailto:" + v + (typeof subject === "string" && subject ? "?subject=" + encodeURIComponent(subject) : ""); } }
    };
    container.innerHTML = '<ul class="contact-list">' + G.shop.contacts.map(function (c) {
      var a = actions[c.type] || { icon: ICONS.info, label: c.label, href: null };
      var real = a.href && !isPlaceholder(c.value);
      var inner = '<span class="contact-list__icon">' + a.icon + "</span>" +
        '<span class="contact-list__text"><span class="contact-list__label">' + escapeHtml(a.label) + "</span>" +
        '<span class="contact-list__value">' + field(c.value) + "</span></span>";
      return "<li>" + (real
        ? '<a class="contact-list__item" href="' + escapeHtml(a.href(c.value)) + '">' + inner + ICONS.arrow + "</a>"
        : '<span class="contact-list__item">' + inner + "</span>") + "</li>";
    }).join("") + "</ul>";
  }

  G.util.contactList = contactList;

  /* ---------- Social profiles (homepage banner) -------------------------- */
  function socialProfiles(container) {
    container.innerHTML = '<ul class="social__profiles">' + (G.social || []).map(function (p) {
      var real = p.url && !isPlaceholder(p.name);
      var inner = '<span class="social__icon">' + (ICONS[p.network] || "") + "</span>" +
        '<span class="social__details"><span class="social__network">' + escapeHtml(p.label) + "</span>" +
        '<span class="social__name">' + field(p.name) + "</span></span>";
      return "<li>" + (real
        ? '<a class="social__profile social__profile--' + escapeHtml(p.network) + '" href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener">' + inner + '<span class="visually-hidden"> (si apre in una nuova scheda)</span>' + ICONS.arrow + "</a>"
        : '<span class="social__profile social__profile--' + escapeHtml(p.network) + ' social__profile--missing">' + inner + "</span>") + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Map (Find us page) ----------------------------------------- */
  function map(container) {
    var m = G.map;
    if (!m) return;
    var q = encodeURIComponent(m.query);
    container.innerHTML = '' +
      '<div class="map__frame">' +
        '<iframe class="map__iframe" title="Mappa: ' + escapeHtml(G.shop.name) + ", " + escapeHtml(G.shop.address.join(", ")) + '"' +
          ' src="https://maps.google.com/maps?q=' + q + "&z=" + (m.zoom || 16) + '&output=embed"' +
          ' loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
      "</div>" +
      '<div class="map__actions">' +
        '<a class="button" href="https://www.google.com/maps/dir/?api=1&amp;destination=' + q + '" target="_blank" rel="noopener">Indicazioni stradali' + ICONS.arrow + "</a>" +
        '<a class="arrow-link" href="https://www.google.com/maps/search/?api=1&amp;query=' + q + '" target="_blank" rel="noopener">Apri in Google Maps</a>' +
      "</div>";
  }

  /* ---------- Start-up --------------------------------------------------- */
  document.querySelectorAll('[data-shop="info-card"]').forEach(infoCard);
  document.querySelectorAll('[data-shop="contacts"]').forEach(function (el) { contactList(el); });
  document.querySelectorAll('[data-social="profiles"]').forEach(socialProfiles);
  document.querySelectorAll("[data-map]").forEach(map);
  document.querySelectorAll("[data-staff]").forEach(staff);
  document.querySelectorAll("[data-farewell]").forEach(farewell);
  document.querySelectorAll("[data-reviews]").forEach(reviews);
  document.querySelectorAll("[data-rating]").forEach(rating);
  var headerSlot = document.getElementById("site-header");
  if (headerSlot) headerSlot.outerHTML = header();
  var footerSlot = document.getElementById("site-footer");
  if (footerSlot) footerSlot.outerHTML = footer();
  document.querySelectorAll("[data-person]").forEach(person);
  document.querySelectorAll("[data-icon]").forEach(function (el) {
    el.insertAdjacentHTML("beforeend", ICONS[el.getAttribute("data-icon")] || "");
  });
  setupMenu();
})();
