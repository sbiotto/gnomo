/* ==========================================================================
   El Gnomo — ULTIMI ARRIVI (dati dimostrativi)

   Ogni pubblicazione ha:
   - id          identificativo stabile e unico (solo lettere minuscole,
                 numeri e trattini). Serve al modulo di contatto per sapere
                 di quale pubblicazione si parla: non cambiatelo dopo averla
                 pubblicata.
   - data        "AAAA-MM-GG". L'ordine sul sito segue la data:
                 la homepage mostra automaticamente le 4 più recenti.
   - didascalia  facoltativa (scrivete null per non mostrarla)
   - foto        una o più immagini. Per ognuna:
                   src  percorso dalla cartella principale, oppure null
                        per mostrare un segnaposto
                   alt  descrizione per chi non vede l'immagine
                   segnaposto  etichetta del segnaposto (se src è null)

   Per aggiungere una pubblicazione copiate un blocco { ... },
   incollatelo in cima all'elenco e cambiate i valori.
   ========================================================================== */
window.GNOMO = window.GNOMO || {};

GNOMO.arrivi = [
  {
    id: "orologi-cucu",
    data: "2026-11-27",
    didascalia: "Una parete di orologi a cucù",
    foto: [
      { src: "cucu.jpg", alt: "Parete coperta di orologi a cucù in legno intagliato, di forme e misure diverse" },
      { src: "orologi-cucu.jpg", alt: "Orologi a cucù a forma di casetta, con pigne e pendoli, appesi alla parete" }
    ]
  },
  {
    id: "boccali-birra",
    data: "2026-11-22",
    didascalia: "Boccali decorati, dai piccoli ai giganti",
    foto: [
      { src: "boccali.jpg", alt: "Scaffali pieni di boccali da birra decorati con coperchio" },
      { src: "girando-nel-negozio.jpg", alt: "Una parete di boccali e una di piatti decorati in un angolo del negozio" }
    ]
  },
  {
    id: "tessuti-casa",
    data: "2026-11-18",
    didascalia: "Tovaglie e tessuti per la casa",
    foto: [
      { src: "caption (3).jpg", alt: "Tovaglie con motivi alpini blu e a quadri rossi distese sul bancone" },
      { src: "caption (2).jpg", alt: "Cuscini e una tovaglia con paesaggio di montagna, davanti agli scaffali di maglieria" }
    ]
  },
  {
    id: "bambole-pezza",
    data: "2026-11-12",
    didascalia: "Anche per i più piccoli",
    foto: [
      { src: "anche-per-i-piu-piccoli.jpg", alt: "Bambole di pezza colorate con le trecce, sistemate su un tavolo" }
    ]
  },
  {
    id: "acchiappasogni",
    data: "2026-11-05",
    didascalia: null,
    foto: [
      { src: "caption (1).jpg", alt: "Acchiappasogni e scacciapensieri appesi al soffitto vicino all'ingresso" }
    ]
  },
  {
    id: "giro-scaffali",
    data: "2026-10-29",
    didascalia: "Un giro tra gli scaffali",
    foto: [
      { src: "caption.jpg", alt: "Scaffali di legno con oggetti decorativi e un tavolo centrale con tovaglie" },
      { src: "negozio.jpg", alt: "Espositori di cartoline e souvenir all'interno del negozio" },
      { src: "negozio interno.jpg", alt: "Il bancone del negozio, con oggetti appesi al soffitto e vetrine" }
    ]
  },
  {
    id: "esempio-segnaposto",
    data: "2026-10-20",
    didascalia: "[Didascalia del prossimo arrivo]",
    foto: [
      { src: null, segnaposto: "Foto ultimo arrivo", alt: "" },
      { src: null, segnaposto: "Foto dettaglio", alt: "" }
    ]
  }
];
