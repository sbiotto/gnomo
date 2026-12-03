# El Gnomo — clickable mockup

A website proposal for El Gnomo, a gift and souvenir shop in Caprile (Dolomites).
It is a demo mockup of a **simple showcase site**, to show Manuel as a starting point. There is no backend and no data is sent anywhere. The only external service is the Google map on the Find us page.
It is plain HTML, CSS and JavaScript: no framework, no build step, nothing to install.

The site's text is in Italian (it is for Italian visitors). All code, file names and comments are in English.

## Project structure

```
site/                    the website (the only folder that gets published)
  index.html             homepage
  shop/              "Il negozio" page
  latest-arrivals/       "Ultimi arrivi" page
  find-us/               "Come trovarci" page
  content/site.js        shop details, menu, person, weather, cuckoo settings
  content/arrivals.js    latest-arrivals posts
  assets/css/            theme.css (colours, fonts, spacing), styles.css (components)
  assets/js/             layout.js, cuckoo.js, arrivals.js (logic)
  assets/fonts/          Grenze (headings) + licence
  assets/img/            trail-map.svg and photos/
materials/               unused or reference images (not published)
archive/                 frozen copy of an earlier version (not published)
serve.py                 local preview server
.github/workflows/       automatic deployment to GitHub Pages
```

## Previewing locally

From the project folder:

```
python serve.py
```

then open **http://localhost:8000** in the browser (`python serve.py 8080` to use another port).
`serve.py` serves the `site/` folder and tells the browser not to keep old copies of the pages, so after every change you just reload.
You need a server (not just double-clicking `index.html`) because the menu links point to folders (`shop/`, `latest-arrivals/`, `find-us/`).

## Publishing (GitHub Pages, free)

The site is published automatically by `.github/workflows/deploy.yml` every time you push to the `main` branch.

One-time setup:

