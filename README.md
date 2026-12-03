# El Gnomo — mockup navigabile

Proposta di sito per El Gnomo, negozio di regali e souvenir a Caprile.
È un mockup dimostrativo di un **sito vetrina semplice**, da mostrare a Manuel come base di partenza: niente backend, niente invio di dati. L'unico servizio esterno è la mappa di Google nella pagina Come trovarci.
HTML, CSS e JavaScript semplici, senza framework né installazioni.

## Versioni precedenti

Nella cartella `versioni/` ci sono copie complete delle versioni precedenti, da riprendere se Manuel vorrà ampliare il sito:

- `versioni/2026-12-03-con-blog-e-modulo/`: la versione con il **blog** (sezione in homepage, voce di menu e pagina `articolo/`) e il **modulo di contatto** collegato alle foto degli Ultimi arrivi («Chiedi informazioni»). Con il server acceso si apre da **http://localhost:8000/versioni/2026-12-03-con-blog-e-modulo/**.

Per reintrodurre il blog servono da quella copia `articolo/`, `contenuti/diario.js`, `assets/js/diario.js`, la sezione `#diario` di `index.html`, la voce «Blog» in `GNOMO.menu` e le regole CSS «D. Diario», «Articolo del blog» e «D. Blog» di `stile.css`. Per il modulo: `assets/js/modulo.js`, il `<form>` di `index.html` e le regole CSS del modulo.

## Aprire il mockup

Dalla cartella del progetto:

```
python3 servi.py
```

poi aprite **http://localhost:8000** nel browser.
`servi.py` è un piccolo server che dice al browser di non conservare copie vecchie delle pagine: dopo ogni modifica basta ricaricare. Con `python3 -m http.server 8000` il sito funziona lo stesso, ma il browser può continuare a mostrare versioni vecchie delle pagine interne.

La versione archiviata (vedi sotto) ha in basso un'etichetta rossa «Versione archiviata», per non confonderla con il sito attuale.
Il server serve perché i link del menu puntano a cartelle (`/el-gnomo/`, `/ultimi-arrivi/`, `/come-trovarci/`).

## Dove si modifica cosa

| Cosa | File |
|---|---|
| Testi, titoli e pulsanti di ogni pagina | `index.html`, `el-gnomo/index.html`, `ultimi-arrivi/index.html`, `come-trovarci/index.html` |
| Voci del menu | `contenuti/sito.js` → `GNOMO.menu` |
| Indirizzo, orari, chiusure, contatti (footer, contatti in homepage, Come trovarci) | `contenuti/sito.js` → `GNOMO.negozio` |
| Profili social (banner in homepage e footer) | `contenuti/sito.js` → `GNOMO.social` |
| Pagina delle recensioni (Tripadvisor) | `contenuti/sito.js` → `GNOMO.recensioni` |
| Mappa di Come trovarci | `contenuti/sito.js` → `GNOMO.mappa` |
| Persona in negozio (foto, nome, testi) | `contenuti/sito.js` → `GNOMO.persona` |
| Altre persone dello staff (pagina Il negozio) | `contenuti/sito.js` → `GNOMO.staff` |
| Meteo dimostrativo | `contenuti/sito.js` → `GNOMO.meteo` |
| Cucù (ora esatta, ritmo dei rintocchi, volume, note) | `contenuti/sito.js` → `GNOMO.cucu` |
| Ultimi arrivi | `contenuti/arrivi.js` |
| Colori, caratteri, spaziature | `assets/css/tema.css` |
| Aspetto dei componenti | `assets/css/stile.css` |
| Logica (non serve toccarla per i contenuti) | `assets/js/` |

Testata, menu, footer e lightbox sono componenti unici, condivisi da tutte le pagine.

### Le pagine
- **Homepage:** benvenuto, fascia di Manuel, ultimi arrivi (solo da guardare), recensioni su Tripadvisor (voto medio con le stelline, da aggiornare a mano in `GNOMO.recensioni.voto`, e un pulsante «Leggi le recensioni»), banner dei social (Facebook e TikTok, con tre anteprime video **finte**, fatte con foto del negozio e segnalate come esempio), contatti su una cartolina con due soli pulsanti, «Chiama il negozio» e «Scrivi un’email» (niente modulo). Indirizzo, orari e social restano nel piè di pagina.
- **Il negozio** (cartella `el-gnomo/`): un impianto diverso dalla homepage, in tre parti raggiungibili dall'indice sotto il titolo:
  1. **La storia:** racconto con foto e un «sentiero» a tappe con i segnavia bianco-rossi. Anni e tappe sono segnaposto, da compilare con la storia vera; per aggiungere una tappa si copia un `<li class="sentiero__tappa">`.
  2. **Cosa trovi:** sei cartellini appesi (orologi a cucù, barometri, tovaglie, coltelli, sculture in legno, boccali) e il pulsante «Guarda gli ultimi arrivi».
  3. **Lo staff:** Manuel con ritratto e testo (titolo e testo diversi da quelli della homepage: `titoloPagina` e `testoEsteso` in `GNOMO.persona`), poi le schede delle altre persone.
