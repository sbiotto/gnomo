/* ==========================================================================
   El Gnomo — LATEST ARRIVALS and LIGHTBOX
   The same component serves the homepage ([data-arrivals="showcase"], the 4
   most recent posts, view only) and the Latest arrivals page
   ([data-arrivals="board"], all of them, grouped by month: here the photos
   open in the lightbox).
   The data lives in content/arrivals.js.
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var U = G.util;
  var escapeHtml = U.escapeHtml;

  var arrivals = (G.arrivals || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  G.findArrival = function (id) {
    for (var i = 0; i < arrivals.length; i++) if (arrivals[i].id === id) return arrivals[i];
    return null;
  };

  /* ---------- Tile ------------------------------------------------------- */
  function tile(a, index, clickable) {
    var n = a.photos.length;
    var title = a.caption || "Ultimo arrivo";
    var label = "Apri la pubblicazione del " + U.formatDate(a.date) + ": " + title + ", " + n + " foto";
    var opening = clickable
      ? '<button class="arrival" type="button" data-arrival="' + escapeHtml(a.id) + '" aria-haspopup="dialog" aria-label="' + escapeHtml(label) + '">'
      : '<div class="arrival">';
    return "<li>" + opening +
      U.media(a.photos[0], { loading: index < 2 ? "eager" : "lazy" }) +
      '<span class="arrival__date">' + escapeHtml(U.formatDate(a.date, "short")) + "</span>" +
      '<span class="arrival__info">' +
        (a.caption ? '<span class="arrival__caption">' + escapeHtml(a.caption) + "</span>" : "") +
        (n > 1 ? '<span class="arrival__count" data-n="' + n + '">' + U.ICONS.photos + "<span>" + n + " foto</span></span>" : "") +
      "</span>" +
    (clickable ? "</button>" : "</div>") + "</li>";
  }

  document.querySelectorAll('[data-arrivals="showcase"]').forEach(function (el) {
    el.innerHTML = '<ul class="arrivals-showcase">' + arrivals.slice(0, 4).map(function (a, i) { return tile(a, i, false); }).join("") + "</ul>";
  });

  document.querySelectorAll('[data-arrivals="board"]').forEach(function (el) {
    var groups = [];
    arrivals.forEach(function (a) {
      var month = a.date.slice(0, 7);
      var last = groups[groups.length - 1];
      if (!last || last.month !== month) groups.push(last = { month: month, items: [] });
      last.items.push(a);
    });
    var count = 0;
    el.innerHTML = groups.map(function (g) {
      return '<section class="board__month" aria-labelledby="month-' + g.month + '">' +
        '<h2 class="board__month-title" id="month-' + g.month + '">' + escapeHtml(U.formatDate(g.month + "-01", "month")) + "</h2>" +
        '<ul class="board__grid">' + g.items.map(function (a) { return tile(a, count++, true); }).join("") + "</ul>" +
      "</section>";
    }).join("");
  });

  /* ---------- Lightbox (only on the Latest arrivals page) ---------------- */
  if (!document.querySelector('[data-arrivals="board"]')) return;

  var dialog = document.createElement("dialog");
  dialog.className = "dialog-window lightbox";
  dialog.setAttribute("aria-labelledby", "lightbox-title");
  dialog.innerHTML = '' +
    '<div class="lightbox__body">' +
      '<div class="lightbox__header">' +
        '<div><h2 class="lightbox__title" id="lightbox-title"></h2><span class="lightbox__date"></span></div>' +
        '<button class="dialog-window__close" type="button" data-close>' + U.ICONS.close.replace('class="icon-close"', "") + '<span class="visually-hidden">Chiudi</span></button>' +
      "</div>" +
      '<div class="lightbox__stage">' +
        '<div class="lightbox__media"></div>' +
        '<button class="lightbox__arrow lightbox__arrow--prev" type="button">' + U.ICONS.left + '<span class="visually-hidden">Foto precedente</span></button>' +
        '<button class="lightbox__arrow lightbox__arrow--next" type="button">' + U.ICONS.right + '<span class="visually-hidden">Foto successiva</span></button>' +
      "</div>" +
      '<div class="lightbox__footer">' +
        '<div class="lightbox__details"><span class="lightbox__counter" aria-live="polite"></span></div>' +
        '<button class="button lightbox__ask" type="button" aria-expanded="false" aria-controls="lightbox-contacts">Chiedi informazioni' + U.ICONS.arrow + "</button>" +
        // The shop's phone and email, without leaving the page
        '<div class="lightbox__contacts" id="lightbox-contacts" hidden>' +
          '<p class="lightbox__contacts-text">Chiama o scrivi al negozio: nell’email trovi già il riferimento a questa foto.</p>' +
          '<div class="lightbox__contact-list"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.appendChild(dialog);

  var el = {
    title: dialog.querySelector(".lightbox__title"),
    date: dialog.querySelector(".lightbox__date"),
    media: dialog.querySelector(".lightbox__media"),
    prev: dialog.querySelector(".lightbox__arrow--prev"),
    next: dialog.querySelector(".lightbox__arrow--next"),
    counter: dialog.querySelector(".lightbox__counter"),
    ask: dialog.querySelector(".lightbox__ask"),
    contacts: dialog.querySelector(".lightbox__contacts"),
    contactList: dialog.querySelector(".lightbox__contact-list")
  };
  var state = { arrival: null, index: 0, trigger: null };

  function show(index) {
    var a = state.arrival;
    var n = a.photos.length;
    state.index = Math.max(0, Math.min(index, n - 1));
    var photo = a.photos[state.index];
    el.media.innerHTML = U.media(photo, { loading: "eager" });
    el.counter.textContent = "Foto " + (state.index + 1) + " di " + n;
    var multiple = n > 1;
    el.prev.hidden = el.next.hidden = !multiple;
    el.prev.disabled = state.index === 0;
    el.next.disabled = state.index === n - 1;
    el.prev.style.opacity = el.prev.disabled ? 0.4 : "";
    el.next.style.opacity = el.next.disabled ? 0.4 : "";
    // the email subject mentions the post and the photo being viewed
    U.contactList(el.contactList, "Informazioni: " + (a.caption || "ultimo arrivo") + " (pubblicato il " + U.formatDate(a.date) + (n > 1 ? ", foto " + (state.index + 1) : "") + ")");
  }

  function open(id, trigger) {
    var a = G.findArrival(id);
    if (!a) return;
    state.arrival = a;
    state.trigger = trigger || null;
    el.title.textContent = a.caption || "Ultimo arrivo";
    el.date.textContent = "Pubblicato il " + U.formatDate(a.date);
    showContacts(false);
    show(0);
    document.documentElement.classList.add("scroll-locked");
    dialog.showModal();
  }

  // Tidies up after closing (called both by close() and by the «close»
  // event, which the browser also sends when Esc is pressed)
  function afterClose() {
    if (!state.arrival) return;
    state.arrival = null;
    document.documentElement.classList.remove("scroll-locked");
    if (state.trigger) state.trigger.focus({ preventScroll: true });
    el.media.innerHTML = "";
  }
  function close() {
    if (dialog.open) dialog.close();
    afterClose();
  }
  // The «close» event arrives a moment later: if in the meantime the lightbox
  // has been reopened on another post, it must not be reset
  dialog.addEventListener("close", function () { if (!dialog.open) afterClose(); });

  // Closing: X, Esc (handled by the browser) and click on the backdrop
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog || e.target.closest("[data-close]")) close();
  });
  function showContacts(visible) {
    el.contacts.hidden = !visible;
    el.ask.setAttribute("aria-expanded", String(visible));
    dialog.classList.toggle("is-contacts-open", visible);
  }
  el.ask.addEventListener("click", function () {
    var visible = el.contacts.hidden;
    showContacts(visible);
    if (visible) { var first = el.contactList.querySelector("a"); if (first) first.focus(); }
  });
  el.prev.addEventListener("click", function () { show(state.index - 1); });
  el.next.addEventListener("click", function () { show(state.index + 1); });
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(state.index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(state.index + 1); }
  });

  // Swipe with a finger
  var startX = null;
  var stage = dialog.querySelector(".lightbox__stage");
  stage.addEventListener("pointerdown", function (e) { startX = e.clientX; });
  stage.addEventListener("pointerup", function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) show(state.index + (dx < 0 ? 1 : -1));
  });

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-arrival]");
    if (t) open(t.getAttribute("data-arrival"), t);
  });
})();
