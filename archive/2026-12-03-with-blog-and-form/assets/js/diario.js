/* ==========================================================================
   El Gnomo — BLOG
   - in homepage ([data-diario]) mostra i racconti come fogli appesi a una
     bacheca; «Leggi l'articolo» porta alla pagina dell'articolo
   - nella pagina articolo/ ([data-articolo]) mostra l'articolo scelto
     (articolo/?id=...)
   Dati in contenuti/diario.js. I testi sono dimostrativi (lorem ipsum).
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var U = G.util;
  var esc = U.esc;
  if (!G.diario) return;

  function indirizzo(v) { return U.link("articolo/?id=" + encodeURIComponent(v.id)); }

  /* ---------- Elenco in homepage ---------------------------------------- */
  var elenco = document.querySelector("[data-diario]");
  if (elenco) {
    elenco.innerHTML = '<ul class="diario__griglia">' + G.diario.map(function (v) {
      return '<li><article class="voce-diario" aria-labelledby="diario-' + esc(v.id) + '">' +
        '<div class="voce-diario__immagine">' + U.media(v.immagine) + "</div>" +
        "<div>" +
          '<p class="voce-diario__categoria">' + esc(v.categoria) + "</p>" +
          '<h3 id="diario-' + esc(v.id) + '">' + esc(v.titolo) + "</h3>" +
          '<p class="voce-diario__estratto">' + esc(v.estratto) + "</p>" +
          '<a class="voce-diario__apri" href="' + esc(indirizzo(v)) + '">Leggi l’articolo<span class="nascosto">: ' + esc(v.titolo) + "</span>" + U.ICONE.freccia + "</a>" +
        "</div>" +
      "</article></li>";
    }).join("") + "</ul>";
  }

  /* ---------- Pagina dell'articolo -------------------------------------- */
  var pagina = document.querySelector("[data-articolo]");
  if (pagina) {
    var id = new URLSearchParams(location.search).get("id");
    var v = G.diario.filter(function (x) { return x.id === id; })[0] || G.diario[0];
    document.title = v.titolo + " · El Gnomo";
    var altri = G.diario.filter(function (x) { return x.id !== v.id; });
    pagina.innerHTML = '' +
      '<header class="contenitore articolo__testa">' +
        '<p class="occhiello">' + esc(v.categoria) + "</p>" +
        "<h1>" + esc(v.titolo) + "</h1>" +
        '<p class="nota-demo">Articolo dimostrativo: il testo definitivo deve ancora essere scritto</p>' +
      "</header>" +
      '<div class="contenitore articolo__corpo">' +
        '<figure class="articolo__immagine">' + U.media(v.immagine, { caricamento: "eager" }) + "</figure>" +
        '<div class="articolo__testo">' +
          '<p class="introduzione">' + esc(v.estratto) + "</p>" +
          v.testo.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "</div>" +
      "</div>" +
      '<nav class="contenitore articolo__altri" aria-label="Altri articoli">' +
        '<h2 class="articolo__altri-titolo">Altri racconti</h2>' +
        "<ul>" + altri.map(function (a) {
          return '<li><a href="' + esc(indirizzo(a)) + '"><span class="voce-diario__categoria">' + esc(a.categoria) + "</span>" + esc(a.titolo) + "</a></li>";
        }).join("") + "</ul>" +
        '<a class="link-freccia" href="' + esc(U.link("#diario")) + '">Torna al blog ' + U.ICONE.freccia + "</a>" +
      "</nav>";
  }
})();
