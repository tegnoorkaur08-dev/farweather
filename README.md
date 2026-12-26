# Farweather

Touch the weather of any place in the world, live.

**[Open Farweather](https://farweather-iota.vercel.app/)**

![Farweather showing rain in Paris](cover.jpg)

Search a city, country, mountain or landmark and your screen becomes a window there. If it is raining, wipe the drops away. If it is snowing, push the snow. The temperature changes how everything behaves: snow at 0° melts under your hand, snow at −14° flies off as powder.

## How it works

- One HTML file with no framework: WebGL2 for the glass, Canvas for the view outside
- The sky follows the real position of the sun at that place
- The view outside is drawn in code from the region, population, elevation and temperature. It is not a map of the real street
- `src/` holds the source. Run `npm install` and `npm run build` inside it to rebuild `index.html`

## Data and credits

- Weather: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0, free for non-commercial use), with [MET Norway](https://www.met.no/en) as backup
- Places: Open-Meteo geocoding, [GeoNames](https://www.geonames.org/), [Photon](https://photon.komoot.io/) and [Nominatim](https://nominatim.org/), using © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Typeface: Archivo (SIL Open Font License)

Concept, design direction and decisions by Tegnoor Kaur. Built with AI.
