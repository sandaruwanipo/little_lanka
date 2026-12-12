# Little Lanka V0.3 — Living Sri Lanka

Back up your V0.2 repository using Code > Download ZIP. Extract this ZIP and upload all six files directly to the existing repository root, replacing old versions. Commit to main. Wait for Pages deployment under Actions, then open your site and press Ctrl+F5. No new Pages configuration is required.

Default: Kurunegala, 500 m square, High. Choose on map opens an OSM map with town presets; click to position the square and generate. Coordinate entry, refresh, seven-day browser cache, bundled data and GeoJSON import remain available. 2 km is experimental; use 500 m first. Save world downloads a JSON snapshot of data, settings, lighting and camera; Reload world imports it. Full screen hides controls; Exit exploration restores them. Pedestrians, traffic, trees and labels have toggles.

Architecture is procedural: tiled roof bands on suitable convex buildings, generic verandas and tagged shopfronts, tropical palms, stylized buses and tuk-tuks, simulated left-side vehicles and pedestrians. Traffic and pedestrians loop individual segments, not a routed or collision-aware simulation. Buildings and vegetation are illustrative, terrain flat. Larger areas may be slow and bundled data only covers the original area. Instancing batches repeated static geometry; quality adjusts render resolution and shadows. Internet required for CDN libraries, map tiles and live data. Public Overpass and tile services may fail or rate limit; use bundled/import fallback. OSM attribution must remain visible; data subject to ODbL. Do not bulk download public map tiles.

Testing: JS syntax checked; browser/WebGL, map and API connectivity not verified here. Test bundled data first, then map generation, save/reload, fullscreen and toggles. No Blender required.
