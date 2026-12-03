# How to publish Human Tsunami on Steam

*(Spanish version: `STEAM.es.md`.)*

This guide goes from the code to the store page. Steamworks steps change over time, so confirm
each one in the official documentation: <https://partner.steamgames.com/doc/home>

## 1. Run the game on your computer

You need [Node.js](https://nodejs.org/) 20 or newer.

```sh
npm install
npm start
```

The game window opens. With Steam running and `steam_appid.txt` set to `480` (Spacewar, Valve's
test app), the Steam overlay (Shift+Tab) and achievement calls work too.

Shortcuts: **F11** or **Alt+Enter** toggle fullscreen.

## 2. Create the app in Steamworks

1. Create a developer account at <https://partner.steamgames.com/>. It asks for tax and banking
   details.
2. Pay the Steam Direct fee to get an App ID. Valve publishes the amount and refund conditions in
   its documentation.
3. Write down the **App ID** and the **Depot IDs** Steamworks gives you (one for Windows, one for
   Linux).

## 3. Put your App ID in the game

- In `desktop/main.js`, change `STEAM_APP_ID = 480` to your App ID.
- In `steam_appid.txt`, put your App ID (only used when testing with `npm start`; it is not
  shipped in the packaged game).
- In `steam/app_build.vdf` and `steam/depot_*.vdf`, replace `YOUR_APP_ID`, `YOUR_DEPOT_WINDOWS`
  and `YOUR_DEPOT_LINUX`.

## 4. Create the achievements in Steamworks

The game already unlocks them. Create them under *Stats & Achievements* with these exact API names:

| API name             | Suggested name           | How it is earned                                         |
|----------------------|--------------------------|----------------------------------------------------------|
| `FIRST_SHOW`         | Opening Night            | Finish any event                                         |
| `PERFECT_PLAZA`      | Not a Scratch            | The Plaza with zero trampled and nobody stuck            |
| `PERFECT_CIRCO`      | Greatest Show on Earth   | The Circus with zero trampled and nobody stuck           |
| `LION_TAMER`         | Lion Tamer               | A lion hits one of your fences and turns around          |
| `TRAGEDY`            | That Did Not Go Well     | 500 or more trampled in a single event                   |
| `PERFECT_ESTADIO`    | Clean Sheet              | The Stadium with zero trampled and nobody stuck          |
| `PERFECT_CRUCERO`    | Smooth Sailing           | The Cruise with zero trampled and nobody stuck           |
| `PERFECT_HIPODROMO`  | Photo Finish             | The Racetrack with zero trampled and nobody stuck        |
| `PERFECT_CIUDAD`     | City That Never Tramples | The City with zero trampled and nobody stuck             |
| `GUARDIAN`           | Halt!                    | A guard stops an animal or a vehicle                     |
| `ALL_SCENES`         | Been Everywhere          | Earn at least one star in every venue                    |
| `ALL_STARS`          | Flawless Security        | Three stars in every venue                               |
| `PERFECT_VIERNES`    | Doorbuster Survivor      | Black Friday with zero trampled and nobody stuck         |
| `PERFECT_BODA`       | Happily Ever After       | Wedding of the Year with zero trampled and nobody stuck  |
| `PERFECT_TRONO`      | Spotless                 | The Golden Throne with zero trampled and nobody stuck    |
| `PERFECT_MITIN`      | Clean Campaign           | The Duck Rally with zero trampled and nobody stuck       |
| `PERFECT_TACO`       | World Record, No Injuries| The Giant Taco with zero trampled and nobody stuck       |
| `PERFECT_OVNI`       | Peaceful Contact         | Close Encounter with zero trampled and nobody stuck      |
| `PERFECT_AEROPUERTO` | Soft Landing             | The Star Arrives with zero trampled and nobody stuck     |
| `PERFECT_ARENA`      | Two Out of Three Falls   | The Arena with zero trampled and nobody stuck            |
| `PERFECT_ROCKET`     | Nominal                  | Launch Day with zero trampled and nobody stuck           |
| `PERFECT_ZOO`        | Nobody Got Eaten         | Free Zoo Day with zero trampled and nobody stuck         |
| `PERFECT_CHEESE`     | Grate Success            | The Cheese Chase with zero trampled and nobody stuck     |
| `PERFECT_ZOMBIE`     | No Brains Lost           | Zombie Walk with zero trampled and nobody stuck          |
| `PERFECT_BEACH`      | Sprinkles, Not Casualties| Free Ice Cream Beach with zero trampled and nobody stuck |
| `PERFECT_PARK`       | Happiest Place (Legally Distinct) | Grand Opening with zero trampled and nobody stuck |
| `SPACE_TOURISM`      | Space Tourism            | 100 abducted in a single show                            |
| `LOUD_AND_SAFE`      | Loud but Safe            | Three stars using all three megaphones                   |
| `MOD_COLLECTOR`      | Seen It All              | Finish shows under six different "today's twists"        |
| `MEDAL_COLLECTOR`    | Decorated                | Earn 20 medals across all venues                         |
| `PERFECT_GUERRA`     | Peace Treaty             | Battle Reenactment Day with zero pancaked and nobody stuck |
| `PERFECT_NUCLEAR`    | Stable Core              | Meltdown Open Day with zero pancaked and nobody stuck |
| `PERFECT_FABRICA`    | Zero Accidents Since Today| Factory Open Day with zero pancaked and nobody stuck |
| `PERFECT_PROCESION`  | Blessed Evacuation       | The Procession with zero pancaked and nobody stuck |
| `PERFECT_MARCHA`     | Peaceful Protest         | The Protest March with zero pancaked and nobody stuck |
| `PERFECT_METRO`      | Mind the Gap             | Rush Hour Metro with zero pancaked and nobody stuck |
| `PERFECT_MERCADO`    | No Haggling Needed       | The Market with zero pancaked and nobody stuck |
| `PERFECT_LABORATORIO`| Controlled Experiment    | Secret Lab Open House with zero pancaked and nobody stuck |
| `PERFECT_TERMINAL`   | On Schedule              | The Bus Terminal with zero pancaked and nobody stuck |
| `PERFECT_COCINA`     | Clean Kitchen            | The Kitchen at 3 AM with zero pancaked and nobody stuck |
| `TOUR_COMPLETE`      | Roadie                   | Finish a World Tour without it being cancelled |
| `TOUR_FLAWLESS`      | Legendary Tour           | Finish a World Tour with three stars in every show |

Secret achievements (hidden until unlocked; mark them *Hidden* in Steamworks). The game sends `SECRET_<ID>`:

| API name | Name | How it is earned |
|---|---|---|
| `SECRET_COW_STRIKE` | Udderly Ridiculous | A single cow bounce knocked over 10 people. |
| `SECRET_ORBIT` | Houston, We Have a Fan | 20 people launched into orbit in one show. |
| `SECRET_DOMINO` | Domino Theory | A stumble chain of 60 people in one show. |
| `SECRET_SPEEDRUN` | Express Evacuation | Everyone out in under 12 seconds, nobody pancaked. |
| `SECRET_PATIENT_ZERO` | Patient Zero | 1,000 zombies at the same time. |
| `SECRET_WRONG_SPORT` | Wrong Sport | A goal was scored while a dragon was in the stadium. |
| `SECRET_TILT` | TILT! | 50 pinball falls in one show. |
| `SECRET_LUCKY` | Lucky Bastards | A meteor hit the venue and pancaked nobody. |
| `SECRET_SHOPAHOLIC` | Retail Therapy | Someone carried nine shopping bags at once. |
| `SECRET_PANCAKE_FAN` | Pancake Enthusiast | You clicked the PANCAKED counter 25 times. Why? |
| `SECRET_NIGHTMARE` | Sleep Is For The Weak | Three stars on Nightmare difficulty. |
| `SECRET_ROACH_KING` | Long Live The King | Three stars in the kitchen: every cockroach reached the cake. |


Easter eggs (one hidden object per venue, double-click it; also *Hidden*). The game sends `SECRET_EGG_<VENUE>`:

| API name | Name | Where |
|---|---|---|
| `SECRET_EGG_PLAZA` | Safety Theatre | plaza |
| `SECRET_EGG_CIRCO` | Clown Car Parking Ticket | circo |
| `SECRET_EGG_ESTADIO` | VAR Check | estadio |
| `SECRET_EGG_VIERNES` | Receipt Mountain | viernes |
| `SECRET_EGG_CRUCERO` | Shareholders First | crucero |
| `SECRET_EGG_BODA` | The Seventh Toaster | boda |
| `SECRET_EGG_HIPODROMO` | Insider Trading | hipodromo |
| `SECRET_EGG_TRONO` | Luxury, Out of Order | trono |
| `SECRET_EGG_CIUDAD` | Last-Mile Mobility | ciudad |
| `SECRET_EGG_MITIN` | Promises, Recycled | mitin |
| `SECRET_EGG_TACO` | Guac Is Extra | taco |
| `SECRET_EGG_OVNI` | Rate Your Abduction | ovni |
| `SECRET_EGG_AEROPUERTO` | The 100 ml Rule | aeropuerto |
| `SECRET_EGG_ARENA` | Tax Season | arena |
| `SECRET_EGG_ROCKET` | Plan B(illionaire) | rocket |
| `SECRET_EGG_ZOO` | Influencer Penguin | zoo |
| `SECRET_EGG_CHEESE` | The Saddest Cheese | cheese |
| `SECRET_EGG_ZOMBIE` | Undead Job Market | zombie |
| `SECRET_EGG_BEACH` | Beachfront Property | beach |
| `SECRET_EGG_PARK` | Fast Pass to a Bench | park |
| `SECRET_EGG_NUCLEAR` | Radioactive Duck | nuclear |
| `SECRET_EGG_GUERRA` | Armed Dove | guerra |
| `SECRET_EGG_FABRICA` | Employee of the Month | fabrica |
| `SECRET_EGG_PROCESION` | Blessed Wi-Fi | procesion |
| `SECRET_EGG_MARCHA` | Meta Protest | marcha |
| `SECRET_EGG_METRO` | Arriving Soon™ | metro |
| `SECRET_EGG_MERCADO` | Totally Original | mercado |
| `SECRET_EGG_LABORATORIO` | Do Not Drink | laboratorio |
| `SECRET_EGG_TERMINAL` | Schedule Valid Since 1987 | terminal |

Each achievement needs a 64×64 icon (achieved and unachieved versions).

### Steam Workshop (custom venues)

The game already publishes and reads Workshop items (Title screen → Editor → "⇪ Workshop" on a
venue, and the "From the Steam Workshop" list for subscribed ones). Each item is one small text
file, `venue.ht` (the venue's share code), plus a JPEG preview of its plan view. To switch it on:

1. In Steamworks, open *Workshop* → *General* and enable **ISteamUGC** for the app (no file
   types or in-game item definitions are needed).
2. Add the tag **Venue** under *Workshop* → *Tags* so items can be filtered.
3. Publish the Workshop changes (*Publish* tab) together with the store page.
4. Players must accept the Steam Workshop agreement once; the game opens it in the overlay when
   Steam asks for it.

Without Steam (or with App ID 480) the buttons still show, publishing reports that Steam is not
running, and share codes keep working as before.

## 5. Package

```sh
npm run dist:win     # dist/win-unpacked/Human Tsunami.exe
npm run dist:linux   # dist/linux-unpacked/human-tsunami
npm run dist:mac     # only on a Mac
```

Packaging copies `steam_api64.dll` (Windows) and `libsteam_api.so` (Linux) next to the executable.
The Windows executable gets no custom icon when packaged from Linux; for that, package on Windows
and set an icon in `package.json` (`build.win.icon`).

## 6. Upload with SteamPipe

1. Download the Steamworks SDK from Steamworks and use `tools/ContentBuilder/builder/steamcmd`.
2. From this repository's `steam/` folder:

   ```sh
   steamcmd +login YOUR_USER +run_app_build "$(pwd)/app_build.vdf" +quit
   ```

3. In Steamworks, under *Installation > General*, create the launch options:
   - Windows: `Human Tsunami.exe`
   - Linux: `human-tsunami`, with arguments `--no-sandbox` (Electron cannot use its sandbox inside
     the Steam runtime on Linux).
4. Publish the build to the `default` branch and test it from your Steam library.

## 7. Store page and price

- Steam asks for capsules in several sizes, at least 5 screenshots and, ideally, a trailer.
  Ready-to-upload material:
  - `steam/screenshots/`: 1920×1080 screenshots of different venues.
  - `steam/art/out/`: header capsule (920×430), small (462×174), main (1232×706), vertical
    (748×896), library capsule (600×900), library hero (3840×1240), library logo with transparent
    background (1280×720), page background, and 512 and 256 px icons.
  - To regenerate them: `node steam/art/render.cjs` (uses Playwright with Chromium). The design is
    in `steam/art/capsule.html` and the backgrounds in `steam/art/bg/`.
  - The library hero is upscaled from a 1824 px wide capture, so it is a bit soft. For more
    sharpness, take a 4K capture and replace `steam/art/bg/circo.jpg`.
  - `steam/trailer/human_tsunami_trailer.mp4`: a trailer recorded from the real game, with the game's
    own music and sound effects. To regenerate it:
    `xvfb-run -a -s "-screen 0 1920x1080x24" node steam/trailer/trailer.cjs`.
  - Check the current sizes in Steamworks before uploading: Valve changes them from time to time.
- Fill in the content survey. The game shows crush deaths with no blood or explicit violence;
  answer it honestly.
- Pick the price under *Pricing* from Steam's price tiers. The plan is an impulse-buy price of
  about €1–2 (for example the €1.99 / $1.99 tier). Things to keep in mind:
  - Check the current minimum price for each region in *Pricing* before announcing the price;
    Steam suggests regional prices automatically and you can adjust them.
  - Valve keeps a revenue share (30% by default), and prices in the EU and many other regions
    include VAT, so at €1.99 you receive well under €1.40 per copy. Plan your expectations on volume.
  - Very cheap games sell on the trailer and the first screenshot: put the trailer first on the page
    and use the crowd-heavy screenshots (circus, city fireworks, arena) at the top.
  - A launch discount (e.g. −20% in launch week) and joining Steam seasonal sales help a lot at this
    price; bundles with your future games too.
- Valve reviews the store page and the build before launch, and requires the page to be visible as
  "Coming Soon" for a while before you can sell. Plan the date with that in mind.

## 8. Before selling: where the idea came from

The concept comes from a TikTok video by @bonkbureau ("making trailers for games i wish
existed"). Game ideas are not copyrightable, and the code, models and art in this repository are
original. Still, do not use their name, video or footage on the store page, and consider reaching
out to them before launch.

## Included licenses

- three.js (MIT): `game/vendor/three.LICENSE`
- Rubik font (SIL Open Font License): `game/fonts/OFL.txt`
- Electron (MIT) and steamworks.js (MIT) are installed with `npm install`. Valve's Steamworks SDK
  is governed by its own Steamworks agreement.
