/* ==========================================================================
   El Gnomo — SHARED CONTENT
   Shop details, menu, the person in the shop, weather and cuckoo clock.
   Edit this file without touching the site logic.

   Convention: text inside [square brackets] is a PLACEHOLDER and is shown
   in dashed italics. Replace it with the real data (without the brackets)
   and it becomes normal text.

   Image paths: relative to the site root folder (where index.html is),
   for example "assets/img/photos/shop-interior.jpg".
   Use null to show a graphic placeholder.
   ========================================================================== */
window.GNOMO = window.GNOMO || {};

GNOMO.shop = {
  name: "El Gnomo",
  tagline: "Regali e souvenir a Caprile, nelle Dolomiti",

  // One line per item
  address: ["Piazza O. Dogliani, 2", "32022 Caprile di Alleghe (BL)"],

  // Opening hours: add or remove rows as needed
  hours: [
    { days: "Lunedì e martedì", times: "9:00–12:00 · 15:00–19:00" },
    { days: "Da mercoledì a venerdì", times: "8:30–12:00 · 15:00–19:00" },
    { days: "Sabato", times: "8:30–12:30 · 15:00–19:00" },
    { days: "Domenica", times: "9:00–12:30 · 15:00–19:00" }
  ],
  hoursNote: "",             // e.g. "In bassa stagione orari ridotti"; "" to show nothing

  // Special closures (holidays, festivities...), e.g. ["Dal 7 al 21 gennaio"].
  // With [] the block does not appear on the Find us page.
  closures: [],

  // type: "phone" or "email" become clickable links when the value is real.
  // Source: the shop's public listing on visitdolomitibellunesi.com
  // (to be confirmed with the shop).
  contacts: [
    { label: "Telefono", value: "+39 339 847 9486", type: "phone" },
    { label: "Email", value: "elgnomo1992@gmail.com", type: "email" }
  ]
};

/* The shop's social profiles.
   url: null shows the profile as a placeholder (not clickable). */
GNOMO.social = [
  { network: "facebook", label: "Facebook", name: "elgnomo1992", url: "https://www.facebook.com/elgnomo1992" },
  { network: "tiktok", label: "TikTok", name: "el_gnomo_souvenir", url: "https://www.tiktok.com/@el_gnomo_souvenir" }
];

/* Map on the Find us page (Google Maps, no API key).
   query: the text you would type in the Google Maps search box. */
GNOMO.map = {
  query: "Piazza Ottavio Dogliani 2, 32022 Caprile BL",
  zoom: 16
};

/* Main menu. href is relative to the site root folder.
   The blog has been removed for now: the version with the blog is in
   archive/2026-12-03-with-blog-and-form/ */
GNOMO.menu = [
  { id: "the-shop", label: "Il negozio", href: "the-shop/", description: "Storia, oggetti e staff" },
  { id: "latest-arrivals", label: "Ultimi arrivi", href: "latest-arrivals/", description: "Le novità in negozio" },
  { id: "find-us", label: "Come trovarci", href: "find-us/", description: "Indirizzo, orari e mappa" }
];
// description: the small line on the arrows of the «Ti aspettiamo» signpost,
// at the bottom of the inner pages (the signpost always points to the other pages)

/* Reviews (box on the homepage) */
GNOMO.reviews = {
  site: "Tripadvisor",
  rating: 4.8,               // average rating, out of 5 (update by hand)
  url: "https://www.tripadvisor.com/Attraction_Review-g194667-d12273253-Reviews-El_Gnomo_Souvenir-Alleghe_Province_of_Belluno_Veneto.html"
};

/* Who works in the shop.
   Used in the homepage band and on the The shop page:
   to change person just edit this block. */
GNOMO.person = {
  name: "Manuel",
  photo: null,                      // e.g. "assets/img/photos/manuel.jpg"
  photoAlt: "Manuel nel negozio El Gnomo",
  photoPlaceholder: "Foto Manuel",
  eyebrow: "Chi vi accoglie",
  title: "Una faccia amica dietro il bancone",
  text: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla."
  ],
  // On the The shop page Manuel has his own title and text, different from the homepage
  pageTitle: "Chi è Manuel",
  extendedText: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla, vestibulum id ligula porta felis euismod semper.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Nullam quis risus eget urna mollis ornare vel eu leo."
  ],
  cta: { label: "Conosciamoci meglio", href: "the-shop/#staff" }
};

/* The staff (The shop page, below Manuel's letter).
   One card per person: these are PLACEHOLDERS, replace the data in
   square brackets or remove the cards you don't need.
   With an empty list ( [] ) only Manuel remains. */
GNOMO.staff = [
  { name: "[Nome]", role: "[Ruolo in negozio]", photo: null, text: "[Due righe di presentazione]" },
  { name: "[Nome]", role: "[Ruolo in negozio]", photo: null, text: "[Due righe di presentazione]" }
];

/* Demo weather: no connection to external services.
   icon: "sun", "sun-clouds", "clouds", "snow" */
GNOMO.weather = {
  place: "Caprile",
  temperature: 3,
  icon: "sun-clouds",
  description: "poco nuvoloso",
  note: "esempio"            // visible label marking the data as a demo
};

/* Cuckoo clock in the header.
   Like a real cuckoo clock: on the hour it calls as many times as the hour
   (at 3 and 15 three times, at noon and midnight twelve).
   Sound is always on when a page opens and plays by itself on the hour;
   the button next to the clock mutes it only while you stay on the page.
   If the browser blocks autoplay, the cuckoo comes out silently. */
GNOMO.cuckoo = {
  onTheHour: true,           // call every hour (only if the page is visible)
  periodMs: 1300,            // time between one «cucù» and the next
  volume: 0.18,              // 0 – 1
  // Each «cucù» is two descending notes, synthesized on the fly (no audio file)
  notes: [
    { frequency: 740, start: 0.05, duration: 0.22 },
    { frequency: 587, start: 0.42, duration: 0.36 }
  ]
};
