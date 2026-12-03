/* ==========================================================================
   El Gnomo — OROLOGIO A CUCÙ
   - allo scoccare di ogni ora chiama tante volte quante sono le ore
     (formato 12 ore: alle 15 tre volte, a mezzogiorno dodici), solo se la
     pagina è visibile
   - clic sull'orologio: un solo «cucù»
   - suono attivo di default, sintetizzato (nessun file audio): allo scoccare
     dell'ora prova a suonare da solo, senza clic. Se il browser blocca l'audio
     (succede finché il visitatore non ha interagito con il sito, a meno che il
     sito non abbia il permesso di riproduzione automatica) il cucù si affaccia
     comunque, in silenzio, e il suono si sblocca al primo clic o tocco
   - il suono è sempre acceso a ogni pagina; il pulsante accanto
     all'orologio lo spegne solo finché si resta sulla pagina
   Impostazioni in contenuti/sito.js → GNOMO.cucu
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.GNOMO.cucu || {};
  var widget = document.querySelector(".cucu");
  if (!widget) return;
  var orologio = widget.querySelector(".cucu__orologio");
  var tastoSuono = widget.querySelector(".cucu__suono");
  var annuncio = widget.querySelector("[data-cucu-annuncio]");
  var ore = widget.querySelector(".casetta__ore");
  var minuti = widget.querySelector(".casetta__minuti");
  var periodo = +cfg.periodoMs || 1300;
  var APERTURA = 450;       // ms per aprire lo sportello prima del primo «cucù»
  widget.style.setProperty("--cucu-periodo", periodo + "ms");

  /* ---------- Ore e lancette ------------------------------------------- */
  // Numero di rintocchi per un'ora: 0 → 12, 13 → 1, 12 → 12
  function rintocchi(data) { return data.getHours() % 12 || 12; }

  function aggiornaLancette() {
    var adesso = new Date();
    var m = adesso.getMinutes();
    var h = (adesso.getHours() % 12) + m / 60;
    // (24, 46) è il centro del quadrante disegnato in layout.js
    ore.setAttribute("transform", "rotate(" + (h * 30) + " 24 46)");
    minuti.setAttribute("transform", "rotate(" + (m * 6) + " 24 46)");
  }

  /* ---------- Audio -----------------------------------------------------
     I browser lasciano suonare una pagina solo dopo che il visitatore l'ha
     toccata almeno una volta (clic, tocco o tasto). Ogni gesto sulla pagina
     sblocca l'audio; finché non succede, il pulsante del suono lo segnala e,
     se scocca l'ora, il fumetto invita a toccare: i rintocchi rimasti si
     sentono subito. */
  var audio = null;
  var suonoAttivo = true; // sempre acceso all'apertura della pagina
  // Le versioni precedenti ricordavano «suono spento»: si cancella quella scelta
  try { localStorage.removeItem("gnomo-cucu-muto"); } catch (e) { /* archivio non disponibile */ }

  function creaAudio() {
    if (audio) return audio;
    var Contesto = window.AudioContext || window.webkitAudioContext;
    if (Contesto) audio = new Contesto();
    return audio;
  }
  function audioPronto() { return !!(audio && audio.state === "running"); }

  // Dentro un gesto del visitatore: sblocca l'audio (con un suono muto, che
  // serve anche su iPhone). Restituisce una promessa risolta quando suona.
  function preparaAudio() {
    if (!creaAudio()) return Promise.resolve(false);
    if (audioPronto()) return Promise.resolve(true);
    try {
      var sorgente = audio.createBufferSource();
      sorgente.buffer = audio.createBuffer(1, 1, 22050);
      sorgente.connect(audio.destination);
      sorgente.start(0);
    } catch (e) { /* niente */ }
    return audio.resume().then(audioPronto, function () { return false; });
  }
  // Senza gesto (allo scoccare dell'ora): chiede al browser di suonare.
  // Risponde true se l'audio parte entro poco, false se il browser lo blocca.
  function provaAudio() {
    if (!creaAudio()) return Promise.resolve(false);
    if (audioPronto()) return Promise.resolve(true);
    return new Promise(function (risolvi) {
      var fatto = false;
      function fine(ok) { if (!fatto) { fatto = true; risolvi(ok); } }
      try { audio.resume().then(function () { fine(audioPronto()); }, function () { fine(false); }); }
      catch (e) { fine(false); }
      setTimeout(function () { fine(audioPronto()); }, 250);
    });
  }

  // Programma un «cucù» (due note) al tempo t del contesto audio ctx
  function nota(t, ctx) {
    ctx = ctx || audio;
    var volume = Math.min(Math.max(+cfg.volume || 0.18, 0), 1);
    (cfg.note || []).forEach(function (n) {
      var inizio = t + n.inizio;
      var osc = ctx.createOscillator();
      var filtro = ctx.createBiquadFilter();
      var gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.frequenza * 1.02, inizio);
      osc.frequency.exponentialRampToValueAtTime(n.frequenza, inizio + 0.05);
      filtro.type = "lowpass";
      filtro.frequency.value = 1600;
      gain.gain.setValueAtTime(0.0001, inizio);
      gain.gain.exponentialRampToValueAtTime(volume, inizio + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, inizio + n.durata);
      osc.connect(filtro).connect(gain).connect(ctx.destination);
      osc.start(inizio);
      osc.stop(inizio + n.durata + 0.05);
    });
  }

  // Segnala sul pulsante quando il suono aspetta un tocco per partire
  function aggiornaSblocco() {
    var attesa = suonoAttivo && !audioPronto();
    widget.classList.toggle("suono-da-attivare", attesa);
    tastoSuono.title = !suonoAttivo ? "Suono del cucù: disattivato"
      : attesa ? "Suono del cucù: tocca un punto qualsiasi della pagina per attivarlo"
      : "Suono del cucù: attivo";
  }

  /* ---------- Rintocchi ------------------------------------------------- */
  var corrente = null;   // rintocchi in corso: { n, partenza, suonati }
  var timer = [];

  // Fa suonare i rintocchi (ancora da venire) della sequenza in corso
  function suonaRintocchi(c) {
    aggiornaSblocco();
    if (!c || c.suonati || !suonoAttivo || !audioPronto()) return;
    c.suonati = true;
    widget.classList.remove("muto-bloccato");
    var ora = Date.now();
    for (var j = 0; j < c.n; j++) {
      var tra = c.partenza + APERTURA + j * periodo - ora; // ms da adesso
      if (tra >= -60) nota(audio.currentTime + Math.max(0, tra) / 1000);
    }
  }

  // Prepara al volo un file audio (WAV) con i rintocchi e lo fa suonare come un
  // normale elemento <audio>. Risponde true se il browser lo lascia partire.
  function suonaComeFile(c) {
    if (!window.Audio || !window.Blob || !window.URL) return Promise.resolve(false);
    var url = URL.createObjectURL(new Blob([wav(sintetizza(c.n), 22050)], { type: "audio/wav" }));
    var lettore = new Audio(url);
    lettore.addEventListener("ended", function () { URL.revokeObjectURL(url); });
    var avvio;
    try {
      lettore.currentTime = Math.max(0, (Date.now() - c.partenza) / 1000); // resta a tempo con l'animazione
      avvio = lettore.play();
    } catch (e) { return Promise.resolve(false); }
    if (!avvio || !avvio.then) return Promise.resolve(true);
    return avvio.then(function () { c.suonati = true; widget.classList.remove("muto-bloccato"); return true; },
                      function () { URL.revokeObjectURL(url); return false; });
  }
  // Calcola i campioni dei rintocchi: le stesse due note (onda triangolare,
  // attacco morbido, filtro passa-basso) usate dal motore audio del browser
  function sintetizza(n) {
    var fc = 22050;
    var totale = Math.ceil((APERTURA / 1000 + n * periodo / 1000 + 0.5) * fc);
    var dati = new Float32Array(totale);
    var volume = Math.min(Math.max(+cfg.volume || 0.18, 0), 1);
    for (var k = 0; k < n; k++) {
      (cfg.note || []).forEach(function (nt) {
        var inizio = Math.round((APERTURA / 1000 + k * periodo / 1000 + nt.inizio) * fc);
        var lunghezza = Math.round((nt.durata + 0.05) * fc);
        var fase = 0, filtrato = 0, alfa = 1 - Math.exp(-2 * Math.PI * 1600 / fc);
        for (var i = 0; i < lunghezza && inizio + i < totale; i++) {
          var t = i / fc;
          var f = nt.frequenza * (t < 0.05 ? 1.02 - 0.02 * t / 0.05 : 1);
          fase = (fase + f / fc) % 1;
          var onda = 1 - 4 * Math.abs(fase - 0.5);                       // triangolare
          var inviluppo = t < 0.03 ? t / 0.03 : Math.exp(-6.9 * (t - 0.03) / Math.max(0.01, nt.durata - 0.03));
          filtrato += alfa * (onda - filtrato);                           // passa-basso
          dati[inizio + i] += filtrato * inviluppo * volume;
        }
      });
    }
    return dati;
  }
  // Converte il suono calcolato in un file WAV mono a 16 bit
  function wav(dati, fc) {
    var vista = new DataView(new ArrayBuffer(44 + dati.length * 2));
    function testo(pos, t) { for (var i = 0; i < t.length; i++) vista.setUint8(pos + i, t.charCodeAt(i)); }
    testo(0, "RIFF"); vista.setUint32(4, 36 + dati.length * 2, true); testo(8, "WAVE");
    testo(12, "fmt "); vista.setUint32(16, 16, true); vista.setUint16(20, 1, true); vista.setUint16(22, 1, true);
    vista.setUint32(24, fc, true); vista.setUint32(28, fc * 2, true);
    vista.setUint16(32, 2, true); vista.setUint16(34, 16, true);
    testo(36, "data"); vista.setUint32(40, dati.length * 2, true);
    for (var i = 0; i < dati.length; i++) {
      var v = Math.max(-1, Math.min(1, dati[i]));
      vista.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true);
    }
    return vista.buffer;
  }

  // Lo sportello si apre una volta, l'uccellino esce n volte, poi si richiude
  function batti(n) {
    n = Math.max(1, Math.min(12, Math.round(+n) || 1));
    if (corrente) return;
    var c = corrente = { n: n, partenza: Date.now(), suonati: false };
    widget.setAttribute("data-chiamate", "0");
    widget.classList.add("aperto");
    if (annuncio) annuncio.textContent = "Cucù: " + n + (n === 1 ? " rintocco" : " rintocchi");

    if (suonoAttivo) {
      provaAudio().then(function (ok) {
        if (ok) { suonaRintocchi(c); return; }
        // Secondo tentativo: un normale file audio, che i browser con il permesso
        // di riproduzione automatica (Brave, Firefox, Safari, Edge) lasciano suonare
        suonaComeFile(c).then(function (riuscito) {
          if (!riuscito && corrente === c && !c.suonati) widget.classList.add("muto-bloccato"); // il fumetto invita a toccare
        });
      });
    }
    for (var i = 0; i < n; i++) {
      timer.push(setTimeout(chiamata.bind(null, i + 1), APERTURA + i * periodo));
    }
    timer.push(setTimeout(function () {
      widget.classList.remove("aperto", "chiama", "muto-bloccato");
      corrente = null;
      timer = [];
    }, APERTURA + n * periodo));
  }

  function chiamata(k) {
    widget.setAttribute("data-chiamate", String(k));
    widget.classList.remove("chiama");
    void widget.offsetWidth; // riavvia l'animazione di ogni «cucù»
    widget.classList.add("chiama");
  }

  // Ogni gesto sulla pagina sblocca l'audio; se il cucù sta già chiamando in
  // silenzio, i rintocchi rimasti si sentono subito
  ["pointerdown", "keydown", "touchend"].forEach(function (tipo) {
    document.addEventListener(tipo, function () {
      if (!suonoAttivo || audioPronto()) return;
      preparaAudio().then(function () { suonaRintocchi(corrente); aggiornaSblocco(); });
    }, { capture: true });
  });

  // Clic sull'orologio: un solo «cucù»
  orologio.addEventListener("click", function () {
    batti(1);
  });

  /* ---------- Pulsante del suono --------------------------------------- */
  function mostraSuono() {
    tastoSuono.setAttribute("aria-pressed", String(suonoAttivo));
    aggiornaSblocco();
  }
  tastoSuono.addEventListener("click", function () {
    suonoAttivo = !suonoAttivo;
    // All'apertura si prepara subito l'audio: se il browser lo permette parte
  // già sbloccato, altrimenti resta in attesa del primo tocco
  if (creaAudio()) {
    if (audio.addEventListener) audio.addEventListener("statechange", aggiornaSblocco);
    try { audio.resume().then(aggiornaSblocco, function () { /* resta in attesa */ }); } catch (e) { /* niente */ }
  }
  mostraSuono();
    if (suonoAttivo) batti(1); // un solo «cucù» di prova (l'audio si sblocca con questo stesso clic)
  });
  mostraSuono();

  /* ---------- Ogni ora esatta ------------------------------------------ */
  var timerOra = null;
  function programmaOra() {
    clearTimeout(timerOra);
    if (!cfg.allOraEsatta) return;
    var adesso = new Date();
    var prossima = new Date(adesso);
    prossima.setHours(adesso.getHours() + 1, 0, 0, 0);
    timerOra = setTimeout(function () {
      var ora = new Date();
      aggiornaLancette();
      // Il timer può arrivare in ritardo (schede in secondo piano): si suona
      // solo se siamo davvero nel primo minuto dell'ora
      if (ora.getMinutes() === 0 && document.visibilityState === "visible") batti(rintocchi(ora));
      programmaOra();
    }, prossima - adesso + 50);
  }

  aggiornaLancette();
  setInterval(function () { if (document.visibilityState === "visible") aggiornaLancette(); }, 30000);
  programmaOra();
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { aggiornaLancette(); programmaOra(); }
  });

  // Per provarlo dalla console del browser: GNOMO.cucu.prova(3)
  cfg.prova = batti;
  cfg.rintocchi = rintocchi;
})();