- **Chiusura di tutte le pagine interne:** «Vieni a curiosare tra gli scaffali», con un cartello da sentiero in legno che indica le altre pagine del menu (le righe piccole sulle frecce sono `descrizione` in `GNOMO.menu`). La frase «aperti tutti i giorni» è in `assets/js/layout.js` (funzione `arrivederci`) e va aggiornata a mano se cambiano gli orari.
- **Logo:** uno gnomo stilizzato visto di fronte (cappello ocra, barba crema, naso rosato), al posto del cappello rosso (troppo natalizio). Lo stesso gnomo, a inchiostro, è nel timbro della prima fascia. È nel codice come `ICONE.cappello` in `assets/js/layout.js`; l'icona della scheda del browser è nel `<link rel="icon">` di ogni pagina.
- **Ultimi arrivi:** galleria per mese; le foto si aprono nella lightbox. «Chiedi informazioni» apre, dentro la lightbox, i pulsanti per chiamare o scrivere al negozio; l'email ha già come oggetto la pubblicazione e la foto guardata. Le foto sono in riquadri grandi, tre per riga sul computer e due sul telefono.
- **Come trovarci:** su una carta dei sentieri disegnata (decorativa e generica, senza luoghi reali, file `assets/img/carta-sentieri.svg`). Sotto il titolo, affiancate e alla stessa altezza, la scheda con indirizzo, orari e contatti e la mappa di Google con «Indicazioni stradali» e «Apri in Google Maps».

### Menu
Le voci sono «Il negozio», «Ultimi arrivi» e «Come trovarci».
Sotto i 1025 px di larghezza il menu diventa a tendina.

### Dati del negozio
I testi tra **[parentesi quadre]** sono segnaposto e compaiono in corsivo tratteggiato.
Scrivete al loro posto il dato reale, senza parentesi.
Telefono ed email diventano link cliccabili quando non sono più segnaposto.

### Sostituire un segnaposto con una foto
Mettete la foto nella cartella principale del sito e indicate il nome del file:
- **Manuel:** in `contenuti/sito.js` → `persona.foto: "manuel.jpg"`.
- **Ultimi arrivi:** in `contenuti/arrivi.js` → `{ src: "nome.jpg", alt: "Descrizione" }`.
- **Pagina Il negozio**, cartellini di «Cosa trovi»: cambiate `src` e `alt` dell'`<img>` in `el-gnomo/index.html`.

### Aggiungere una pubblicazione agli Ultimi arrivi
In `contenuti/arrivi.js` copiate un blocco e incollatelo in cima all'elenco:

```js
{
  id: "presepi-legno",            // unico
  data: "2026-12-04",             // AAAA-MM-GG
  didascalia: "Presepi in legno", // oppure null
  foto: [
    { src: "presepe-1.jpg", alt: "Descrizione della foto" },
    { src: "presepe-2.jpg", alt: "Descrizione della foto" }
  ]
},
```

L'ordine segue la data. La homepage mostra da sola le 4 pubblicazioni più recenti, solo da guardare. La pagina Ultimi arrivi le mostra tutte, divise per mese: lì le foto si aprono nella lightbox, con «Chiedi informazioni» per chiamare o scrivere al negozio.

### Cambiare lo stile
In `assets/css/tema.css` trovate palette, famiglie dei caratteri, dimensioni dei testi e spaziature.
I decori di montagna e artigianali (carta con quadretti fitti come un tessuto e appena stropicciata, timbro e francobolli postali, bordi di carta strappata attorno alla fascia di Manuel e, sul suo fondo, una tovaglia tirolese tono su tono, appena accennata, timbro «NEW» negli Ultimi arrivi, profilo di montagne nel piè di pagina, curve di livello nel benvenuto, linee tremolanti come disegnate a mano, angoli irregolari, cuciture, foto appuntate col nastro a quadretti) stanno tutti nel blocco «TOCCHI DI MONTAGNA» in fondo a `assets/css/stile.css`: togliendolo il sito torna a uno stile più sobrio.
I titoli usano Grenze, un carattere da libro con un accenno di gotico: il file è incluso in `assets/fonts/` (licenza SIL Open Font License, in `OFL-Grenze.txt`), quindi si vede su qualsiasi computer. Per tornare al carattere di prima basta togliere `"Grenze",` da `--font-titoli` in `tema.css`. I testi usano Source Sans 3 se è installato, altrimenti caratteri simili di sistema; per includerlo nel sito mettete i file `.woff2` in `assets/fonts/` e togliete il commento al blocco `@font-face` in `tema.css`.

