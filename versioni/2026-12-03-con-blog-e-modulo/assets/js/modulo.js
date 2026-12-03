/* ==========================================================================
   El Gnomo — MODULO DI CONTATTO (dimostrativo)
   - mostra il riferimento alla pubblicazione e alla foto scelte nella
     lightbox della pagina Ultimi arrivi (?arrivo=ID&foto=N nell'indirizzo)
   - validazione di base
   - NON invia e NON salva alcun dato
   ========================================================================== */
(function () {
  "use strict";
  var G = window.GNOMO;
  var U = G.util;
  var esc = U.esc;
  var modulo = document.getElementById("modulo-contatti");
  if (!modulo) return;

  var box = modulo.querySelector(".riferimento");
  var campoArrivo = modulo.elements["arrivo"];
  var campoFoto = modulo.elements["foto"];
  var esito = modulo.querySelector(".modulo__esito");

  function impostaRiferimento(rif) {
    var a = rif && G.trovaArrivo(rif.arrivo);
    var n = rif && parseInt(rif.foto, 10);
    if (!a || !(n >= 1 && n <= a.foto.length)) { rimuovi(false); return; }

    var foto = a.foto[n - 1];
    box.querySelector(".riferimento__anteprima").innerHTML = U.media(foto, { caricamento: "eager" });
    box.querySelector(".riferimento__titolo").textContent = a.didascalia || "Ultimo arrivo";
    box.querySelector(".riferimento__dettagli").textContent = "Pubblicato il " + U.data(a.data) + " · Foto " + n + " di " + a.foto.length;
    box.querySelector(".riferimento__codice").textContent = "Rif. " + a.id + " / foto " + n;
    box.hidden = false;
    campoArrivo.value = a.id;
    campoFoto.value = String(n);

    history.replaceState(null, "", "?arrivo=" + encodeURIComponent(a.id) + "&foto=" + n + "#contatti");
  }

  function rimuovi(spostaFocus) {
    box.hidden = true;
    campoArrivo.value = "";
    campoFoto.value = "";
    if (location.search) history.replaceState(null, "", location.pathname + "#contatti");
    if (spostaFocus) modulo.elements["nome"].focus();
  }

  box.querySelector(".riferimento__rimuovi").addEventListener("click", function () { rimuovi(true); });

  /* ---------- Validazione ------------------------------------------------ */
  var regole = {
    nome: function (v) { return v.trim() ? "" : "Scrivi il tuo nome."; },
    email: function (v) {
      if (!v.trim()) return "Inserisci un indirizzo email, così il negozio può risponderti.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Controlla l’indirizzo email: sembra incompleto.";
    },
    messaggio: function (v) { return v.trim().length >= 5 ? "" : "Scrivi qualche parola nel messaggio."; }
  };

  function controlla(nome) {
    var campo = modulo.elements[nome];
    var errore = regole[nome](campo.value);
    var box = document.getElementById("errore-" + nome);
    box.textContent = errore;
    campo.setAttribute("aria-invalid", errore ? "true" : "false");
    return !errore;
  }

  Object.keys(regole).forEach(function (nome) {
    var campo = modulo.elements[nome];
    campo.addEventListener("blur", function () { if (campo.value) controlla(nome); });
    campo.addEventListener("input", function () { if (campo.getAttribute("aria-invalid") === "true") controlla(nome); });
  });
  modulo.addEventListener("input", function () { esito.hidden = true; });

  modulo.addEventListener("submit", function (e) {
    e.preventDefault(); // nessun invio: è una demo
    var primoErrore = null;
    Object.keys(regole).forEach(function (nome) {
      if (!controlla(nome) && !primoErrore) primoErrore = modulo.elements[nome];
    });
    if (primoErrore) { esito.hidden = true; primoErrore.focus(); return; }
    esito.hidden = false;
    esito.focus();
  });
  // Il pulsante parte disattivato nell'HTML: si attiva solo quando l'invio è bloccato dallo script
  modulo.querySelector('button[type="submit"]').disabled = false;

  /* Riferimento passato nell'indirizzo (arrivando da /ultimi-arrivi/) */
  // Viene dopo la validazione: se qualcosa qui fallisse, l'invio resta comunque bloccato
  try {
  var parametri = new URLSearchParams(location.search);
  if (parametri.has("arrivo")) {
    impostaRiferimento({ arrivo: parametri.get("arrivo"), foto: parametri.get("foto") || 1 });
    if (!box.hidden) {
      // Il contenuto sopra il modulo è generato da script: riallineiamo lo
      // scorrimento subito e di nuovo a pagina caricata
      var allinea = function () {
        var html = document.documentElement;
        html.style.scrollBehavior = "auto"; // salto diretto, senza scorrimento animato
        document.getElementById("contatti").scrollIntoView({ block: "start" });
        html.style.scrollBehavior = "";
        box.focus({ preventScroll: true });
      };
      allinea();
      window.addEventListener("load", allinea, { once: true });
    }
  }
  } catch (errore) { /* riferimento non disponibile: il modulo funziona comunque */ }
})();
