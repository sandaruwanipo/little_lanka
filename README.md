# Little Lanka World Studio 0.2

1. Back up your working V0.1 repository (or create a separate branch).
2. Extract this ZIP. Upload all five website files directly into the root of `little_lanka` (not inside another folder). Commit changes.
3. GitHub Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Open your GitHub Pages URL and hard refresh (Ctrl+F5).
5. The bundled Kurunegala dataset loads first. Click Generate world for automatic OSM retrieval; Refresh data bypasses the seven-day browser cache. Coordinates default to 7.484, 80.365 and 500 m square. Imported files use the selected centre and size. Internet required for Three.js and live retrieval.

Controls: drag rotate, scroll zoom, right-drag pan, click building for metadata. Toggle trees, traffic, labels and day/night. Change quality and regenerate. Local testing: run `python -m http.server 8000` from this folder, then visit http://localhost:8000.

Limitations: flat terrain, estimated architecture, generic vegetation and street furniture, traffic loops along individual road segments (not live or routed traffic). Public Overpass can time out; use bundled data or import. The original dataset covers only part of Kurunegala. Live retrieval supports OSM ways and tree nodes, not multipolygon relations. No claim of survey accuracy. High mode can be demanding on mobile. JavaScript syntax checked, live browser rendering and API access not tested in the creation environment.

Data: original user-supplied OpenStreetMap GeoJSON; OpenStreetMap contributors, ODbL https://www.openstreetmap.org/copyright . Retain attribution and comply with applicable ODbL obligations when redistributing derived databases. Three.js loaded from jsDelivr, MIT license. No Google imagery used.
