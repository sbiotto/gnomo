# El Gnomo — mockup navigabile

Proposta di sito per El Gnomo, negozio di regali e souvenir a Caprile.
È un mockup dimostrativo: niente backend, niente invio di dati, nessuna richiesta a servizi esterni.
HTML, CSS e JavaScript semplici, senza framework né installazioni.

## Aprire il mockup

Dalla cartella del progetto:

```
python3 -m http.server 8000
```

poi aprite **http://localhost:8000** nel browser.
Il server serve perché i link del menu puntano a cartelle (`/el-gnomo/`, `/ultimi-arrivi/`, `/come-trovarci/`).

## Dove si modifica cosa

| Cosa | File |
|---|---|
| Testi, titoli e pulsanti di ogni pagina | `index.html`, `el-gnomo/index.html`, `ultimi-arrivi/index.html`, `come-trovarci/index.html` |
| Voci del menu | `contenuti/sito.js` → `GNOMO.menu` |
| Indirizzo, orari, chiusure, contatti (footer + Come trovarci) | `contenuti/sito.js` → `GNOMO.negozio` |
| Persona in negozio (foto, nome, testi) | `contenuti/sito.js` → `GNOMO.persona` |
| Meteo dimostrativo | `contenuti/sito.js` → `GNOMO.meteo` |
| Cucù (ora esatta, ritmo dei rintocchi, volume, note) | `contenuti/sito.js` → `GNOMO.cucu` |
| Ultimi arrivi | `contenuti/arrivi.js` |
| Articoli del blog (elenco in homepage e pagina `articolo/`) | `contenuti/diario.js` |
| Colori (anche la bacheca del blog, `--beige-sughero` e `--legno-cornice`), caratteri, spaziature | `assets/css/tema.css` |
| Aspetto dei componenti | `assets/css/stile.css` |
| Logica (non serve toccarla per i contenuti) | `assets/js/` |

Testata, menu, footer, lightbox e modulo sono componenti unici, condivisi da tutte le pagine.

### Menu
Le voci sono «Il negozio», «Ultimi arrivi», «Blog» e «Come trovarci».
«Blog» porta alla sezione del blog in homepage. «Leggi l'articolo» apre la pagina dell'articolo (`articolo/?id=...`): un'unica pagina che mostra l'articolo scelto, con i dati di `contenuti/diario.js`. Per aggiungere un articolo basta aggiungere un blocco in quel file, con un `id` nuovo e stabile.
La pagina «Il negozio» resta nella cartella `el-gnomo/`.
Sotto i 1025 px di larghezza il menu diventa a tendina.

### Dati del negozio
I testi tra **[parentesi quadre]** sono segnaposto e compaiono in corsivo tratteggiato.
Scrivete al loro posto il dato reale, senza parentesi.
Telefono ed email diventano link cliccabili quando non sono più segnaposto.

### Sostituire un segnaposto con una foto
Mettete la foto nella cartella principale del sito e indicate il nome del file:
- **Manuel:** in `contenuti/sito.js` → `persona.foto: "manuel.jpg"`.
- **Blog:** in `contenuti/diario.js` → `immagine: { src: "caprile.jpg", alt: "Descrizione" }`.
- **Ultimi arrivi:** in `contenuti/arrivi.js` → `{ src: "nome.jpg", alt: "Descrizione" }`.
- **Pagina Il negozio**, ultima foto della galleria: sostituite il blocco `<div class="segnaposto" …>` con un `<img>` come quelli accanto.

### Aggiungere una pubblicazione agli Ultimi arrivi
In `contenuti/arrivi.js` copiate un blocco e incollatelo in cima all'elenco:

```js
{
  id: "presepi-legno",            // unico e stabile: non cambiatelo dopo
  data: "2026-12-04",             // AAAA-MM-GG
  didascalia: "Presepi in legno", // oppure null
  foto: [
    { src: "presepe-1.jpg", alt: "Descrizione della foto" },
    { src: "presepe-2.jpg", alt: "Descrizione della foto" }
  ]
},
```

L'ordine segue la data. La homepage mostra da sola le 4 pubblicazioni più recenti, solo da guardare. La pagina Ultimi arrivi le mostra tutte, divise per mese: lì le foto si aprono nella lightbox e «Chiedi informazioni» porta al modulo in homepage con il riferimento alla foto.
«Chiedi informazioni» usa `id` e numero della foto, quindi il riferimento non dipende dalla didascalia.

