/* ==========================================================================
   El Gnomo — ULTIMI ARRIVI e LIGHTBOX
   Lo stesso componente serve la homepage ([data-arrivi="vetrina"], le 4
   pubblicazioni più recenti, solo da guardare) e la pagina Ultimi arrivi
   ([data-arrivi="bacheca"], tutte, raggruppate per mese: qui le foto si
   aprono nella lightbox).
   I dati stanno in contenuti/arrivi.js.
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var U = G.util;
  var esc = U.esc;

  var arrivi = (G.arrivi || []).slice().sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; });
  G.trovaArrivo = function (id) {
    for (var i = 0; i < arrivi.length; i++) if (arrivi[i].id === id) return arrivi[i];
    return null;
  };

  /* ---------- Tessera ---------------------------------------------------- */
  function tessera(a, indice, cliccabile) {
    var n = a.foto.length;
    var titolo = a.didascalia || "Ultimo arrivo";
    var etichetta = "Apri la pubblicazione del " + U.data(a.data) + ": " + titolo + ", " + n + " foto";
    var apertura = cliccabile
      ? '<button class="arrivo" type="button" data-arrivo="' + esc(a.id) + '" aria-haspopup="dialog" aria-label="' + esc(etichetta) + '">'
      : '<div class="arrivo">';
    return "<li>" + apertura +
      U.media(a.foto[0], { caricamento: indice < 2 ? "eager" : "lazy" }) +
      '<span class="arrivo__data">' + esc(U.data(a.data, "breve")) + "</span>" +
      '<span class="arrivo__info">' +
        (a.didascalia ? '<span class="arrivo__didascalia">' + esc(a.didascalia) + "</span>" : "") +
        (n > 1 ? '<span class="arrivo__conteggio" data-n="' + n + '">' + U.ICONE.foto + "<span>" + n + " foto</span></span>" : "") +
      "</span>" +
    (cliccabile ? "</button>" : "</div>") + "</li>";
  }

  document.querySelectorAll('[data-arrivi="vetrina"]').forEach(function (el) {
    el.innerHTML = '<ul class="arrivi-vetrina">' + arrivi.slice(0, 4).map(function (a, i) { return tessera(a, i, false); }).join("") + "</ul>";
  });

  document.querySelectorAll('[data-arrivi="bacheca"]').forEach(function (el) {
    var gruppi = [];
    arrivi.forEach(function (a) {
      var mese = a.data.slice(0, 7);
      var ultimo = gruppi[gruppi.length - 1];
      if (!ultimo || ultimo.mese !== mese) gruppi.push(ultimo = { mese: mese, voci: [] });
      ultimo.voci.push(a);
    });
    var conta = 0;
    el.innerHTML = gruppi.map(function (g) {
      return '<section class="bacheca__mese" aria-labelledby="mese-' + g.mese + '">' +
        '<h2 class="bacheca__mese-titolo" id="mese-' + g.mese + '">' + esc(U.data(g.mese + "-01", "mese")) + "</h2>" +
        '<ul class="bacheca__griglia">' + g.voci.map(function (a) { return tessera(a, conta++, true); }).join("") + "</ul>" +
      "</section>";
    }).join("");
  });

  /* ---------- Lightbox (solo nella pagina Ultimi arrivi) ----------------- */
  if (!document.querySelector('[data-arrivi="bacheca"]')) return;

  var dialogo = document.createElement("dialog");
  dialogo.className = "finestra lightbox";
  dialogo.setAttribute("aria-labelledby", "lightbox-titolo");
  dialogo.innerHTML = '' +
    '<div class="lightbox__corpo">' +
      '<div class="lightbox__testa">' +
        '<div><h2 class="lightbox__titolo" id="lightbox-titolo"></h2><span class="lightbox__data"></span></div>' +
        '<button class="finestra__chiudi" type="button" data-chiudi>' + U.ICONE.chiudi.replace('class="icona-chiudi"', "") + '<span class="nascosto">Chiudi</span></button>' +
      "</div>" +
      '<div class="lightbox__scena">' +
        '<div class="lightbox__media"></div>' +
        '<button class="lightbox__freccia lightbox__freccia--prec" type="button">' + U.ICONE.sinistra + '<span class="nascosto">Foto precedente</span></button>' +
        '<button class="lightbox__freccia lightbox__freccia--succ" type="button">' + U.ICONE.destra + '<span class="nascosto">Foto successiva</span></button>' +
      "</div>" +
      '<div class="lightbox__piede">' +
        '<div class="lightbox__dettagli"><span class="lightbox__contatore" aria-live="polite"></span></div>' +
        '<button class="pulsante lightbox__chiedi" type="button" aria-expanded="false" aria-controls="lightbox-contatti">Chiedi informazioni' + U.ICONE.freccia + "</button>" +
        // Telefono ed email del negozio, senza lasciare la pagina
        '<div class="lightbox__contatti" id="lightbox-contatti" hidden>' +
          '<p class="lightbox__contatti-testo">Chiama o scrivi al negozio: nell’email trovi già il riferimento a questa foto.</p>' +
          '<div class="lightbox__recapiti"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.appendChild(dialogo);

  var el = {
    titolo: dialogo.querySelector(".lightbox__titolo"),
    data: dialogo.querySelector(".lightbox__data"),
    media: dialogo.querySelector(".lightbox__media"),
    prec: dialogo.querySelector(".lightbox__freccia--prec"),
    succ: dialogo.querySelector(".lightbox__freccia--succ"),
    contatore: dialogo.querySelector(".lightbox__contatore"),
    chiedi: dialogo.querySelector(".lightbox__chiedi"),
    contatti: dialogo.querySelector(".lightbox__contatti"),
    recapiti: dialogo.querySelector(".lightbox__recapiti")
  };
  var stato = { arrivo: null, indice: 0, attivatore: null };

  function mostra(indice) {
    var a = stato.arrivo;
    var n = a.foto.length;
    stato.indice = Math.max(0, Math.min(indice, n - 1));
    var foto = a.foto[stato.indice];
    el.media.innerHTML = U.media(foto, { caricamento: "eager" });
    el.contatore.textContent = "Foto " + (stato.indice + 1) + " di " + n;
    var multipla = n > 1;
    el.prec.hidden = el.succ.hidden = !multipla;
    el.prec.disabled = stato.indice === 0;
    el.succ.disabled = stato.indice === n - 1;
    el.prec.style.opacity = el.prec.disabled ? 0.4 : "";
    el.succ.style.opacity = el.succ.disabled ? 0.4 : "";
    // l'oggetto dell'email cita la pubblicazione e la foto che si sta guardando
    U.recapiti(el.recapiti, "Informazioni: " + (a.didascalia || "ultimo arrivo") + " (pubblicato il " + U.data(a.data) + (n > 1 ? ", foto " + (stato.indice + 1) : "") + ")");
  }

  function apri(id, attivatore) {
    var a = G.trovaArrivo(id);
    if (!a) return;
    stato.arrivo = a;
    stato.attivatore = attivatore || null;
    el.titolo.textContent = a.didascalia || "Ultimo arrivo";
    el.data.textContent = "Pubblicato il " + U.data(a.data);
    mostraContatti(false);
    mostra(0);
    document.documentElement.classList.add("scroll-bloccato");
    dialogo.showModal();
  }

  // Riordina dopo la chiusura (chiamata sia da chiudi() sia dall'evento
  // «close», che il browser invia anche quando si preme Esc)
  function dopoChiusura() {
    if (!stato.arrivo) return;
    stato.arrivo = null;
    document.documentElement.classList.remove("scroll-bloccato");
    if (stato.attivatore) stato.attivatore.focus({ preventScroll: true });
    el.media.innerHTML = "";
  }
  function chiudi() {
    if (dialogo.open) dialogo.close();
    dopoChiusura();
  }
  // L'evento «close» arriva un attimo dopo: se nel frattempo la lightbox è
  // stata riaperta su un'altra pubblicazione, non va azzerata
  dialogo.addEventListener("close", function () { if (!dialogo.open) dopoChiusura(); });

  // Chiusura: X, Esc (gestito dal browser) e clic sullo sfondo
  dialogo.addEventListener("click", function (e) {
    if (e.target === dialogo || e.target.closest("[data-chiudi]")) chiudi();
  });
  function mostraContatti(aperti) {
    el.contatti.hidden = !aperti;
    el.chiedi.setAttribute("aria-expanded", String(aperti));
    dialogo.classList.toggle("contatti-aperti", aperti);
  }
  el.chiedi.addEventListener("click", function () {
    var aperti = el.contatti.hidden;
    mostraContatti(aperti);
    if (aperti) { var primo = el.recapiti.querySelector("a"); if (primo) primo.focus(); }
  });
  el.prec.addEventListener("click", function () { mostra(stato.indice - 1); });
  el.succ.addEventListener("click", function () { mostra(stato.indice + 1); });
  dialogo.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); mostra(stato.indice - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); mostra(stato.indice + 1); }
  });

  // Scorrimento con il dito
  var xInizio = null;
  var scena = dialogo.querySelector(".lightbox__scena");
  scena.addEventListener("pointerdown", function (e) { xInizio = e.clientX; });
  scena.addEventListener("pointerup", function (e) {
    if (xInizio === null) return;
    var dx = e.clientX - xInizio;
    xInizio = null;
    if (Math.abs(dx) > 50) mostra(stato.indice + (dx < 0 ? 1 : -1));
  });

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-arrivo]");
    if (t) apri(t.getAttribute("data-arrivo"), t);
  });
})();
