/* ==========================================================================
   El Gnomo — CUCKOO CLOCK
   - on the hour it calls as many times as the hour (12-hour format: at 15
     three times, at noon twelve), only if the page is visible
   - clicking the clock: a single «cucù»
   - sound on by default, synthesized (no audio file): on the hour it tries
     to play by itself, without a click. If the browser blocks audio (which
     happens until the visitor has interacted with the site, unless the site
     has autoplay permission) the cuckoo still comes out, silently, and the
     sound unlocks on the first click or tap
   - sound is always on for every page; the button next to the clock mutes
     it only while you stay on the page
   Settings in content/site.js → GNOMO.cuckoo
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.GNOMO.cuckoo || {};
  var widget = document.querySelector(".cuckoo");
  if (!widget) return;
  var clock = widget.querySelector(".cuckoo__clock");
  var soundButton = widget.querySelector(".cuckoo__sound");
  var announcer = widget.querySelector("[data-cuckoo-announce]");
  var hourHand = widget.querySelector(".clock-house__hour-hand");
  var minuteHand = widget.querySelector(".clock-house__minute-hand");
  var period = +cfg.periodMs || 1300;
  var DOOR_OPEN_MS = 450;   // ms to open the door before the first «cucù»
  widget.style.setProperty("--cuckoo-period", period + "ms");

  /* ---------- Hours and hands ------------------------------------------ */
  // Number of calls for an hour: 0 → 12, 13 → 1, 12 → 12
  function chimes(date) { return date.getHours() % 12 || 12; }

  function updateHands() {
    var now = new Date();
    var m = now.getMinutes();
    var h = (now.getHours() % 12) + m / 60;
    // (24, 46) is the centre of the dial drawn in layout.js
    hourHand.setAttribute("transform", "rotate(" + (h * 30) + " 24 46)");
    minuteHand.setAttribute("transform", "rotate(" + (m * 6) + " 24 46)");
  }

  /* ---------- Audio -----------------------------------------------------
     Browsers only let a page play sound after the visitor has touched it at
     least once (click, tap or key). Every gesture on the page unlocks audio;
     until that happens the sound button signals it and, if the hour strikes,
     the bubble invites a tap: the remaining calls play immediately. */
  var audio = null;
  var soundOn = true; // always on when the page opens
  // Older versions remembered «sound off» under this key: clear that choice
  try { localStorage.removeItem("gnomo-cucu-muto"); } catch (e) { /* storage not available */ }

  function createAudio() {
    if (audio) return audio;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audio = new AudioCtx();
    return audio;
  }
  function audioReady() { return !!(audio && audio.state === "running"); }

  // Inside a visitor gesture: unlocks audio (with a silent sound, which is
  // also needed on iPhone). Returns a promise resolved when it can play.
  function unlockAudio() {
    if (!createAudio()) return Promise.resolve(false);
    if (audioReady()) return Promise.resolve(true);
    try {
      var source = audio.createBufferSource();
      source.buffer = audio.createBuffer(1, 1, 22050);
      source.connect(audio.destination);
      source.start(0);
    } catch (e) { /* nothing */ }
    return audio.resume().then(audioReady, function () { return false; });
  }
  // Without a gesture (on the hour): asks the browser to play.
  // Resolves true if audio starts shortly, false if the browser blocks it.
  function tryAudio() {
    if (!createAudio()) return Promise.resolve(false);
    if (audioReady()) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok) { if (!done) { done = true; resolve(ok); } }
      try { audio.resume().then(function () { finish(audioReady()); }, function () { finish(false); }); }
      catch (e) { finish(false); }
      setTimeout(function () { finish(audioReady()); }, 250);
    });
  }

  // Schedules one «cucù» (two notes) at time t of the audio context ctx
  function playNote(t, ctx) {
    ctx = ctx || audio;
    var volume = Math.min(Math.max(+cfg.volume || 0.18, 0), 1);
    (cfg.notes || []).forEach(function (n) {
      var start = t + n.start;
      var osc = ctx.createOscillator();
      var filter = ctx.createBiquadFilter();
      var gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.frequency * 1.02, start);
      osc.frequency.exponentialRampToValueAtTime(n.frequency, start + 0.05);
      filter.type = "lowpass";
      filter.frequency.value = 1600;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + n.duration);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + n.duration + 0.05);
    });
  }

  // Shows on the button when the sound is waiting for a tap to start
  function updateUnlockState() {
    var waiting = soundOn && !audioReady();
    widget.classList.toggle("needs-sound-unlock", waiting);
    soundButton.title = !soundOn ? "Suono del cucù: disattivato"
      : waiting ? "Suono del cucù: tocca un punto qualsiasi della pagina per attivarlo"
      : "Suono del cucù: attivo";
  }

  /* ---------- Calls ----------------------------------------------------- */
  var current = null;   // calls in progress: { n, startedAt, played }
  var timers = [];

  // Plays the (still upcoming) calls of the current sequence
  function playChimes(c) {
    updateUnlockState();
    if (!c || c.played || !soundOn || !audioReady()) return;
    c.played = true;
    widget.classList.remove("is-sound-blocked");
    var now = Date.now();
    for (var j = 0; j < c.n; j++) {
      var inMs = c.startedAt + DOOR_OPEN_MS + j * period - now; // ms from now
      if (inMs >= -60) playNote(audio.currentTime + Math.max(0, inMs) / 1000);
    }
  }

  // Builds an audio file (WAV) with the calls on the fly and plays it as a
  // normal <audio> element. Resolves true if the browser lets it start.
  function playAsFile(c) {
    if (!window.Audio || !window.Blob || !window.URL) return Promise.resolve(false);
    var url = URL.createObjectURL(new Blob([wav(synthesize(c.n), 22050)], { type: "audio/wav" }));
    var player = new Audio(url);
    player.addEventListener("ended", function () { URL.revokeObjectURL(url); });
    var playing;
    try {
      player.currentTime = Math.max(0, (Date.now() - c.startedAt) / 1000); // stays in time with the animation
      playing = player.play();
    } catch (e) { return Promise.resolve(false); }
    if (!playing || !playing.then) return Promise.resolve(true);
    return playing.then(function () { c.played = true; widget.classList.remove("is-sound-blocked"); return true; },
                        function () { URL.revokeObjectURL(url); return false; });
  }
  // Computes the samples of the calls: the same two notes (triangle wave,
  // soft attack, low-pass filter) used by the browser's audio engine
  function synthesize(n) {
    var rate = 22050;
    var total = Math.ceil((DOOR_OPEN_MS / 1000 + n * period / 1000 + 0.5) * rate);
    var samples = new Float32Array(total);
    var volume = Math.min(Math.max(+cfg.volume || 0.18, 0), 1);
    for (var k = 0; k < n; k++) {
      (cfg.notes || []).forEach(function (note) {
        var start = Math.round((DOOR_OPEN_MS / 1000 + k * period / 1000 + note.start) * rate);
        var length = Math.round((note.duration + 0.05) * rate);
        var phase = 0, filtered = 0, alpha = 1 - Math.exp(-2 * Math.PI * 1600 / rate);
        for (var i = 0; i < length && start + i < total; i++) {
          var t = i / rate;
          var f = note.frequency * (t < 0.05 ? 1.02 - 0.02 * t / 0.05 : 1);
          phase = (phase + f / rate) % 1;
          var wave = 1 - 4 * Math.abs(phase - 0.5);                       // triangle
          var envelope = t < 0.03 ? t / 0.03 : Math.exp(-6.9 * (t - 0.03) / Math.max(0.01, note.duration - 0.03));
          filtered += alpha * (wave - filtered);                          // low-pass
          samples[start + i] += filtered * envelope * volume;
        }
      });
    }
    return samples;
  }
  // Converts the computed sound into a 16-bit mono WAV file
  function wav(samples, rate) {
    var view = new DataView(new ArrayBuffer(44 + samples.length * 2));
    function writeText(pos, t) { for (var i = 0; i < t.length; i++) view.setUint8(pos + i, t.charCodeAt(i)); }
    writeText(0, "RIFF"); view.setUint32(4, 36 + samples.length * 2, true); writeText(8, "WAVE");
    writeText(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    writeText(36, "data"); view.setUint32(40, samples.length * 2, true);
    for (var i = 0; i < samples.length; i++) {
      var v = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true);
    }
    return view.buffer;
  }

  // The door opens once, the bird comes out n times, then it closes again
  function strike(n) {
    n = Math.max(1, Math.min(12, Math.round(+n) || 1));
    if (current) return;
    var c = current = { n: n, startedAt: Date.now(), played: false };
    widget.setAttribute("data-calls", "0");
    widget.classList.add("is-open");
    if (announcer) announcer.textContent = "Cucù: " + n + (n === 1 ? " rintocco" : " rintocchi");

    if (soundOn) {
      tryAudio().then(function (ok) {
        if (ok) { playChimes(c); return; }
        // Second attempt: a normal audio file, which browsers with autoplay
        // permission (Brave, Firefox, Safari, Edge) let play
        playAsFile(c).then(function (succeeded) {
          if (!succeeded && current === c && !c.played) widget.classList.add("is-sound-blocked"); // the bubble invites a tap
        });
      });
    }
    for (var i = 0; i < n; i++) {
      timers.push(setTimeout(call.bind(null, i + 1), DOOR_OPEN_MS + i * period));
    }
    timers.push(setTimeout(function () {
      widget.classList.remove("is-open", "is-calling", "is-sound-blocked");
      current = null;
      timers = [];
    }, DOOR_OPEN_MS + n * period));
  }

  function call(k) {
    widget.setAttribute("data-calls", String(k));
    widget.classList.remove("is-calling");
    void widget.offsetWidth; // restarts the animation of each «cucù»
    widget.classList.add("is-calling");
  }

  // Every gesture on the page unlocks audio; if the cuckoo is already calling
  // silently, the remaining calls play immediately
  ["pointerdown", "keydown", "touchend"].forEach(function (type) {
    document.addEventListener(type, function () {
      if (!soundOn || audioReady()) return;
      unlockAudio().then(function () { playChimes(current); updateUnlockState(); });
    }, { capture: true });
  });

  // Click on the clock: a single «cucù»
  clock.addEventListener("click", function () {
    strike(1);
  });

  /* ---------- Sound button --------------------------------------------- */
  function showSoundState() {
    soundButton.setAttribute("aria-pressed", String(soundOn));
    updateUnlockState();
  }
  soundButton.addEventListener("click", function () {
    soundOn = !soundOn;
    // Prepare the audio right away: if the browser allows it, it starts
    // already unlocked, otherwise it waits for the first tap
    if (createAudio()) {
      if (audio.addEventListener) audio.addEventListener("statechange", updateUnlockState);
      try { audio.resume().then(updateUnlockState, function () { /* keep waiting */ }); } catch (e) { /* nothing */ }
    }
    showSoundState();
    if (soundOn) strike(1); // a single test «cucù» (audio unlocks with this same click)
  });
  showSoundState();

  /* ---------- Every hour on the hour ----------------------------------- */
  var hourTimer = null;
  function scheduleHour() {
    clearTimeout(hourTimer);
    if (!cfg.onTheHour) return;
    var now = new Date();
    var next = new Date(now);
    next.setHours(now.getHours() + 1, 0, 0, 0);
    hourTimer = setTimeout(function () {
      var time = new Date();
      updateHands();
      // The timer may fire late (background tabs): only strike if we really
      // are in the first minute of the hour
      if (time.getMinutes() === 0 && document.visibilityState === "visible") strike(chimes(time));
      scheduleHour();
    }, next - now + 50);
  }

  updateHands();
  setInterval(function () { if (document.visibilityState === "visible") updateHands(); }, 30000);
  scheduleHour();
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { updateHands(); scheduleHour(); }
  });

  // To try it from the browser console: GNOMO.cuckoo.test(3)
  cfg.test = strike;
  cfg.chimes = chimes;
})();
