/* ==========================================================================
   El Gnomo — CONTENUTI CONDIVISI
   Dati del negozio, menu, persona in negozio, meteo e cucù.
   Questo file si modifica senza toccare la logica del sito.

   Convenzione: i testi tra [parentesi quadre] sono SEGNAPOSTO e vengono
   mostrati in corsivo tratteggiato. Sostituiteli con i dati reali
   (senza parentesi) e diventeranno testo normale.

   Percorsi delle immagini: relativi alla cartella principale del sito
   (dove si trova index.html), per esempio "negozio interno.jpg".
   Scrivete null per mostrare un segnaposto grafico.
   ========================================================================== */
window.GNOMO = window.GNOMO || {};

GNOMO.negozio = {
  nome: "El Gnomo",
  motto: "Regali e souvenir a Caprile, nelle Dolomiti",

  // Una riga per elemento
  indirizzo: ["Piazza O. Dogliani, 2", "32022 Caprile di Alleghe (BL)"],

  // Orari: aggiungete o togliete righe a piacere
  orari: [
    { giorni: "Lunedì e martedì", ore: "9:00–12:00 · 15:00–19:00" },
    { giorni: "Da mercoledì a venerdì", ore: "8:30–12:00 · 15:00–19:00" },
    { giorni: "Sabato", ore: "8:30–12:30 · 15:00–19:00" },
    { giorni: "Domenica", ore: "9:00–12:30 · 15:00–19:00" }
  ],
  noteOrari: "",             // es. "In bassa stagione orari ridotti"; "" per non mostrare nulla

  // Chiusure straordinarie (ferie, festività...), es. ["Dal 7 al 21 gennaio"].
  // Con [] il blocco non compare nella pagina Come trovarci.
  chiusure: [],

  // tipo: "telefono" o "email" diventano link cliccabili quando il valore è reale.
  // Fonte: scheda pubblica del negozio su visitdolomitibellunesi.com
  // (da confermare con il negozio).
  contatti: [
    { etichetta: "Telefono", valore: "+39 339 847 9486", tipo: "telefono" },
    { etichetta: "Email", valore: "elgnomo1992@gmail.com", tipo: "email" }
  ]
};

/* Profili social del negozio.
   url: null mostra il profilo come segnaposto (non cliccabile). */
GNOMO.social = [
  { rete: "facebook", etichetta: "Facebook", nome: "elgnomo1992", url: "https://www.facebook.com/elgnomo1992" },
  { rete: "tiktok", etichetta: "TikTok", nome: "el_gnomo_souvenir", url: "https://www.tiktok.com/@el_gnomo_souvenir" }
];

/* Mappa della pagina Come trovarci (Google Maps, senza chiave).
   ricerca: il testo che si scriverebbe nella casella di Google Maps. */
GNOMO.mappa = {
  ricerca: "Piazza Ottavio Dogliani 2, 32022 Caprile BL",
  zoom: 16
};

/* Menu principale. href è relativo alla cartella principale del sito.
   Il blog è stato tolto per ora: la versione con il blog è in
   versioni/2026-12-03-con-blog-e-modulo/ */
GNOMO.menu = [
  { id: "el-gnomo", etichetta: "Il negozio", href: "el-gnomo/", descrizione: "Storia, oggetti e staff" },
  { id: "ultimi-arrivi", etichetta: "Ultimi arrivi", href: "ultimi-arrivi/", descrizione: "Le novità in negozio" },
  { id: "come-trovarci", etichetta: "Come trovarci", href: "come-trovarci/", descrizione: "Indirizzo, orari e mappa" }
];
// descrizione: la riga piccola sulle frecce del cartello «Ti aspettiamo»,
// in fondo alle pagine interne (il cartello indica sempre le altre pagine)

/* Recensioni (box in homepage) */
GNOMO.recensioni = {
  sito: "Tripadvisor",
  voto: 4.8,                 // media delle recensioni, su 5 (da aggiornare a mano)
  url: "https://www.tripadvisor.com/Attraction_Review-g194667-d12273253-Reviews-El_Gnomo_Souvenir-Alleghe_Province_of_Belluno_Veneto.html"
};

/* Chi lavora in negozio.
   Usato nella fascia della homepage e nella pagina Il negozio:
   per cambiare persona basta modificare questo blocco. */
GNOMO.persona = {
  nome: "Manuel",
  foto: null,                       // es. "manuel.jpg"
  fotoAlt: "Manuel nel negozio El Gnomo",
  segnapostoFoto: "Foto Manuel",
  occhiello: "Chi vi accoglie",
  titolo: "Una faccia amica dietro il bancone",
  testo: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla."
  ],
  // Nella pagina Il negozio Manuel ha un titolo e un testo suoi, diversi dalla homepage
  titoloPagina: "Chi è Manuel",
  testoEsteso: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, vestibulum id ligula porta felis euismod semper.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Nullam quis risus eget urna mollis ornare vel eu leo."
  ],
  cta: { etichetta: "Conosciamoci meglio", href: "el-gnomo/#staff" }
};

/* Lo staff (pagina Il negozio, sotto la lettera di Manuel).
   Una scheda per ogni persona: sono SEGNAPOSTO, sostituite i dati tra
   parentesi quadre oppure togliete le schede che non servono.
   Con l'elenco vuoto ( [] ) resta solo Manuel. */
GNOMO.staff = [
  { nome: "[Nome]", ruolo: "[Ruolo in negozio]", foto: null, testo: "[Due righe di presentazione]" },
  { nome: "[Nome]", ruolo: "[Ruolo in negozio]", foto: null, testo: "[Due righe di presentazione]" }
];

/* Meteo dimostrativo: nessun collegamento a servizi esterni.
   icona: "sole", "sole-nuvole", "nuvole", "neve" */
GNOMO.meteo = {
  localita: "Caprile",
  temperatura: 3,
  icona: "sole-nuvole",
  descrizione: "poco nuvoloso",
  nota: "esempio"            // etichetta visibile che segnala il dato dimostrativo
};

/* Orologio a cucù dell'intestazione.
   Come un vero cucù: allo scoccare di ogni ora chiama tante volte quante
   sono le ore (alle 3 e alle 15 tre volte, a mezzogiorno e mezzanotte dodici).
   Il suono è sempre acceso all'apertura di ogni pagina e allo scoccare
   dell'ora parte da solo; il pulsante accanto all'orologio lo spegne solo
   finché si resta sulla pagina.
   Se il browser blocca l'audio automatico, il cucù si affaccia in silenzio. */
GNOMO.cucu = {
  allOraEsatta: true,        // chiama a ogni ora (solo se la pagina è visibile)
  periodoMs: 1300,           // tempo tra un «cucù» e il successivo
  volume: 0.18,              // 0 – 1
  // Ogni «cucù» sono due note discendenti, sintetizzate al momento (nessun file audio)
  note: [
    { frequenza: 740, inizio: 0.05, durata: 0.22 },
    { frequenza: 587, inizio: 0.42, durata: 0.36 }
  ]
};