1. Create a free account on github.com (if you don't have one) and a new **empty** repository, e.g. `el-gnomo`. It can be public or private (private Pages needs a paid plan, so use public for the free tier).
2. In this folder, connect it and push:
   ```
   git remote add origin https://github.com/<your-user>/el-gnomo.git
   git push -u origin main
   ```
3. On GitHub: repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and wait for the "Deploy to GitHub Pages" run to turn green (about a minute). If the first run started before step 3 and failed, click **Re-run jobs**.
5. The site is live at **https://&lt;your-user&gt;.github.io/el-gnomo/**. Send that link to the client.

After that, **every update is just**:

```
git add -A
git commit -m "Describe the change"
git push
```

Notes:
- Search engines: every page has `<meta name="robots" content="noindex, nofollow, noimageindex, noarchive">`, so the preview (pages and photos) stays out of Google and other search engines. Don't add a robots.txt that blocks the site: crawlers would then never read this tag. When the site goes live for real, remove the tag from the four `index.html` files.
- All links are relative, so the site works both at `github.io/el-gnomo/` and on its own domain later.
- Browser cache: CSS and JS are loaded with `?v=35`. If, after a deploy, someone still sees an old version, bump the number (e.g. to `v=36`) in the `<link>`/`<script>` tags of the four `index.html` files.

## Archived version

`archive/2026-12-03-with-blog-and-form/` is a complete copy of the previous version, kept in case Manuel wants to extend the site later. It is a frozen snapshot: its files still have their original Italian names and it is not published. It has the **blog** (homepage section, menu item and `articolo/` page) and the **contact form** linked to the Latest arrivals photos («Chiedi informazioni»). To view it:

```
cd archive/2026-12-03-with-blog-and-form
python -m http.server 8000
```

It shows a red «Versione archiviata» label at the bottom so it isn't confused with the current site.

To bring the blog back, take `articolo/`, `contenuti/diario.js`, `assets/js/diario.js`, the `#diario` section of `index.html`, the «Blog» item in `GNOMO.menu` and the CSS rules «D. Diario», «Articolo del blog» and «D. Blog» from `stile.css`. For the form: `assets/js/modulo.js`, the `<form>` in `index.html` and the form CSS rules. All of them need to be renamed to the English conventions used here.

## Where to edit what

| What | File |
|---|---|
| Texts, headings and buttons on each page | `site/index.html`, `site/shop/index.html`, `site/latest-arrivals/index.html`, `site/find-us/index.html` |
| Menu items | `site/content/site.js` → `GNOMO.menu` |
| Address, hours, closures, contacts (footer, homepage contacts, Find us) | `site/content/site.js` → `GNOMO.shop` |
| Social profiles (homepage banner and footer) | `site/content/site.js` → `GNOMO.social` |
| Reviews page (Tripadvisor) | `site/content/site.js` → `GNOMO.reviews` |
| Map on Find us | `site/content/site.js` → `GNOMO.map` |
| Person in the shop (photo, name, texts) | `site/content/site.js` → `GNOMO.person` |
| Other staff members (Shop page) | `site/content/site.js` → `GNOMO.staff` |
| Demo weather | `site/content/site.js` → `GNOMO.weather` |
| Cuckoo (on the hour, call rhythm, volume, notes) | `site/content/site.js` → `GNOMO.cuckoo` |
| Latest arrivals | `site/content/arrivals.js` |
| Colours, fonts, spacing | `site/assets/css/theme.css` |
| Look of the components | `site/assets/css/styles.css` |
| Logic (no need to touch it for content) | `site/assets/js/` |

Header, menu, footer and lightbox are single components shared by every page.

### The pages
- **Homepage:** welcome, Manuel's band, latest arrivals (view only), Tripadvisor reviews (average rating with stars, updated by hand in `GNOMO.reviews.rating`, and a «Leggi le recensioni» button), social banner (Facebook and TikTok, with three **fake** video previews made from shop photos and marked as examples), contacts on a postcard with just two buttons, «Chiama il negozio» and «Scrivi un’email» (no form). Address, hours and social links stay in the footer.
- **Shop** (`shop/` folder): a different layout from the homepage, in three parts reachable from the index below the title:
  1. **The story:** narrative with photos and a "trail" of stops with white-red waymarks. Years and stops are placeholders, to be filled in with the real story; to add a stop, copy an `<li class="trail__stop">`.
  2. **What you find:** six hanging tags (cuckoo clocks, barometers, tablecloths, knives, wood carvings, beer steins) and the «Guarda gli ultimi arrivi» button.
  3. **The staff:** Manuel with a portrait and text (title and text differ from the homepage: `pageTitle` and `extendedText` in `GNOMO.person`), then the cards of the other people.
- **Closing of every inner page:** «Vieni a curiosare tra gli scaffali», with a wooden trail signpost pointing to the other menu pages (the small lines on the arrows are `description` in `GNOMO.menu`). The phrase «aperti tutti i giorni» is in `site/assets/js/layout.js` (function `farewell`) and must be updated by hand if the hours change.
- **Logo:** a stylised gnome seen from the front (ochre hat, cream beard, pink nose), instead of the red hat (too Christmassy). The same gnome, in ink, is in the stamp of the first band. It is in the code as `ICONS.hat` in `site/assets/js/layout.js`; the browser-tab icon is in the `<link rel="icon">` of each page.
- **Latest arrivals:** gallery grouped by month; photos open in the lightbox. «Chiedi informazioni» shows, inside the lightbox, the buttons to call or email the shop; the email subject already mentions the post and the photo being viewed. Photos are in large tiles, three per row on desktop and two on phones.
- **Find us:** on a drawn trail map (decorative and generic, no real places, file `site/assets/img/trail-map.svg`). Below the title, side by side and at the same height, the card with address, hours and contacts and the Google map with «Indicazioni stradali» and «Apri in Google Maps».

### Menu
The items are «Il negozio», «Ultimi arrivi» and «Come trovarci».
Below 1025 px wide the menu becomes a dropdown.

### Shop details
Text in **[square brackets]** is a placeholder and shows in dashed italics.
Write the real data in its place, without the brackets.
Phone and email become clickable links once they are no longer placeholders.

### Replacing a placeholder with a photo
Put the photo in `site/assets/img/photos/` (lowercase, hyphens, no spaces, e.g. `manuel.jpg`) and set the path:
- **Manuel:** in `site/content/site.js` → `person.photo: "assets/img/photos/manuel.jpg"`.
- **Latest arrivals:** in `site/content/arrivals.js` → `{ src: "assets/img/photos/name.jpg", alt: "Descrizione" }`.
- **Shop page**, «Cosa trovi» tags: change `src` and `alt` of the `<img>` in `site/shop/index.html`.

### Adding a post to Latest arrivals
In `site/content/arrivals.js` copy a block and paste it at the top of the list:

```js
{
  id: "wooden-nativity",          // unique
  date: "2026-12-04",             // YYYY-MM-DD
  caption: "Presepi in legno",    // or null
  photos: [
    { src: "assets/img/photos/nativity-1.jpg", alt: "Descrizione della foto" },
    { src: "assets/img/photos/nativity-2.jpg", alt: "Descrizione della foto" }
  ]
},
```

The order follows the date. The homepage automatically shows the 4 most recent posts, view only. The Latest arrivals page shows them all, grouped by month: there the photos open in the lightbox, with «Chiedi informazioni» to call or email the shop.

### Changing the style
`site/assets/css/theme.css` holds the palette, font families, text sizes and spacing.
The mountain and craft decorations (squared paper as fine as a fabric weave and slightly crumpled, postage stamp and postmarks, torn-paper edges around Manuel's band with a barely visible tone-on-tone Tyrolean tablecloth behind it, the «NEW» stamp in Latest arrivals, the mountain profile in the footer, contour lines in the welcome, wobbly hand-drawn lines, irregular corners, stitching, photos pinned with checked tape) are all in the «MOUNTAIN TOUCHES» block at the bottom of `site/assets/css/styles.css`: remove it and the site goes back to a plainer style.
Headings use Grenze, a book face with a hint of gothic. The file is included in `site/assets/fonts/` (SIL Open Font License, in `OFL-Grenze.txt`), so it shows on any computer. To go back to the previous font, remove `"Grenze",` from `--font-heading` in `theme.css`. Body text uses Source Sans 3 if it is installed, otherwise similar system fonts; to include it in the site, put the `.woff2` files in `site/assets/fonts/` and uncomment the `@font-face` block in `theme.css`.

## What is simulated or still to do

- **Weather:** the value is fixed and marked «esempio». There is no connection to a weather service.
- **Map:** a Google Maps frame without an API key, built as an address search (`maps.google.com/maps?q=…&output=embed`). To move it, just change `query` in `GNOMO.map`: you don't need Google's «Embed a map» code, which has a different format. It loads Google content and cookies: on the final site it must be mentioned in the privacy notice (or loaded only after a visitor click).
- **Cuckoo:**
  - It works like a real cuckoo clock: on the hour it calls as many times as the hour (three times at 15:00, twelve at noon), only if the page is visible.
  - Clicking the clock gives a single «cucù».
  - Sound is always on when a page opens and is synthesized on the fly (no audio file to load); the button next to the clock mutes it only while you stay on the page.
  - Note: browsers, and Brave in particular, don't let a page play sound until the visitor has touched it at least once. On the hour the cuckoo tries two ways: the browser's audio engine and, if that is blocked, a small audio file created on the fly. If both are blocked, the cuckoo comes out silently and the bubble says «Tocca per sentirlo»: tapping the page plays the remaining calls immediately. While sound is blocked, the sound button pulses gently.
  - To make it always play by itself on the shop computer: in Brave open `brave://settings/content/autoplay` and add the site address to the allowed ones (in Firefox, Safari and Edge the setting is called «Autoplay» in the site settings). Alternatively, any click on the page after opening it is enough.
  - On every «cucù» the clock shakes, sound waves appear beside the little window and a «Cucù!» bubble appears below the header, so it's clear where the sound comes from.
  - With «reduce motion» on, nothing moves: the pendulum is still, door and bird only change opacity.
  - To test it from the browser console: `GNOMO.cuckoo.test(3)`.
- **Latest arrivals:** the photos are of the shop, but dates and groupings are examples. The last post shows how placeholders look.
- **Shop details:**
  - Address, phone (mobile), email, Facebook page and the «Cosa trovate» list come from the shop's public listing on visitdolomitibellunesi.com: to be confirmed with Manuel. A landline (0437 721318) also appears elsewhere but could not be verified, so it is not on the site.
  - Opening hours and the TikTok profile were provided by the shop. Special closures are not shown: to add one, write it in `GNOMO.shop.closures` and the block reappears on Find us.
  - Descriptive texts are lorem ipsum.
  - Manuel's photo is missing.
  - The shop's story (years and stops) and the staff cards are placeholders: the two cards next to Manuel must be filled in or removed in `GNOMO.staff`.
  - There is no real logo yet: «El Gnomo» is a provisional text logo.
- **Photos:** they are 550 px wide. Fine on smartphones, but slightly soft on large screens, especially in the lightbox. The final version needs the high-resolution originals (at least 1600 px).

## Asset notes
Only the photos used by the site are in `site/assets/img/photos/`, renamed in English (e.g. `negozio interno.jpg` → `shop-interior.jpg`, `caption (3).jpg` → `alpine-tablecloths.jpg`).
`materials/` keeps everything else, unpublished:
- `gnomes-around-fire-original.jpg` and its crop `gnomes-around-fire-cropped.jpg` (without the leftover scroll arrows), and `caprile-blog-image.webp`: blog images, currently unused. They seem to come from the web: if the blog comes back, check that they can be used.
- `tablecloth-pattern-reference-1/2.jpg`: references for the tablecloth pattern only, not shown on the site.
- `torn-paper-reference.jpeg`: reference for the torn-paper edge.
- `shop-exterior-alt.jpg`, `shop-front.jpg`, `unused-*.jpg`: spare shop photos.
- `cuckoo-clock-wall-duplicate.jpg` and `cuckoo-clocks-duplicate.jpg`: the original extension-less copies (`cucu`, `orologi cucu`), identical to the photos in use.
