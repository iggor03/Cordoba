# City walking app: the manual

How this app is built, and how to make the same app for another city. Written for a person and for Claude.
The Córdoba app in this repository is the master copy. Last updated: 29 December 2026.

**This repository is all that is needed.** It holds the finished app, this manual, and `city-kit.zip` with every script. No old chat is needed. Nothing here is a password: the shared trip's database address is kept only on the phones.

## Start a new city

1. Open a new chat with Claude and paste this, with your own details:

> Make a walking app for **[city]**, the same as my Córdoba one. Clone https://github.com/iggor03/Cordoba and read MANUAL.md and CODE.md completely before you start. Follow it step by step, keep all functions, and change only what belongs to the city. We are there for **[number]** days from **[date]**, **[number]** people, staying at **[area]**. We want to see: **[list, or Google Maps places]**. Languages: English, Spanish, German, Russian and Mandarin, plus **[local language]**. Look up all hours and prices fresh. Base the food price filter on typical prices in this city, in its own currency, never on the Córdoba ones. Finish with the checklist at the end of the manual.

2. If Claude cannot open GitHub, download the repository (green Code button, Download ZIP) and attach that zip to the chat.
3. Keep one copy of that zip somewhere else too, such as iCloud, in case the repository is ever deleted.

**For Claude:** `git clone` works from the workspace, because GitHub is allowed. Most other sites are not reachable from the shell, so read websites, Overpass and the foot router with the web tools or the cloud browser. Work on a copy of the Córdoba files. Do not rewrite the app.

### The order of work

1. Clone, read this manual, unzip `city-kit.zip`.
2. Collect the sights and check them (step 1 below). Show the list and get a yes before going on.
3. Distances and street paths (2), food places (3), food prices (4), saved map (5).
4. Change the city lines in `index.html` and `sw.js`.
5. Texts in all languages (6), audio guides (7).
6. Test (checklist), publish, update the README and icon.

## What the app does