## Cosa è simulato o ancora da fare

- **Meteo:** il dato è fisso e segnalato come «esempio». Non c'è collegamento a un servizio meteo.
- **Mappa:** è un riquadro di Google Maps senza chiave, costruito come una ricerca per indirizzo (`maps.google.com/maps?q=…&output=embed`). Per spostarla basta cambiare `ricerca` in `GNOMO.mappa`: non serve incollare il codice «Incorpora una mappa» di Google, che ha un formato diverso. Carica contenuti e cookie di Google: sul sito definitivo va citata nell'informativa privacy (oppure caricata solo dopo un clic del visitatore).
- **Cucù:**
  - Funziona come un vero cucù: allo scoccare di ogni ora chiama tante volte quante sono le ore (alle 15 tre volte, a mezzogiorno dodici), solo se la pagina è visibile.
  - Cliccando l'orologio fa un solo «cucù».
  - Il suono è sempre acceso all'apertura di ogni pagina ed è sintetizzato al momento (non c'è un file audio da caricare); il pulsante accanto all'orologio lo spegne solo finché si resta sulla pagina.
  - Attenzione: i browser, e Brave in modo particolare, non lasciano suonare una pagina finché il visitatore non l'ha toccata almeno una volta. Allo scoccare dell'ora il cucù prova due strade: il motore audio del browser e, se è bloccato, un piccolo file audio creato al momento. Se sono bloccate entrambe, il cucù si affaccia in silenzio e il fumetto dice «Tocca per sentirlo»: toccando la pagina, i rintocchi rimasti si sentono subito. Finché il suono è bloccato, il pulsante dell'audio lampeggia piano.
  - Per farlo suonare sempre da solo sul computer del negozio: in Brave aprite `brave://settings/content/autoplay` e aggiungete l'indirizzo del sito tra quelli consentiti (in Firefox, Safari ed Edge la voce si chiama «Riproduzione automatica» nelle impostazioni del sito). In alternativa basta un clic qualsiasi sulla pagina dopo averla aperta.
  - A ogni «cucù» l'orologio vibra, ai lati della finestrella compaiono le onde sonore e sotto la testata un fumetto «Cucù!»: così si capisce da dove arriva il suono.
  - Con «riduci movimento» attivo, niente movimenti: pendolo fermo, sportello e uccellino cambiano solo di opacità.
- **Ultimi arrivi:** le foto sono del negozio, ma date e raggruppamenti sono di esempio. L'ultima pubblicazione mostra come appaiono i segnaposto.
- **Dati del negozio:**
  - Indirizzo, telefono (cellulare), email, pagina Facebook e l'elenco «Cosa trovate» vengono dalla scheda pubblica del negozio su visitdolomitibellunesi.com: vanno confermati con Manuel. Altrove compare anche un numero fisso (0437 721318) che non ho potuto verificare, per questo non è nel sito.
  - Orari e profilo TikTok sono stati forniti dal negozio. Le chiusure straordinarie non sono mostrate: per indicarne una si scrive in `GNOMO.negozio.chiusure` e il blocco ricompare in Come trovarci.
  - I testi descrittivi sono lorem ipsum.
  - Manca la foto di Manuel.
  - Storia del negozio (anni e tappe) e schede dello staff sono segnaposto: le due schede accanto a Manuel vanno compilate o tolte in `GNOMO.staff`.
  - Manca un logo vero: «El Gnomo» è un logo testuale provvisorio.
- **Foto:** sono larghe 550 px. Vanno bene su smartphone, ma su schermi grandi risultano un po' morbide, soprattutto nella lightbox. Per la versione definitiva servono gli originali in alta risoluzione (almeno 1600 px).

## Note sugli asset
Le foto originali sono rimaste intatte nella cartella principale.
Ho aggiunto due file derivati:
- `orologi-cucu.jpg`, una copia di `orologi cucu` (file senza estensione, che alcuni server non riconoscono come immagine);
- `gnomi-attorno-al-fuoco.jpg`, un ritaglio di `71e38785b46f2c22b0ed9148692b4988.jpg` senza le frecce di scorrimento rimaste ai bordi dell'immagine.

Le immagini del blog (`Caprile-3-1038x576.webp` e quella degli gnomi) ora non sono usate; sembrano provenire dal web: se il blog torna, va verificato di poterle usare.
`tovaglia.jpg` e `tovsglia2.jpg` sono solo riferimenti per il motivo della tovaglia, non compaiono nel sito.
`cucu` è identico a `cucu.jpg` e non viene usato.
