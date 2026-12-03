/* ==========================================================================
   El Gnomo — LATEST ARRIVALS (demo data)

   Each post has:
   - id        unique identifier (lowercase letters, numbers and hyphens
               only).
   - date      "YYYY-MM-DD". The order on the site follows the date:
               the homepage automatically shows the 4 most recent.
   - caption   optional (use null to hide it)
   - photos    one or more images. For each one:
                 src          path from the site root folder, or null
                              to show a placeholder
                 alt          description for people who can't see the image
                 placeholder  placeholder label (if src is null)

   To add a post, copy a { ... } block, paste it at the top of the list
   and change the values.
   ========================================================================== */
window.GNOMO = window.GNOMO || {};

GNOMO.arrivals = [
  {
    id: "cuckoo-clocks",
    date: "2026-11-27",
    caption: "Una parete di orologi a cucù",
    photos: [
      { src: "assets/img/photos/cuckoo-clock-wall.jpg", alt: "Parete coperta di orologi a cucù in legno intagliato, di forme e misure diverse" },
      { src: "assets/img/photos/cuckoo-clocks.jpg", alt: "Orologi a cucù a forma di casetta, con pigne e pendoli, appesi alla parete" }
    ]
  },
  {
    id: "beer-steins",
    date: "2026-11-22",
    caption: "Boccali decorati, dai piccoli ai giganti",
    photos: [
      { src: "assets/img/photos/beer-steins.jpg", alt: "Scaffali pieni di boccali da birra decorati con coperchio" },
      { src: "assets/img/photos/browsing-the-shop.jpg", alt: "Una parete di boccali e una di piatti decorati in un angolo del negozio" }
    ]
  },
  {
    id: "home-textiles",
    date: "2026-11-18",
    caption: "Tovaglie e tessuti per la casa",
    photos: [
      { src: "assets/img/photos/alpine-tablecloths.jpg", alt: "Tovaglie con motivi alpini blu e a quadri rossi distese sul bancone" },
      { src: "assets/img/photos/cushions-and-knitwear.jpg", alt: "Cuscini e una tovaglia con paesaggio di montagna, davanti agli scaffali di maglieria" }
    ]
  },
  {
    id: "rag-dolls",
    date: "2026-11-12",
    caption: "Anche per i più piccoli",
    photos: [
      { src: "assets/img/photos/for-the-little-ones.jpg", alt: "Bambole di pezza colorate con le trecce, sistemate su un tavolo" }
    ]
  },
  {
    id: "dreamcatchers",
    date: "2026-11-05",
    caption: null,
    photos: [
      { src: "assets/img/photos/dreamcatchers.jpg", alt: "Acchiappasogni e scacciapensieri appesi al soffitto vicino all'ingresso" }
    ]
  },
  {
    id: "shelf-tour",
    date: "2026-10-29",
    caption: "Un giro tra gli scaffali",
    photos: [
      { src: "assets/img/photos/wooden-shelves.jpg", alt: "Scaffali di legno con oggetti decorativi e un tavolo centrale con tovaglie" },
      { src: "assets/img/photos/shop.jpg", alt: "Espositori di cartoline e souvenir all'interno del negozio" },
      { src: "assets/img/photos/shop-interior.jpg", alt: "Il bancone del negozio, con oggetti appesi al soffitto e vetrine" }
    ]
  },
  {
    id: "placeholder-example",
    date: "2026-10-20",
    caption: "[Didascalia del prossimo arrivo]",
    photos: [
      { src: null, placeholder: "Foto ultimo arrivo", alt: "" },
      { src: null, placeholder: "Foto dettaglio", alt: "" }
    ]
  }
];
