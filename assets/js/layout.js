/* ==========================================================================
   El Gnomo — LAYOUT CONDIVISO
   Utilità comuni, testata (logo, menu, meteo, cucù), piè di pagina e
   fascia della persona in negozio. I testi stanno in contenuti/sito.js.
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var root = document.documentElement;
  var BASE = root.getAttribute("data-base") || "";

  /* ---------- Utilità ---------------------------------------------------- */
  function esc(testo) {
    return String(testo == null ? "" : testo)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function eSegnaposto(testo) { return /\[[^\]]*\]/.test(String(testo || "")); }
  /* Mostra un dato del negozio: i testi tra [ ] diventano segnaposto visibili */
  function dato(testo) {
    return esc(testo).replace(/\[[^\]]*\]/g, function (pezzo) { return '<span class="dato-mancante">' + pezzo + "</span>"; });
  }
  function link(percorso) { return BASE + percorso; }
  function immagine(percorso) { return BASE + encodeURI(percorso); }

  var ICONE = {
    // logo: uno gnomo visto di fronte (cappello ocra, barba crema, naso rosato)
    cappello: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M11.5 25.5C13.4 15.2 18.6 6.4 26.8 3.2c3.1-1.2 6.4-.2 7.6 2.2-3.2-.3-5.6 1.7-6.1 5 2.3 4.2 4.9 9.4 7 15.1z" fill="#E0A63A"/><path d="M28.3 10.4c-1.5 4.6-1.7 9.6-.9 15" stroke="#C8892A" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M10.6 24.6h26.8a2.7 2.7 0 0 1 0 5.4H10.6a2.7 2.7 0 0 1 0-5.4z" fill="#8A5A34"/><path d="M10.8 30.2c.2 9.2 6.2 15.4 13.2 15.4s13-6.2 13.2-15.4c-1.9 1.4-4 1.2-5.2-.2-1.5 1.8-4.1 1.9-5.6.4-1.5 1.6-4.2 1.6-5.6 0-1.6 1.5-4.1 1.4-5.6-.4-1.2 1.4-3.3 1.6-4.4.2z" fill="#F7F3E9" stroke="#C9A47A" stroke-width=".8" stroke-linejoin="round"/><path d="M18.6 37.5c1.5 1.4 3.4 2.1 5.4 2.1s3.9-.7 5.4-2.1" stroke="#D9CBB0" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="24" cy="32" r="3.6" fill="#D98C7A"/><circle cx="22.9" cy="30.9" r="1" fill="#F0B7A8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" class="icona-apri"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    chiudi: '<svg viewBox="0 0 24 24" aria-hidden="true" class="icona-chiudi"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    freccia: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" class="pulsante__freccia"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    sinistra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    destra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    foto: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="13" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M7 3h12a2 2 0 0 1 2 2v11" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M12 10.5v6M12 7.2v.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    lettera: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3.8 7l8.2 6 8.2-6" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/></svg>',
    paesaggio: '<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="1" y="1" width="46" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="35" cy="11" r="4" fill="currentColor"/><path d="M4 31l12-16 8 10 5-6 15 12z" fill="currentColor"/></svg>',
    telefono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.5 4.1-2 1.4a11 11 0 0 0 6.3 6.3l1.4-2 4.1 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/></svg>',
    segnaposto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0c0 5-6.5 11.2-6.5 11.2z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><circle cx="12" cy="10.2" r="2.4" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.6V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v2.9h2.5V21z" fill="currentColor"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 3.5h2.7c.3 2.2 1.7 3.6 3.6 3.8v2.8a7 7 0 0 1-3.6-1.1v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 2 2.6z" fill="currentColor"/></svg>',
    monti: '<svg viewBox="0 0 120 28" aria-hidden="true"><path d="M2 26 L26 8 L36 15 L52 2 L70 18 L80 11 L96 22 L104 17 L118 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
  };
  var METEO = {
    "sole": '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6" fill="#E0A63A"/><g stroke="#E0A63A" stroke-width="2" stroke-linecap="round"><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></g></svg>',
    "sole-nuvole": '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="11" r="5" fill="#E0A63A"/><g stroke="#E0A63A" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.5M3.5 11H6M5.9 4.9l1.8 1.8M18.1 4.9l-1.8 1.8"/></g><path d="M10 26h14.5a5 5 0 0 0 .4-10 7 7 0 0 0-13.3 1.9A4.1 4.1 0 0 0 10 26z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    "nuvole": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 25h16.5a5.5 5.5 0 0 0 .5-11 8 8 0 0 0-15.3 2.2A4.5 4.5 0 0 0 8 25z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    "neve": '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 19h16.5a5 5 0 0 0 .4-10 7.5 7.5 0 0 0-14.4 2A4 4 0 0 0 8 19z" fill="#F7F3E9" stroke="#294D3D" stroke-width="1.6" stroke-linejoin="round"/><g fill="#294D3D"><circle cx="11" cy="24" r="1.3"/><circle cx="16" cy="27" r="1.3"/><circle cx="21" cy="24" r="1.3"/></g></svg>'
  };

  /* Immagine oppure segnaposto grafico.
     foto: { src, alt, segnaposto }  —  opzioni: { classe, caricamento, scuro } */
  function media(foto, opzioni) {
    opzioni = opzioni || {};
    if (foto && foto.src) {
      return '<img src="' + esc(immagine(foto.src)) + '" alt="' + esc(foto.alt || "") + '"' +
        (opzioni.classe ? ' class="' + opzioni.classe + '"' : "") +
        ' loading="' + (opzioni.caricamento || "lazy") + '" decoding="async" width="550" height="413">';
    }
    var etichetta = (foto && foto.segnaposto) || "Foto da inserire";
    return '<div class="segnaposto' + (opzioni.scuro ? " segnaposto--scuro" : "") + '" role="img" aria-label="Segnaposto: ' + esc(etichetta) + '">' +
      ICONE.paesaggio + '<span class="segnaposto__etichetta">' + esc(etichetta) + "</span></div>";
  }

  var formatoLungo = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });
  var formatoBreve = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short" });
  var formatoMese = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric" });
  function dataDa(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function data(iso, tipo) {
    var d = dataDa(iso);
    if (tipo === "breve") return formatoBreve.format(d).replace(".", "");
    if (tipo === "mese") { var m = formatoMese.format(d); return m.charAt(0).toUpperCase() + m.slice(1); }
    return formatoLungo.format(d);
  }

  G.util = { BASE: BASE, esc: esc, dato: dato, eSegnaposto: eSegnaposto, link: link, immagine: immagine, media: media, data: data, ICONE: ICONE };

  /* ---------- Testata ---------------------------------------------------- */
  function testata() {
    var pagina = document.body.getAttribute("data-pagina");
    var voci = G.menu.map(function (v) {
      return '<li><a href="' + esc(link(v.href)) + '"' + (v.id === pagina ? ' aria-current="page"' : "") + ">" + esc(v.etichetta) + "</a></li>";
    }).join("");
    var m = G.meteo;

    return '' +
      '<a class="salta-al-contenuto" href="#contenuto">Vai al contenuto</a>' +
      '<header class="testata">' +
        '<div class="contenitore testata__riga">' +
          '<a class="logo" href="' + esc(BASE || "./") + '">' + ICONE.cappello + '<span>' + esc(G.negozio.nome) + '</span><span class="nascosto">, torna alla homepage</span></a>' +
          '<nav class="navigazione" id="navigazione" aria-label="Menu principale"><ul class="navigazione__lista">' + voci + "</ul></nav>" +
          '<div class="testata__strumenti">' +
            '<p class="meteo" style="margin:0">' + (METEO[m.icona] || METEO["sole-nuvole"]) +
              '<span class="meteo__testi">' +
                '<span class="meteo__luogo"><span class="nascosto">Meteo: </span>' + esc(m.localita) + ' <span class="meteo__gradi">' + esc(m.temperatura) + '°</span><span class="nascosto">, ' + esc(m.descrizione) + "</span></span>" +
                '<span class="meteo__nota">' + esc(m.nota) + "</span>" +
              "</span>" +
            "</p>" +
            '<div class="cucu">' +
              '<button class="cucu__orologio" type="button" title="Fai suonare il cucù">' +
                '<span class="nascosto">Fai suonare il cucù</span>' + casetta() +
              "</button>" +
              '<span class="cucu__fumetto" aria-hidden="true">Cucù!<small>Tocca per sentirlo</small></span>' +
              '<span class="nascosto" aria-live="polite" data-cucu-annuncio></span>' +
              '<button class="cucu__suono" type="button" aria-pressed="true" title="Suono del cucù: attivo">' +
                '<span class="nascosto">Suono del cucù</span>' +
                '<svg class="icona-muto" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
                '<svg class="icona-attivo" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>' +
              "</button>" +
            "</div>" +
            '<button class="menu-mobile" type="button" aria-expanded="false" aria-controls="navigazione">' +
              ICONE.menu + ICONE.chiudi + '<span class="nascosto">Menu</span>' +
            "</button>" +
          "</div>" +
        "</div>" +
      "</header>";
  }

  /* Orologio a cucù della Foresta Nera (SVG). Le lancette segnano l'ora
     locale; il centro del quadrante è (24, 46), usato anche da cucu.js. */
  function casetta() {
    return '<svg class="casetta" viewBox="0 0 48 92" aria-hidden="true">' +
      // catene e pigne (pendono sotto la casetta)
      '<g class="casetta__pesi">' +
        '<path d="M16.5 62v13M31.5 62v18" stroke="#E0C089" stroke-width=".9" stroke-dasharray="1.4 .7"/>' +
        '<g fill="#6B4325" stroke="#E6D7BA" stroke-width=".4"><ellipse cx="16.5" cy="79" rx="2.4" ry="4.3"/><ellipse cx="31.5" cy="84" rx="2.4" ry="4.3"/></g>' +
        '<path d="M14.6 77.5l3.8 1.6M14.4 80l4 1.4M29.6 82.5l3.8 1.6M29.4 85l4 1.4" stroke="#C9A47A" stroke-width=".5"/>' +
      '</g>' +
      // pendolo a foglia
      '<g class="casetta__pendolo"><path d="M24 62v15" stroke="#E0C089" stroke-width=".8"/><path d="M24 76.5c3 1.6 3.4 5 0 8.5-3.4-3.5-3-6.9 0-8.5z" fill="#D9A441" stroke="#8A5A34" stroke-width=".5"/></g>' +
      // corpo dello chalet
      '<path d="M9 27h30v33H9z" fill="#8A5A34" stroke="#E6D7BA" stroke-width=".8"/>' +
      '<path d="M12 30v27M36 30v27" stroke="#6B4325" stroke-width="1.2"/>' +
      // mensola alla base, intagliata
      '<path d="M7 60h34l-2.5 3.2h-29z" fill="#6B4325" stroke="#E6D7BA" stroke-width=".6"/>' +
      '<path d="M12 63.2q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0q1.5 2 3 0" fill="none" stroke="#E6D7BA" stroke-width=".5"/>' +
      // tetto spiovente con tegole di legno
      '<path d="M1.5 30.5 24 12 46.5 30.5 43.5 31.5 24 15.6 4.5 31.5z" fill="#5A3920" stroke="#E6D7BA" stroke-width=".8" stroke-linejoin="round"/>' +
      '<path d="M7 27.5 24 14M41 27.5 24 14" stroke="#C9A47A" stroke-width=".5" stroke-dasharray="1.6 1.2"/>' +
      // fregio di foglie intagliate e uccellino sul colmo
      '<path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(24 12.5) rotate(-55)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(24 12.5) rotate(55)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -3.0 0 -6 Q-2.2 -3.0 0 0Z" transform="translate(24 12.5) rotate(-20)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -3.0 0 -6 Q-2.2 -3.0 0 0Z" transform="translate(24 12.5) rotate(20)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.4 -3.25 0 -6.5 Q-2.4 -3.25 0 0Z" transform="translate(24 12.5) rotate(0)" fill="#6E9A63" stroke="#E6D7BA" stroke-width=".35"/>' +
      '<path d="M22 6.2c0-1.4 1.2-2.4 2.6-2.4.7 0 1.2.2 1.6.6l1.8-.3-1.1 1.1v.6c0 1.3-1.1 2-2.6 2-.9 0-1.7-.3-2.3-1.6z" fill="#E6D7BA" stroke="#6B4325" stroke-width=".4"/>' +
      // finestrella con l'uccellino dietro lo sportello
      '<rect x="19" y="28.5" width="10" height="8" rx="1" fill="#2A1A10" stroke="#E6D7BA" stroke-width=".6"/>' +
      '<g class="casetta__uccellino">' +
        '<path d="M18.5 35.2c0-2.6 2-4.4 4.6-4.4 1.2 0 2.2.4 2.9 1.1l3.3-.6-2 2c.1.4.1.8.1 1.2 0 2.3-2 3.6-4.6 3.6-1.5 0-3-.5-4.3-2.9z" fill="#7A5232"/>' +
        '<path d="M29.3 31.3l3.4-.5-2.9 2z" fill="#E0A63A"/>' +
        '<circle cx="26.4" cy="32.9" r=".9" fill="#F7F3E9"/>' +
        '<path d="M19.6 35.4c1.3.8 3 .9 4.6.2" stroke="#E6D7BA" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="casetta__sportello"><rect x="19" y="28.5" width="10" height="8" rx="1" fill="#A64032" stroke="#E6D7BA" stroke-width=".6"/><path d="M24 29.3v6.4" stroke="#7E2F25" stroke-width=".5"/><circle cx="27.4" cy="32.5" r=".6" fill="#F7F3E9"/></g>' +
      // onde sonore ai lati della finestrella (visibili quando chiama)
      '<g class="casetta__onde" fill="none" stroke="#FFFDF8" stroke-width="1.1" stroke-linecap="round"><path d="M16.4 29.6q-1.8 2.9 0 5.8M13.8 28.2q-2.8 4.3 0 8.6M31.6 29.6q1.8 2.9 0 5.8M34.2 28.2q2.8 4.3 0 8.6"/></g>' +
      // foglie intagliate ai lati del quadrante
      '<path d="M0 0 Q2.4 -3.0 0 -6 Q-2.4 -3.0 0 0Z" transform="translate(13.5 52) rotate(-35)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(13 45) rotate(-70)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.4 -3.0 0 -6 Q-2.4 -3.0 0 0Z" transform="translate(34.5 52) rotate(35)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/><path d="M0 0 Q2.2 -2.5 0 -5 Q-2.2 -2.5 0 0Z" transform="translate(35 45) rotate(70)" fill="#5E8A55" stroke="#E6D7BA" stroke-width=".35"/>' +
      // quadrante con tacche e lancette
      '<circle cx="24" cy="46" r="8.6" fill="#FFFDF8" stroke="#E0C089" stroke-width="1.1"/>' +
      '<path d="M24.00 38.80L24.00 40.40M27.60 39.76L27.15 40.54M30.24 42.40L29.46 42.85M31.20 46.00L29.60 46.00M30.24 49.60L29.46 49.15M27.60 52.24L27.15 51.46M24.00 53.20L24.00 51.60M20.40 52.24L20.85 51.46M17.76 49.60L18.54 49.15M16.80 46.00L18.40 46.00M17.76 42.40L18.54 42.85M20.40 39.76L20.85 40.54" stroke="#3A2A1C" stroke-width=".7" stroke-linecap="round"/>' +
      '<line class="casetta__ore" x1="24" y1="46" x2="24" y2="42" stroke="#2A1A10" stroke-width="1.4" stroke-linecap="round"/>' +
      '<line class="casetta__minuti" x1="24" y1="46" x2="24" y2="40.2" stroke="#2A1A10" stroke-width=".9" stroke-linecap="round"/>' +
      '<circle cx="24" cy="46" r=".9" fill="#A64032"/>' +
      "</svg>";
  }

  function attivaMenu() {
    var pulsante = document.querySelector(".menu-mobile");
    var nav = document.getElementById("navigazione");
    if (!pulsante || !nav) return;
    function imposta(aperto) {
      pulsante.setAttribute("aria-expanded", String(aperto));
      nav.classList.toggle("aperta", aperto);
    }
    pulsante.addEventListener("click", function () {
      var aperto = pulsante.getAttribute("aria-expanded") !== "true";
      imposta(aperto);
      if (aperto) { var primo = nav.querySelector("a"); if (primo) primo.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) imposta(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pulsante.getAttribute("aria-expanded") === "true") { imposta(false); pulsante.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (pulsante.getAttribute("aria-expanded") === "true" && !e.target.closest(".testata")) imposta(false);
    });
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (mq) { if (mq.matches) imposta(false); });
  }

  /* ---------- Piè di pagina --------------------------------------------- */
  function contatto(c) {
    if (!eSegnaposto(c.valore)) {
      if (c.tipo === "telefono") return '<a href="tel:' + esc(c.valore.replace(/[^\d+]/g, "")) + '">' + esc(c.valore) + "</a>";
      if (c.tipo === "email") return '<a href="mailto:' + esc(c.valore) + '">' + esc(c.valore) + "</a>";
    }
    return dato(c.valore);
  }
  G.util.contatto = contatto;

  /* Profilo social: link se l'indirizzo è reale, altrimenti segnaposto */
  function profilo(r) {
    if (r.url && !eSegnaposto(r.nome)) return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.nome) + "</a>";
    return dato(r.nome);
  }

  function piede() {
    var n = G.negozio;
    return '' +
      '<footer class="piede">' +
        '<svg class="piede__monti" viewBox="0 -96 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 64V30L70 8L110 16L190 -30L250 -6L300 -18L380 14L470 -10L560 -50L610 -36L660 -2L740 -24L800 -12L880 -46L930 -30L990 0L1070 -26L1130 -8L1240 -44L1300 -20L1370 4L1440 -8V64Z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>' +
        '<div class="contenitore">' +
          '<div class="piede__griglia">' +
            '<div class="piede__marchio"><a class="logo" href="' + esc(BASE || "./") + '">' + ICONE.cappello + "<span>" + esc(n.nome) + '</span><span class="nascosto">, torna alla homepage</span></a>' +
              '<p class="piede__motto">' + esc(n.motto) + "</p></div>" +
            '<div><h2>Indirizzo</h2><ul>' + n.indirizzo.map(function (r) { return "<li>" + dato(r) + "</li>"; }).join("") + "</ul></div>" +
            '<div><h2>Orari</h2><ul class="piede__orari">' +
              n.orari.map(function (o) { return '<li><span class="piede__giorni">' + dato(o.giorni) + "</span> " + dato(o.ore) + "</li>"; }).join("") +
              (n.noteOrari ? "<li>" + dato(n.noteOrari) + "</li>" : "") +
            "</ul></div>" +
            '<div><h2>Contatti</h2><ul>' + n.contatti.map(function (c) { return "<li>" + esc(c.etichetta) + ": " + contatto(c) + "</li>"; }).join("") + "</ul>" +
              // solo i loghi dei social, ognuno con il suo nome per chi usa un lettore di schermo
              '<ul class="piede__social">' + (G.social || []).filter(function (r) { return r.url && !eSegnaposto(r.nome); }).map(function (r) {
                return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener" title="' + esc(r.etichetta) + '">' + (ICONE[r.rete] || "") +
                  '<span class="nascosto">' + esc(r.etichetta) + " di " + esc(n.nome) + " (si apre in una nuova scheda)</span></a></li>";
              }).join("") + "</ul>" +
            "</div>" +
          "</div>" +
          '<p class="piede__fondo">Proposta di sito per ' + esc(n.nome) + " · mockup dimostrativo, i dati tra parentesi quadre sono da completare.</p>" +
        "</div>" +
      "</footer>";
  }

  /* ---------- Persona in negozio ---------------------------------------- */
  function persona(contenitore) {
    var p = G.persona;
    var esteso = contenitore.getAttribute("data-persona") === "pagina";
    var testi = (esteso && p.testoEsteso ? p.testoEsteso : p.testo).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    var fotoHtml = media(p.foto ? { src: p.foto, alt: p.fotoAlt } : { segnaposto: p.segnapostoFoto }, { scuro: true });
    if (esteso) {
      // Pagina Il negozio: un ritratto con una lettera, non la fascia verde della homepage
      contenitore.innerHTML = '' +
        '<div class="contenitore manuel__griglia">' +
          '<figure class="manuel__ritratto"><div class="manuel__foto">' + media(p.foto ? { src: p.foto, alt: p.fotoAlt } : { segnaposto: p.segnapostoFoto }) + "</div>" +
            '<figcaption class="manuel__didascalia">' + esc(p.nome) + "</figcaption></figure>" +
          '<div class="manuel__lettera">' +
            "<h3>" + esc(p.titoloPagina || p.titolo) + "</h3>" +
            '<div class="manuel__testo">' + testi + "</div>" +
          "</div>" +
        "</div>";
      return;
    }
    var titolo = "h2";
    contenitore.innerHTML = '' +
      '<div class="contenitore persona__griglia">' +
        '<figure class="persona__foto"><div class="persona__cornice">' + fotoHtml + '</div><figcaption class="persona__nome">' + esc(p.nome) + "</figcaption></figure>" +
        "<div>" +
          '<p class="occhiello">' + esc(p.occhiello) + "</p>" +
          "<" + titolo + ">" + esc(p.titolo) + "</" + titolo + ">" +
          '<div class="persona__testo">' + testi + "</div>" +
          (esteso ? "" : '<a class="pulsante pulsante--chiaro" href="' + esc(link(p.cta.href)) + '">' + esc(p.cta.etichetta) + ICONE.freccia + "</a>") +
        "</div>" +
      "</div>";
  }

  /* ---------- Scheda informazioni (pagina Come trovarci) ---------------- */
  function scheda(contenitore) {
    var n = G.negozio;
    function blocco(titolo, corpo) {
      return '<div class="scheda-info__blocco"><dt>' + titolo + "</dt><dd>" + corpo + "</dd></div>";
    }
    var orari = '<table class="orari"><caption class="nascosto">Orari di apertura</caption><tbody>' +
      n.orari.map(function (o) { return '<tr><th scope="row">' + dato(o.giorni) + "</th><td>" + dato(o.ore) + "</td></tr>"; }).join("") +
      "</tbody></table>" + (n.noteOrari ? '<p style="margin-top:.5rem">' + dato(n.noteOrari) + "</p>" : "");
    var chiusure = n.chiusure && n.chiusure.length
      ? "<ul>" + n.chiusure.map(function (c) { return "<li>" + dato(c) + "</li>"; }).join("") + "</ul>"
      : "";
    contenitore.innerHTML = '<dl class="scheda-info">' +
      blocco("Indirizzo", "<ul>" + n.indirizzo.map(function (r) { return "<li>" + dato(r) + "</li>"; }).join("") + "</ul>") +
      blocco("Orari", orari) +
      (chiusure ? blocco("Chiusure straordinarie", chiusure) : "") +
      blocco("Contatti", "<ul>" + n.contatti.map(function (c) { return "<li>" + esc(c.etichetta) + ": " + contatto(c) + "</li>"; }).join("") + "</ul>") +
    "</dl>";
  }

  /* ---------- «Ti aspettiamo»: chiusura delle pagine interne ------------
     Un cartello da sentiero con le frecce verso le altre pagine del menu */
  function arrivederci(contenitore) {
    var pagina = document.body.getAttribute("data-pagina");
    var mete = G.menu.filter(function (v) { return v.id !== pagina && v.id !== "home"; }).slice(0, 3);
    contenitore.innerHTML = '' +
      '<div class="contenitore"><div class="arrivederci__riquadro">' +
        '<div class="arrivederci__testi">' +
          '<p class="occhiello">Ti aspettiamo</p>' +
          '<h2 id="titolo-arrivederci">Vieni a curiosare tra gli scaffali</h2>' +
          // «aperti tutti i giorni» segue gli orari in GNOMO.negozio: se cambiano, aggiornate questa frase
          "<p>Siamo in piazza a Caprile, aperti tutti i giorni. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>" +
        "</div>" +
        '<nav class="cartello" aria-label="Prossime tappe">' +
          '<span class="cartello__palo" aria-hidden="true"></span>' +
          mete.map(function (v, i) {
            return '<a class="cartello__asse' + (i % 2 ? " cartello__asse--sinistra" : "") + '" href="' + esc(link(v.href)) + '">' +
              "<span>" + esc(v.etichetta) + "</span>" + (v.descrizione ? "<small>" + esc(v.descrizione) + "</small>" : "") + "</a>";
          }).join("") +
        "</nav>" +
      "</div></div>";
    contenitore.setAttribute("aria-labelledby", "titolo-arrivederci");
  }

  /* ---------- Recensioni (homepage) ------------------------------------- */
  function recensioni(contenitore) {
    var r = G.recensioni;
    if (!r || !r.url) { contenitore.hidden = true; return; }
    contenitore.innerHTML =
      '<a class="pulsante" href="' + esc(r.url) + '" target="_blank" rel="noopener">Leggi le recensioni' + ICONE.freccia + '<span class="nascosto"> su ' + esc(r.sito) + " (si apre in una nuova scheda)</span></a>";
  }
  /* Voto medio con le stelline (la quinta si riempie in parte: 4,8 → 96%) */
  function voto(contenitore) {
    var r = G.recensioni;
    if (!r || !r.voto) { contenitore.hidden = true; return; }
    var testo = String(r.voto).replace(".", ",");
    contenitore.className = "voto";
    contenitore.innerHTML =
      '<span class="voto__numero" aria-hidden="true">' + esc(testo) + "</span>" +
      '<span class="voto__stelle" style="--voto:' + Number(r.voto) + '" aria-hidden="true"></span>' +
      '<span class="voto__fonte" aria-hidden="true">su ' + esc(r.sito) + "</span>" +
      '<span class="nascosto">Voto medio ' + esc(testo) + " su 5 su " + esc(r.sito) + "</span>";
  }

  /* ---------- Staff (pagina Il negozio) --------------------------------- */
  function staff(contenitore) {
    var elenco = G.staff || [];
    if (!elenco.length) { contenitore.hidden = true; return; }
    contenitore.innerHTML = '<ul class="staff__schede">' + elenco.map(function (p) {
      return '<li class="staff__scheda">' +
        '<div class="staff__foto">' + media(p.foto ? { src: p.foto, alt: p.nome } : { segnaposto: "Foto" }) + "</div>" +
        "<h3>" + dato(p.nome) + "</h3>" +
        '<p class="staff__ruolo">' + dato(p.ruolo) + "</p>" +
        (p.testo ? '<p class="staff__testo">' + dato(p.testo) + "</p>" : "") +
      "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Recapiti (homepage, al posto del modulo) ------------------
     Solo telefono ed email, come due grandi pulsanti: qui si agisce
     (chiamare, scrivere), nel piè di pagina si consultano i dati */
  /* oggetto (facoltativo): diventa l'oggetto dell'email, per esempio la foto
     degli Ultimi arrivi di cui si chiedono informazioni */
  function recapiti(contenitore, oggetto) {
    var azioni = {
      telefono: { icona: ICONE.telefono, etichetta: "Chiama il negozio", href: function (v) { return "tel:" + v.replace(/[^\d+]/g, ""); } },
      email: { icona: ICONE.lettera, etichetta: "Scrivi un’email", href: function (v) { return "mailto:" + v + (typeof oggetto === "string" && oggetto ? "?subject=" + encodeURIComponent(oggetto) : ""); } }
    };
    contenitore.innerHTML = '<ul class="recapiti">' + G.negozio.contatti.map(function (c) {
      var a = azioni[c.tipo] || { icona: ICONE.info, etichetta: c.etichetta, href: null };
      var reale = a.href && !eSegnaposto(c.valore);
      var interno = '<span class="recapiti__icona">' + a.icona + "</span>" +
        '<span class="recapiti__testi"><span class="recapiti__etichetta">' + esc(a.etichetta) + "</span>" +
        '<span class="recapiti__valore">' + dato(c.valore) + "</span></span>";
      return "<li>" + (reale
        ? '<a class="recapiti__voce" href="' + esc(a.href(c.valore)) + '">' + interno + ICONE.freccia + "</a>"
        : '<span class="recapiti__voce">' + interno + "</span>") + "</li>";
    }).join("") + "</ul>";
  }

  G.util.recapiti = recapiti;

  /* ---------- Profili social (banner in homepage) ----------------------- */
  function profiliSocial(contenitore) {
    contenitore.innerHTML = '<ul class="social__profili">' + (G.social || []).map(function (r) {
      var reale = r.url && !eSegnaposto(r.nome);
      var interno = '<span class="social__icona">' + (ICONE[r.rete] || "") + "</span>" +
        '<span class="social__dati"><span class="social__rete">' + esc(r.etichetta) + "</span>" +
        '<span class="social__nome">' + dato(r.nome) + "</span></span>";
      return "<li>" + (reale
        ? '<a class="social__profilo social__profilo--' + esc(r.rete) + '" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + interno + '<span class="nascosto"> (si apre in una nuova scheda)</span>' + ICONE.freccia + "</a>"
        : '<span class="social__profilo social__profilo--' + esc(r.rete) + ' social__profilo--manca">' + interno + "</span>") + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Mappa (pagina Come trovarci) ------------------------------ */
  function mappa(contenitore) {
    var m = G.mappa;
    if (!m) return;
    var q = encodeURIComponent(m.ricerca);
    contenitore.innerHTML = '' +
      '<div class="mappa__finestra">' +
        '<iframe class="mappa__iframe" title="Mappa: ' + esc(G.negozio.nome) + ", " + esc(G.negozio.indirizzo.join(", ")) + '"' +
          ' src="https://maps.google.com/maps?q=' + q + "&z=" + (m.zoom || 16) + '&output=embed"' +
          ' loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
      "</div>" +
      '<div class="mappa__azioni">' +
        '<a class="pulsante" href="https://www.google.com/maps/dir/?api=1&amp;destination=' + q + '" target="_blank" rel="noopener">Indicazioni stradali' + ICONE.freccia + "</a>" +
        '<a class="link-freccia" href="https://www.google.com/maps/search/?api=1&amp;query=' + q + '" target="_blank" rel="noopener">Apri in Google Maps</a>' +
      "</div>";
  }

  /* ---------- Avvio ------------------------------------------------------ */
  document.querySelectorAll('[data-negozio="scheda"]').forEach(scheda);
  document.querySelectorAll('[data-negozio="recapiti"]').forEach(function (el) { recapiti(el); });
  document.querySelectorAll('[data-social="profili"]').forEach(profiliSocial);
  document.querySelectorAll("[data-mappa]").forEach(mappa);
  document.querySelectorAll("[data-staff]").forEach(staff);
  document.querySelectorAll("[data-arrivederci]").forEach(arrivederci);
  document.querySelectorAll("[data-recensioni]").forEach(recensioni);
  document.querySelectorAll("[data-voto]").forEach(voto);
  var segnoTestata = document.getElementById("testata");
  if (segnoTestata) segnoTestata.outerHTML = testata();
  var segnoPiede = document.getElementById("piede");
  if (segnoPiede) segnoPiede.outerHTML = piede();
  document.querySelectorAll("[data-persona]").forEach(persona);
  document.querySelectorAll("[data-icona]").forEach(function (el) {
    el.insertAdjacentHTML("beforeend", ICONE[el.getAttribute("data-icona")] || "");
  });
  attivaMenu();
})();
