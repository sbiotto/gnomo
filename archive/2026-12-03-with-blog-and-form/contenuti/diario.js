/* ==========================================================================
   El Gnomo — BLOG (voce «Blog» del menu)

   Ogni voce ha: id (stabile: è l'indirizzo dell'articolo, articolo/?id=...),
   categoria, titolo, immagine (src oppure null per il segnaposto), estratto
   (mostrato in homepage e come introduzione) e testo dell'articolo (un
   paragrafo per elemento). I testi sono dimostrativi (lorem ipsum).
   ========================================================================== */
window.GNOMO = window.GNOMO || {};

GNOMO.diario = [
  {
    id: "cosa-vedere-caprile",
    categoria: "Dintorni",
    titolo: "Due passi a Caprile: cosa vedere in paese e nei dintorni",
    immagine: { src: "Caprile-3-1038x576.webp", alt: "Una via di Caprile tra case con balconi in legno, con le Dolomiti sullo sfondo" },
    estratto: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper, sed posuere consectetur est at lobortis.",
    testo: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Sed posuere consectetur est at lobortis, maecenas faucibus mollis interdum.",
      "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec sed odio dui, nulla vitae elit libero, a pharetra augue."
    ]
  },
  {
    id: "arte-orologi-cucu",
    categoria: "Mestieri",
    titolo: "Il mestiere dietro lo sportellino: l'arte degli orologi a cucù",
    immagine: { src: "orologi-cucu.jpg", alt: "Orologi a cucù a forma di casetta appesi alla parete" },
    estratto: "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.",
    testo: [
      "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.",
      "Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor, integer posuere erat a ante venenatis dapibus posuere velit aliquet."
    ]
  },
  {
    id: "miti-leggende-dolomiti",
    categoria: "Leggende",
    titolo: "Rocce che si accendono al tramonto: miti e leggende delle Dolomiti",
    immagine: { src: "gnomi-attorno-al-fuoco.jpg", alt: "Illustrazione: gnomi che ballano in cerchio attorno a un fuoco, in un bosco innevato" },
    estratto: "Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla.",
    testo: [
      "Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
      "Maecenas sed diam eget risus varius blandit sit amet non magna. Praesent commodo cursus magna, vel scelerisque nisl consectetur et."
    ]
  }
];
