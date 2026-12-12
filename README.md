# Little Lanka V0.3.1 — Architectural refinement

Back up V0.3 via GitHub Code > Download ZIP. Extract this archive and upload all six files to the existing repository root on main. Commit, wait for Pages deployment, then Ctrl+F5. No build step. Internet and WebGL required.

Start with bundled Kurunegala, 500 m, High. Click Asset Studio and select House, Shop, Tuk-tuk, Bus or Car. Drag to rotate. Click a city building then Focus building. Statistics include simulated vehicles by type and pedestrians. Existing map, cache, imports, save/reload, fullscreen and lighting controls remain.

Roof styles depend on footprint geometry; irregular buildings retain flat roofs. Commercial details depend on OSM tags. House and shop previews are illustrative samples, not exact city meshes. Traffic follows connected segment endpoints where available, reverses at dead ends, and does not model junction priority, collision avoidance or turn restrictions. Left-hand offsets are simulated. Performance improvements batch repeated facade geometry; large areas remain experimental. Terrain is flat. JavaScript syntax checked; browser rendering and live API not tested. OSM attribution and ODbL apply to geographical data.