### Cambiare lo stile
In `assets/css/tema.css` trovate palette, famiglie dei caratteri, dimensioni dei testi e spaziature.
I decori di montagna e artigianali (carta con quadretti fitti come un tessuto e appena stropicciata, timbro e francobolli postali, bordi di carta strappata attorno alla fascia di Manuel e, sul suo fondo, una tovaglia tirolese tono su tono, appena accennata, timbro «NEW» negli Ultimi arrivi, blog come bacheca di sughero chiaro con i racconti appesi a puntine disegnate, profilo di montagne nel piè di pagina, curve di livello nel benvenuto, linee tremolanti come disegnate a mano, angoli irregolari, cuciture, foto appuntate col nastro a quadretti) stanno tutti nel blocco «TOCCHI DI MONTAGNA» in fondo a `assets/css/stile.css`: togliendolo il sito torna a uno stile più sobrio.
I titoli usano Grenze, un carattere da libro con un accenno di gotico: il file è incluso in `assets/fonts/` (licenza SIL Open Font License, in `OFL-Grenze.txt`), quindi si vede su qualsiasi computer. Per tornare al carattere di prima basta togliere `"Grenze",` da `--font-titoli` in `tema.css`. I testi usano Source Sans 3 se è installato, altrimenti caratteri simili di sistema; per includerlo nel sito mettete i file `.woff2` in `assets/fonts/` e togliete il commento al blocco `@font-face` in `tema.css`.

## Cosa è simulato o ancora da fare

- **Meteo:** il dato è fisso e segnalato come «esempio». Non c'è collegamento a un servizio meteo.
- **Modulo di contatto:**
  - Valida i campi ma non invia e non salva nulla.
  - Dopo un tentativo valido mostra «Questa è una demo: la richiesta non è stata inviata.».
- **Cucù:**
  - Funziona come un vero cucù: allo scoccare di ogni ora chiama tante volte quante sono le ore (alle 15 tre volte, a mezzogiorno dodici), solo se la pagina è visibile.
  - Cliccando l'orologio fa un solo «cucù».
  - Il suono è sempre acceso all'apertura di ogni pagina ed è sintetizzato al momento (non c'è un file audio da caricare); il pulsante accanto all'orologio lo spegne solo finché si resta sulla pagina.
  - Attenzione: i browser, e Brave in modo particolare, non lasciano suonare una pagina finché il visitatore non l'ha toccata almeno una volta. Allo scoccare dell'ora il cucù prova due strade: il motore audio del browser e, se è bloccato, un piccolo file audio creato al momento. Se sono bloccate entrambe, il cucù si affaccia in silenzio e il fumetto dice «Tocca per sentirlo»: toccando la pagina, i rintocchi rimasti si sentono subito. Finché il suono è bloccato, il pulsante dell'audio lampeggia piano.
  - Per farlo suonare sempre da solo sul computer del negozio: in Brave aprite `brave://settings/content/autoplay` e aggiungete l'indirizzo del sito tra quelli consentiti (in Firefox, Safari ed Edge la voce si chiama «Riproduzione automatica» nelle impostazioni del sito). In alternativa basta un clic qualsiasi sulla pagina dopo averla aperta.
  - A ogni «cucù» l'orologio vibra, ai lati della finestrella compaiono le onde sonore e sotto la testata un fumetto «Cucù!»: così si capisce da dove arriva il suono.
  - Con «riduci movimento» attivo, niente movimenti: pendolo fermo, sportello e uccellino cambiano solo di opacità.
- **Ultimi arrivi:** le foto sono del negozio, ma date e raggruppamenti sono di esempio. L'ultima pubblicazione mostra come appaiono i segnaposto.
- **Blog:** gli articoli hanno una pagina vera, ma titoli a parte il testo è lorem ipsum ed è segnalato come dimostrativo.
- **Dati da completare:**
  - Indirizzo, orari, chiusure e contatti sono segnaposto.
  - Mancano la foto di Manuel e una foto della galleria nella pagina Il negozio.
  - Manca un logo vero: «El Gnomo» è un logo testuale provvisorio.
- **Foto:** sono larghe 550 px. Vanno bene su smartphone, ma su schermi grandi risultano un po' morbide, soprattutto nella lightbox. Per la versione definitiva servono gli originali in alta risoluzione (almeno 1600 px).

## Note sugli asset
Le foto originali sono rimaste intatte nella cartella principale.
Ho aggiunto due file derivati:
- `orologi-cucu.jpg`, una copia di `orologi cucu` (file senza estensione, che alcuni server non riconoscono come immagine);
- `gnomi-attorno-al-fuoco.jpg`, un ritaglio di `71e38785b46f2c22b0ed9148692b4988.jpg` senza le frecce di scorrimento rimaste ai bordi dell'immagine.

Le immagini del blog `Caprile-3-1038x576.webp` e quella degli gnomi sembrano provenire dal web: prima della pubblicazione va verificato di poterle usare.
`cucu` è identico a `cucu.jpg` e non viene usato.
