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
  indirizzo: ["[Via e numero civico]", "[CAP] Caprile"],

  // Orari: aggiungete o togliete righe a piacere
  orari: [
    { giorni: "[Giorni di apertura]", ore: "[Orario]" },
    { giorni: "[Giorno di chiusura]", ore: "[Chiuso / orario ridotto]" }
  ],
  noteOrari: "[Eventuali orari stagionali]",

  // Chiusure straordinarie (ferie, festività...). Lasciate [] se non ce ne sono.
  chiusure: ["[Date di eventuali chiusure straordinarie]"],

  // tipo: "telefono" o "email" diventano link cliccabili quando il valore è reale
  contatti: [
    { etichetta: "Telefono", valore: "[Numero di telefono]", tipo: "telefono" },
    { etichetta: "Email", valore: "[Indirizzo email]", tipo: "email" }
  ]
};

/* Menu principale.
   href è relativo alla cartella principale del sito.
   «Blog» porta alla sezione del blog in homepage (non c'è ancora una pagina dedicata). */
GNOMO.menu = [
  { id: "el-gnomo", etichetta: "Il negozio", href: "el-gnomo/" },
  { id: "ultimi-arrivi", etichetta: "Ultimi arrivi", href: "ultimi-arrivi/" },
  { id: "blog", etichetta: "Blog", href: "#diario" },
  { id: "come-trovarci", etichetta: "Come trovarci", href: "come-trovarci/" }
];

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
  testoEsteso: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, vestibulum id ligula porta felis euismod semper.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Nullam quis risus eget urna mollis ornare vel eu leo."
  ],
  cta: { etichetta: "Conosciamoci meglio", href: "el-gnomo/#chi-vi-accoglie" }
};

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
