# 🇱🇰 Little Lanka

Interactive, browser-based maps of Sri Lanka built on OpenStreetMap data. No build step, no backend: static files for GitHub Pages.

## Modes
| Page | What it does |
|---|---|
| `index.html` | 3D world generator (Three.js): buildings, roads, terrain, walk/drive/drone explorer, Living-world search, favourites, simulated weather |
| `atlas.html` **new** | 2D Atlas: category layers, search, distance/walk-time measuring with GPX export, nearby-places radius, building-density grid, area statistics, dark mode, shareable map links |
| `open-world.html` | Open World 3D lab (synthetic, bundled or live OSM chunks) |
| `continuous.html`, `terrain-lab.html` | Experimental labs |

## Deploy on GitHub Pages
1. Create a repo and upload all files to the root.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Open `https://<user>.github.io/<repo>/` (hard refresh after updates).

## Run locally
```
python3 -m http.server 8000   # ES modules and fetch() need http, not file://
```
Tests: `node atlas-test.mjs && node explore-test.mjs && node lab-test.mjs && node living-test.mjs && node open-test.mjs`

## Atlas tips
- **Measure** then tap points; the readout shows distance, walking and cycling time. **GPX** exports the path.
- **Right-click / long-press** lists places within the chosen radius.
- The URL hash stores the map view, so **Copy link** shares the exact spot.

## Data and limits
Bundled data covers central Kurunegala only (buildings and roads). Times are straight-line estimates, not navigation. Live APIs (Overpass, Open-Meteo) and in-browser rendering were not verified here.

## Credits
Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Elevation: Open-Meteo / Copernicus DEM. Leaflet and Three.js via jsDelivr.