- Map with numbered stops in the shortest walking order, for day 1, day 2 or both. Start, finish, date and time can be changed.
- Live walking path that follows you, gets shorter, and is worked out again if you take another street. Demo walk.
- Places: add or remove stops, search, tap the map, or paste a Google Maps link. Visited is only ever marked by hand.
- Food: about 450 places with filters for meal, coffee, price and local food, typical dishes, search, and the typical price of coffee, breakfast, set lunch, dinner, beer, snacks and quick meals in that city.
- Go to: walk to one single place. History: go back to any earlier point.
- Shared trip between phones, through the user's own free Firebase database.
- Info: a short introduction to the city and the region, key facts, history, tips, typical food and useful words.
- Settings for one phone only: theme (the city's own, Light, Dark), language (English, Spanish, German, Russian, Mandarin), save audio for offline.
- Audio guides with text: one long guide for the main sight, short ones for places with a real history.
- Works without signal in the old town: saved map, all texts, and saved audio.

### Exact behaviour to keep

- **Route:** exact shortest order up to 16 stops, near-exact above that. Changing anything works it out again. Places marked `far` in `places.js`, such as Medina Azahara, stay off the walking route.
- **Visited:** only by the button, never by GPS. Visited is orange, the rest blue. It can be undone.
- **Walk:** the line starts at your position, shrinks as you walk, and is routed again when you leave it. It suggests a shorter order but never changes it by itself. The screen stays on.
- **Go there now** from Food or Go to pauses the day's walk, and "Back to my walk" continues it.
- **History:** every add, remove and visit, newest first. "Go back to here" restores that moment. Visited marks stay.
- **Shared trip:** visited, places and days are shared. Theme, language and audio choice never are.
- **Map:** live OpenStreetMap in every theme, recoloured on the phone, with the saved pictures below it when there is no signal.

## The files

| File | What it is | For a new city |
|---|---|---|
| `index.html` | The whole app: look, map, routes, all pages | Same, except the lines listed below |
| `sw.js` | Offline copy | Same, except the names of the boxes and the picture list |
| `leaflet.js`, `leaflet.css` | Map library 1.9.4 | Same |
| `places.js` | Sights: hours, prices, texts | New |
| `routes.js` | Walking distances, street paths, list of saved map pictures | New |
| `food.js` | Places to eat, dishes, currency, typical prices, checked prices | New |
| `guide.js`, `*.m4a` | Audio guide texts, times and recordings | New |
| `themes.js` | The recolouring code (`MAP_PAINT`) that paints the map for Dark and for the city's theme | Same |
| `city-theme.js` | The city's own theme: its colours, its small logo, its name | New |
| `info.js` | Everything in the Info tab, and the short note about typical food in the Food tab | New |
| `es.js`, `de.js`, `ru.js`, `zh.js` | One file per language. `places` is the city, the rest is the app. Made by `build.js` in the kit | New `places` and `info`, and the texts that name the city |
| `tiles/` | Saved map of the centre, one set in the normal colours. The phone paints it for the other themes | New |
| `CODE.md` | How the code works, how to copy it, and the bugs already fixed | Same |
| `MANUAL.md`, `city-kit.zip` | This manual and the scripts | Same, keep them in Córdoba only and link to them |
| `manifest.json`, `icon.png`, `README.md` | Name and icon | New |

## Lines in index.html that belong to Córdoba

Search for these and change them:

1. Title, description and `apple-mobile-web-app-title` at the top.
2. `cordoba-walk` (3 places): where the phone stores your choices. **Must be different for every city.** All sites under iggor03.github.io share the same storage, so two cities with the same name would mix up their data. The same goes for the boxes `cordoba-…` in `sw.js` and `cordoba-audio` in both files.
3. `S.start`: the first stop of each day (`mezquita`).
4. `AREA` (how far the map goes), `minZoom` (how far you can zoom out) and `map.setView` (where it opens). See "How big the map is".
5. `probe.src`: one map tile inside the city, used to test for signal.
6. Headings: "All of Córdoba", "Mezquita and the old town", "Squares and patios".
7. "Good to know" and the note with the date the hours were checked.
8. Messages that name Córdoba (search the file for "rdoba"), the food search text, "nearest to the Mezquita" with `by.mezquita`, and "Local Cordoban cooking".
9. Themes: nothing to change in `index.html`. The city's own theme is in `city-theme.js`. See "Themes" below.
10. The audio part: `hasAudio`, `openTour`, `gPage` and the first row of the audio list use the id `mezquita` for the long guide. The small floor plan (`#plan`) is drawn for that building: draw a new one, with a position for each stop.
11. `HOLIDAYS`: the public holidays of the new country and region. On those days a sight uses its Sunday hours. Look them up for the year of the trip: Easter and some others move every year.
12. Emergency number, ID and free entry rules in "Good to know": different in every country.
13. The kitchen hours in `HINT` (lunch 13:00 to 16:00, dinner from 20:00 is Spanish).
14. "Typical prices in Córdoba", "December 2026", and "Set lunch", if the country has no such thing.
15. The walking speed (4.5 km/h) stays the same. Hours are shown in the phone's own time, so nothing is needed for time zones while you are there.

When you change an English text, change it in `keys.json` and all language files too, or it will show in English.

## The data, step by step

Look everything up fresh. Never copy hours or prices from memory.

1. **Sights.** About 16 for two days, 26 for four, grouped so that each day is one area. Exact position, winter or summer hours, closed days, price, visit time, one paragraph, one thing to look for, one tip. Official sites first. Hours format: `'10:00-14:00,17:00-20:00'`, Sunday first, `''` for closed.
   In `places.js`: `id, day, name, kind, at:[lat, lng], stay` (minutes)`, price, hours, shut, odd, say, look, tip, site`. The ids are used everywhere, so keep them short and never change them later.
2. **Walking distances and street paths** (`routes.js`).
   - All distances: `https://routing.openstreetmap.de/routed-foot/table/v1/foot/LNG,LAT;LNG,LAT?annotations=distance`. Longitude comes first.
   - The paths: `.../route/v1/foot/LNG,LAT;LNG,LAT?overview=full&geometries=polyline`. `geo.py`, `tsp.py`, `legs.py` and `dec.py` in the kit order the stops, make one long request and cut the answer into legs.
   - Written as `IDS` (names), `DIST` (metres, square table), `LEGS` (`'a>b': [[lat, lng], ...]`) and `SAVED_MAP` (the saved pictures and their corners).
   - Check each position against the entrance of the sight, not the middle of the building.
3. **Food places** (`FOOD_BASE`, `FOOD_RAW` in `food.js`). Ask Overpass (overpass-turbo.eu), with the edges of the old town:

   ```
   [out:json][timeout:60];
   (nwr[amenity~"^(restaurant|cafe|bar|pub|fast_food|ice_cream)$"](SOUTH,WEST,NORTH,EAST);
    nwr[shop~"^(bakery|pastry|confectionery|supermarket|convenience|greengrocer)$"](SOUTH,WEST,NORTH,EAST););
   out meta center;
   ```

   Always ask again on the day you build, never reuse an older answer. `meta` adds the date of the last change of each place. Save the answer and run `make_food.py`. Then do the checks for closed and new places in "Keeping it fresh". Then mark the local kitchens by hand (`local`) and write `DISHES`: 6 to 10 dishes of the city, one line about each, and which places the food guides name for it.
4. **Food prices.** See "Food prices" below. New for every city.
   **Short note about typical food.** Every city has one, at the top of the Food tab: 3 to 5 dishes of that region, each with two or three words of explanation, in one or two sentences. It is `food` in `info.js`. Take dishes from the region itself, not general dishes of the country. The full list with places stays in `DISHES`.
5. **Saved map.** Pictures of the old town at two zoom levels, put together by `stitch.py`. One set in the normal colours is enough: list the pictures in `SAVED_MAP` in `routes.js` and in `MAPS` in `sw.js`. The phone paints them for the other themes. It covers the centre with all the sights, usually 2 to 6 square km. Do not download map tiles in bulk: OpenStreetMap does not allow it. Always keep the OpenStreetMap credit on the map.
6. **Languages.** See the chapter below.
7. **Audio guides.** See the chapter below.
8. **Tutorial video** (optional): scripts in the kit.

## How many days

Córdoba is made for two days, and "1", "2" and "3" (both days) stand in its code in many places. **Barcelona has the same app for any number of days.** For a trip that is not two days, take that part from https://github.com/iggor03/Barcelona and do not invent it again:

1. `NDAYS` is the number of days, `ALL = NDAYS + 1` is the tab with every day, and `EACHDAY` is the list of days. With `NDAYS = 2` it works like Córdoba.
2. Find every place with `git diff --no-index Cordoba/index.html Barcelona/index.html` and look for these three names: tabs, `S.start`, `dayDate`, `onDay`, `list`, `choices`, `places`, `receive`, `host`, `goBack` and the tap handler at the end.
3. A day tab, a heading and a first stop for each day. The last tab is called "All days", or "Both" for two days.
4. For one day, leave out the "All days" tab and the buttons for moving a place to another day.
5. About 6 to 9 sights a day, each day in one area. Test every day tab, moving a place between days, and sharing with two phones.

## Public transport

A small city such as Córdoba needs none. In a large city, or when the user asks for it, take it from Barcelona too:

- `go` in `places.js`: the nearest metro, train or bus for each sight, such as `go: { metro: "Liceu (L3)" }`. It is shown as "Getting there".
- `transit` in `index.html`: a link that opens the way by public transport in Google Maps. It also appears between two stops when the walk is longer than `FARWALK` (1,200 metres).
- "Getting around" in the day list: how each day starts and ends, which ticket is best, the way from the airport, and when the last metro runs. Look all of it up fresh, because lines and prices change every year.

## Themes

Every city app has exactly three themes, in this order:

| Theme | Look | In a new city |
|---|---|---|
| **The city's own** | Colours of the city and a small logo in a corner of the map. **Everyone sees this one first** | New, made for that city |
| **Light** | Blue and white, normal map colours, blue route and pins | Exactly the same |
| **Dark** | Night blue, blue water, green parks, bright blue route and pins | Exactly the same |

Light and Dark never show anything of a city. Everything that belongs to the city is in one file, `city-theme.js`, and nowhere else. Never copy Córdoba's red arches to another city.

### Making the city's own theme

1. **Choose one landmark** that people know the city by, and that is on the map. It becomes the logo.
2. **Choose the colours from the real city**: building material, roofs, tiles, water, light. Look at photos of the landmark and the streets around it. Take one strong main colour, one pale background, and one or two supporting colours. It must feel like the place, not like a flag.
3. **Fill in `city-theme.js`:**

   | Part | What it is |
   |---|---|
   | `name`, `note` | Shown in Settings: the city's name, and a few words about where the colours come from |
   | `dark` | `true` if the background is dark. Normally `false`, because Dark exists already |
   | `page` | The panel: `back`, `soft` (boxes), `line`, `text`, `quiet` (small text), `main` (buttons, links, pins), `bar` (row of tabs), `seen` (visited), `closed`, and the colour of the text on each |
   | `route` | The walking line, its edge, and the part for later |
   | `map` | Twelve colours the street map is painted with |
   | `logo` | The small drawing, as SVG |

4. **Draw the logo.** 64 by 64, on a rounded square in the pale background colour. Simple shapes in 3 to 5 of the theme's colours, clear at 48 pixels. No letters, no thin lines, under 6,000 characters. It is always an own, simplified drawing. It appears above the panel, bottom left on the map, and on the theme's card in Settings.
5. **What stays the same in every city:** visited is orange or yellow, closed is red, your own position is the blue dot, the pin is the same drop shape, the font is Figtree. Water stays blue or blue-green and parks stay green, only in tones that fit.
6. **If the main colour is orange, yellow or blue:** visited must still stand out from the pins, so make the pins darker. Pins must not look like the blue dot.
7. **Translate** `name` and `note`: they are the last two lines of part `@info` in the language files. Then run `build.js`.
8. **Check** with `node check-theme.js APP_FOLDER` (kit, folder `languages`). It tests that all text can be read and that pins, visited pins, water and parks can be told apart. Fix every line that says BAD.
9. **Look** at it on day 1, a sight, Food, Settings and during a walk (`t28.py` takes the pictures), and show the user a picture before going on.

### Ideas for some cities

Starting points only. Check them against real photos.

| City | Logo | Colours |
|---|---|---|
| Córdoba | Double red and cream arch of the Mezquita | Brick red, cream, sand, orange-tree green |
| Barcelona | The towers of the Sagrada Família, or a Gaudí mosaic lizard shape in own style | Warm sandstone background, deep sea blue-green for the main colour, small touches of Gaudí's broken tiles: turquoise, yellow, coral |
| Warsaw | Old Town house fronts with Sigismund's Column | Pale plaster yellow background, brick or wine red for the main colour, copper-roof green |
| Copenhagen | Gabled harbour houses of Nyhavn with a boat, or a twisted copper spire | Pale sea grey background, harbour blue-green for the main colour, touches of house red and ochre |
| Any other | The building or view on most postcards | The colours you see when you stand in front of it |

### What not to use

- No coat of arms, city brand, flag, football club or company logo.
- No modern artwork. Many are protected, such as the Little Mermaid statue in Copenhagen. Choose an old building or a general view, and draw it yourself.
- No photos and no pictures from the web.
- Nothing religious or political as a message. A famous church, mosque or synagogue as a building is fine.

### Changing Light or Dark

Only in Córdoba, then for all cities. The colours are in the `:root` lines, `LOOKS` and `SWATCH` in `index.html`, and `MAP_PAINT` in `themes.js`.

On the Dark map, brightness only goes one way: streets darkest, then ground, buildings, and letters lightest. Keep that order, or the letters and edges get grainy. `t30` checks it.

## How big the map is

**The map always covers the whole city centre and a bit more.** How much more is chosen for each city, because they differ in size. Never copy Córdoba's area.

1. Start with the whole centre: the old town, the main shopping and food streets, and the main station if it is close.
2. Make sure every chosen sight, the place where we stay and the station we arrive at are inside, unless they are a trip out of town. Those are marked `far`.
3. Add a margin on every side, so nothing important sits at the edge and there is room to wander. As a guide:

   | City | Example | Whole map, about |
   |---|---|---|
   | Small, centre crossed on foot in 20 minutes | Ronda, Toledo | 4 by 4 km |
   | Medium | Córdoba, Seville | 7 by 9 km |
   | Large, with several central districts | Madrid, Prague | 10 by 12 km |
   | Very large | London, Paris | 14 by 16 km, or only the districts we visit plus a margin |

   These are starting points. Look at the real city and choose: a river, a hill or a park can mean more on one side and less on another. Tell the user which area was chosen and why, in one sentence.
4. Set `AREA` to the south-west and north-east corners. Set `minZoom` so the whole area just fits on a phone: 13.5 for Córdoba, about 1 lower when the area is twice as wide.
5. A bigger live map costs no space on GitHub, because it is loaded while you look at it. Only the saved map for no signal takes space: that one covers the centre with the sights, not the whole area.
6. Food places cover at least the centre and the streets around every sight. If that gives more than about 800 places, keep the area and leave out chain shops and small groceries first, so the phone stays fast.
7. In a large city, keep each day in one walkable part. The app only works out walking routes, so add public transport: see that chapter.

## The Info tab

Every city has an Info tab as the last tab. All its texts are in `info.js`, and it must be readable in about two minutes:

| Part | What to write |
|---|---|
| `title`, `intro` | Welcome, then two short paragraphs: where the city is, why it matters, what it feels like today |
| `facts` | People, region, language, money, usual weather in January and July |
| `history` | 4 to 6 moments with a year, one or two sentences each. Choose the ones that explain the sights on the map |
| `regionTitle`, `region` | Two short paragraphs about the region: where it is, its capital, what makes it different |
| `tips` | 3 to 5 local customs: meal times, shop hours, tips, tap water. Only what a visitor needs |
| `speak`, `words` | The local language (its two-letter code) and 5 useful words. Hidden for people who use the app in that language |
| `food` | The short note about typical food, also shown in the Food tab |

- Look up every fact, with an official source: the statistics office for people, the weather service for the temperatures, the tourist office or UNESCO for history. Write the sources in the comment at the top of the file.
- Write it plainly and neutrally. No advertising words, and no opinions about politics or religion.
- Translate it: part `@info` in the language files, one line for each text, in the same order as in `info.js`. `build.js` stops if one is missing.

## Keeping it fresh

What is live, and what is a snapshot of the day the city was made:

| Part | How fresh |
|---|---|
| Street map | Live, always the newest OpenStreetMap. Only the saved map for no signal is a snapshot |
| Walking paths of own places and "Go to", search | Live |
| Google Maps, Street View, reviews | Live, one tap away |
| Food places | Snapshot. OpenStreetMap is kept by volunteers, so it can be months behind |
| Hours, sight prices, food prices, transport, Info tab | Snapshot |

### When a city is made

1. Look up everything on the day itself. Prices and hours must come from this season: the official site first, and never an article older than 12 months without a second source.
2. **Closed places.** Check on the web that these are still open: every place with a checked price, every place named in `DISHES`, every local kitchen within 500 metres of a sight, and every place OpenStreetMap has not touched for more than three years. Signs of a closed place: "permanently closed" on Google or TripAdvisor, no review for six months, a dead website, or tags such as `disused:amenity`. Remove closed ones.
3. **New places.** Search for "new restaurants [city]" and "nuevas aperturas" or the same in the local language, for this year and last year, in at least two local newspapers or food guides. Check the newest Michelin and local guide lists. Add the good ones that are missing, with their position.
4. The other places, several hundred, cannot all be checked. The Food tab says so, and every place has the button to Google. Never write that a place is open now.
5. Write the date in the comment at the top of `food.js`, `info.js` and `places.js`, and in the texts "checked on" and "The middle price for one person". Never show a newer date than the real check.

### Before every trip

A city made more than three months ago is refreshed first, about a week before the trip. Paste this in the chat of that city:

> We are going to [city] from [date] to [date]. Refresh the app as described in "Keeping it fresh" in MANUAL.md: ask OpenStreetMap for the food places again and compare them with ours, check for closed and newly opened places, look up hours, holidays, closed days, prices, food prices and transport for these dates, and correct the dates in the app. Give me a short list of what changed, and only the changed files.

- Keep the ids of the sights, so visited marks and history stay. A food place keeps its id as long as its position stays the same.
- Christmas, Easter, August and public holidays need extra care: many places close or change their hours.
- The evening before, check the two or three most important sights on their official sites.

## Food prices: always compared with the city itself

Never use fixed limits such as "cheap is under €15". Fifteen euros is a lot for lunch in one country and nothing in another. Every place is compared with the **typical (median) price in that city for the same kind of food**.

**Rule for every new city: Córdoba's prices are never reused.** An app for Madrid compares with Madrid prices, one for Prague with Prague prices in koruna. Before anything else, empty `FOOD_TYPICAL` and `FOOD_PRICE` in the copied `food.js` and set `MONEY`. Then fill them with prices looked up for the new city. The numbers in the table below only show what a finished set looks like. The Cheap, Medium and Expensive filter follows these numbers by itself, so nothing else has to change except the heading "Typical prices in Córdoba" and the date under it.

1. **Currency.** `MONEY = { code, sign }` in `food.js`, such as `{ code: 'CZK', sign: 'Kč' }`. The app then writes amounts the right way in every language. The sign is repeated one to three times for the level, so choose a short one. The prices of the sights in `places.js` and the language files are plain text: write those in the local currency too, and add euros in brackets if the currency is not the euro.
2. **Typical prices.** `FOOD_TYPICAL`, one number for each kind, one person:

   | Name | What it is | Córdoba, Dec 2026 |
   |---|---|---|
   | `coffee` | Coffee with milk | €1.55 |
   | `breakfast` | Coffee with a normal local breakfast | €4.40 |
   | `lunch` | Set lunch or normal weekday lunch | €12.50 |
   | `dinner` | Restaurant dinner from the menu | €25 |
   | `beer` | Small beer or the usual local drink | €2.55 |
   | `snack` | Ice cream, churros or the local sweet | €4 |
   | `quick` | Burger or kebab meal | €8 |

   Find at least 5 prices from this year for each: menus of local places, city guides, a survey by the restaurant association, Numbeo, TheFork. Take the **median** (the middle one), so one luxury place does not move it. For dinner use as many restaurants as possible (Córdoba: 76). If the city has too few, use the region, then the country, and say so in the comment. Beware of cities with the same name: Córdoba in Argentina came up all the time.
3. **Checked places.** `FOOD_PRICE`: what one person really spends, as a number, from the restaurant's own site or TheFork, otherwise the middle of the range in a city guide. If two sources disagree a lot, leave the place out.
4. **The levels** are worked out by the app: at least 20% below typical is cheap, at least 25% above is expensive, the rest is medium. Meals are compared with `dinner`, sweets with `snack`. Burger, kebab and sandwich places count as cheap when their price is that far below a dinner.
5. A place without a checked price gets the typical price of its kind, and the app says so. Never invent a price.
6. The Food tab always says in one sentence how the levels work: "Price levels compare each place with the typical (median) price in this city." The full rule stands under "Typical prices".
7. Write the sources and the month in the comment above the numbers. Look them up again if they are more than three months old, see "Keeping it fresh".

## Languages

Standard for every city: **English, Spanish, German, Russian and Mandarin**, plus the local language if it is another one. English is the text inside the app itself. Each other language is one file, and the phone loads only the one it needs.

- The sources are in the kit, folder `languages`: `keys.json` (all English texts, in order), `patterns.json` (sentences with a number or name in them), `food-kinds.json`, and `es.txt`, `de.txt`, `ru.txt`, `zh.txt`. Every line has the same number as its English text.
- `node build.js APP_FOLDER` checks the numbering and writes the `.js` files. It warns when a number in a text differs from the English.
- For a new city: translate the 22 or so sights in `@places` and the Info tab in `@info`, and change the lines that name Córdoba. The rest is ready.
- For a new language: copy `de.txt`, translate it, add the code in `build.js`, in `LANG` and `money` in `index.html`, in the first script of `index.html` (two places on that line), and in `CORE` in `sw.js`.
- Translate meaning, not words. German uses du, Russian uses вы. Russian uses forms such as "Остановок: 9", which fit every number. Names of streets and places stay in the local spelling, so people can find the signs. Russian and Mandarin show the local name next to the translated one for the main sights.
- Test each one with `t24.py`: it opens every page and lists texts that are still in English and buttons that are too narrow.

## Audio guides

**Which places get one: some, not all.** A place gets audio only if it has a real story: important history, or something you would not see without being told. In Córdoba that is a long guide for the Mezquita (11 stops, about 11 minutes) and 14 short ones of about a minute. Restaurants, ordinary squares, addresses and places people add themselves keep only the written text.

1. Write the text for listening: short sentences, what to look at now, one good story. Check every fact first, and say it when something is only a legend.
2. Record with the Kokoro voice, free and without an account: `af_heart` for English, `ef_dora` for Spanish. It also has Mandarin, French, Italian, Portuguese, Hindi and Japanese voices. **It has no German or Russian**, those would need another voice. The scripts `vo.py`, `vo_p.py`, `chap.py`, `mkguide.py` and `mkguide2.py` make the recordings, the start and end times, and `guide.js`.
3. Names need a hand-written pronunciation, see `N` in `vo.py`.
4. One `.m4a` file per language, about 5 MB each. The full text is always shown too.
5. Now in the app: audio in English and Spanish. The other languages see a note about that.

## Put it online

New GitHub repository, public. Upload all files, then Settings, Pages, Branch `main`, `/ (root)`. The address is `iggor03.github.io/Name/` and capital letters count. Updates from an iPhone: Safari, `github.com/iggor03/Name/upload/main`, choose files, Commit changes. New files go in the main folder, because phones cannot upload folders.

The shared trip needs a Firebase Realtime Database (free, no card): console.firebase.google.com, new project, Realtime Database, Locked mode, paste the rules from README.md, Publish. Then paste its address in the app under Places, Walking together, and tap Invite. One database can serve several cities, because every trip has its own secret code. Never put the database address or an invite link in the repository.

## Rules we learned the hard way

- Themes and language belong to one phone. Only things sent through `put()` are shared.
- Weak signal is normal. Everything that loads must try again, and an update must never delete the saved map before the new one is complete.
- The class name `top` belongs to the tab bar. Giving it to anything else breaks that thing. Check for name clashes in styles and code.
- iPhone Safari colours the area behind the clock from the element at the top edge (`#edge`).
- Location needs https and permission in two places in the iPhone settings. The app explains this itself.
- Audio must start from a tap. The app plays from the web first and saves the file meanwhile.
- When a map picture changes, give the picture box in `sw.js` a new name, or phones keep the old one.
- When files change, raise the number in `CACHE` in `sw.js`.
- The offline copy only starts on a github.io address, not in a test on your own computer.
- `L` is the name of the map library. Do not use it for anything else.
- The files in the app folder have no build step, except the language files and `guide.js`.
- Test at 360 and 393 pixels wide, in all themes, all languages, with no signal and with bad signal, and with two phones sharing.

## Checklist before you say it is ready

- [ ] Every sight: position at the entrance, hours, closed days, price and source checked this month
- [ ] Shortest route is right for every day and for all days together
- [ ] Large city: nearest metro, train or bus for each sight, tickets and last departures checked
- [ ] The map covers the whole centre and a sensible margin for this city, with all sights, the place we stay and the station inside
- [ ] Food prices are from this city, in its own currency, and none of the Córdoba numbers are left in `food.js`
- [ ] Info tab: every fact checked, about this city and region, in all languages
- [ ] Short note about typical food is about this region
- [ ] Food places asked for today, closed ones removed, new openings added, dates in the app are real
- [ ] Food: currency, 7 typical prices with at least 5 sources each, checked places, dishes
- [ ] No text about Córdoba left: search all files for "rdoba", "Mezquita" and "€"
- [ ] `cordoba-walk` and all `cordoba-` boxes renamed
- [ ] Light and Dark: identical to Córdoba, with nothing of any one city in them
- [ ] The city's own theme: own logo and colours, comes up first, `check-theme.js` finds nothing, name and note translated
- [ ] All languages: no English left, no cut-off buttons, all three themes
- [ ] Audio plays, only for places with a real story, text next to it
- [ ] Demo walk, real walk, go to one place, history, shared trip with two phones
- [ ] No signal: map, texts and saved audio still work. Weak signal: the map comes by itself
- [ ] No database address, invite link or personal data in the repository
- [ ] README, icon and this manual updated

The tests are in the kit, folder `tests`. Start a web server in the app folder on port 8123 (`python3 -m http.server 8123`), then run each one: `t4` sharing, `t7` history, `t8` walking, `t9` food, `t16` go to, `t20` big map, `t21` weak signal, `t22` audio (needs `rs.py`), `t23` moving the panel, `t24` languages, `t25` languages without signal, `t26` prices, `t27` Info tab and food note, `t28` pictures of every theme, `t29` times in the list. They need Playwright and Chrome. A computer cannot test the real GPS, so walk around the block once.

## How we work

**Everything new is made in Córdoba, in one chat. The other cities wait and get everything in one bigger update.** Nobody works on two cities at the same time.

1. Build and test every new function, design change and bug fix in Córdoba.
2. In the same step, update the manuals: this one if a file, a step or a city line changed, `CODE.md` if the code works differently or a bug was fixed. Put changed scripts in `city-kit.zip`.
3. Raise the version, which is the number in `CACHE` in `sw.js` (`cordoba-22` is version 22), and add a line to "Changes" with that number.
4. Add the change to "Waiting for the other cities" below.
5. When enough has collected, or before a trip to that city, update the city once, in its own chat.

Only a serious bug, such as an app that does not open, goes to the other cities at once. In a city's own chat, only things of that city are changed: sights, hours, prices, food, texts. If a new function is made there anyway, it is brought to Córdoba before any other city gets it.

### Updating a city

Paste this in the chat of that city:

> Update this app to the newest Córdoba version. Clone https://github.com/iggor03/Cordoba again and read "How we work" in MANUAL.md, then CODE.md. Bring over everything listed under "Waiting for the other cities", exactly as it is in Córdoba. Compare index.html, sw.js and themes.js with Córdoba and fix every difference that does not belong to this city. Translate new texts into every language of this app. Raise the CACHE number, run the tests, and give me only the changed files.

Then tell the Córdoba chat that the city is up to date, so the list below can be shortened.

### Where each city stands

| City | Repository | Has everything up to version |
|---|---|---|
| Córdoba (master) | iggor03/Cordoba | 22 |
| Barcelona | iggor03/Barcelona | 22 |

### Waiting for the other cities

- **Version 19, themes:** Light is the blue and white look, a new coloured Dark, "Original" is gone. In `index.html` the `:root` colours, the `data-look=dark` styles, `LOOKS`, `SWATCH`, the Settings choices and the script at the top. `themes.js` as a whole. Two theme texts changed and two went, in every language.

- **Version 20, city theme:** three themes: the city's own first, then Light and Dark. "Automatic" is gone, with its two texts in every language. New file `city-theme.js`, made new for each city as described in "Themes". Copy from Córdoba: `themes.js` as a whole, and in `index.html` the script at the top, the `data-look=city` styles, `#mark`, `OWN`, `wanted`, `SWATCH`, `picture` and the Settings choices. Add `city-theme.js` to `CORE` in `sw.js`. `build.js` reads two more texts.

- **Version 21, smooth Dark map:** copy `themes.js` as a whole and the `SWATCH` line in `index.html`.

- **Version 22, time limits:** in `index.html` the three `AbortSignal.timeout` parts in `measureFar`, the search and `map.on('click')`. Barcelona has it already.

### Waiting for Córdoba

Made in Barcelona, not yet in the master:

- Any number of days (`NDAYS`, `ALL`, `EACHDAY`).
- Public transport (`go`, `transit`, `FARWALK`, "Getting around").

**Planned after that:** move the city lines from `index.html` into one file, `city.js`. Then every city uses the identical `index.html`, and an update is a plain copy.

## Changes

- 26 Dec 2026: map, shortest route, live location, Places, visited, shared trip, History.
- 27 Dec 2026: path that follows you, Food, Settings with themes and Spanish, Go to, prices, coffee, tutorial video.
- 28 Dec 2026: Mezquita audio guide, 14 place audio guides, scrollable tabs, bigger map, weak signal fixes, panel fix, this manual.
- 28 Dec 2026, evening: German, Russian and Mandarin. Price levels compared with typical prices in the city, currency setting. Manual made complete enough to start without the old chat.
- 28 Dec 2026, night: rule for how big the map is in each city.
- 29 Dec 2026: Info tab (`info.js`), short note about typical food, one sentence about how the price levels work.
- 29 Dec 2026: Light and Dark no longer show the Mezquita. Neutral themes for every city, one pin shape, one set of saved map pictures.
- 29 Dec 2026: times just before a full hour are right again.
- 29 Dec 2026: how to do any number of days, and public transport. Both come from the Barcelona app.
- 29 Dec 2026, version 19: the blue and white look is now Light. New coloured Dark. The black and white themes and "Original" are gone.
- 29 Dec 2026: "How we work": Córdoba first, other cities in one bigger update.
- 29 Dec 2026, version 20: every city has its own theme, shown first (`city-theme.js`). Light and Dark are the same everywhere. Automatic is gone. The river is blue in the painted maps again.
- 30 Dec 2026, version 21: the Dark map is no longer grainy. Clean letters, no red dots, streets darker than the blocks.
- 30 Dec 2026, version 22: adding a place and searching no longer wait for a service that is down.
- 29 Dec 2026: "Keeping it fresh": closed and new places, and a refresh before every trip.
