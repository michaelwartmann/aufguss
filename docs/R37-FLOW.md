# R3.7 · Flow / Strömung

Select Flow in Show or Physik to look across the stove and the occupied benches. This switches off the automatic camera. Drag to orbit, tap Flow again to reframe, or tap Auto camera to follow the master.

Chromium captures from the shared Show component, Aufguss example cabin, 125 ml split between pours, one Helicopter spread and direct Delphin waves.

- [0:34 · after the first pour](../design/flow-pour.jpg)
- [0:48 · ceiling flow after the second pour](../design/flow-ceiling.jpg)
- [1:16 · direct wave](../design/flow-wave.jpg)

## Reading the field

The vertical grid runs from the stove toward the seat centroid. White arrows show velocity projected into that plane. Coloured tracers sample all depths. Both are drawn over the room for visibility, so a tracer over a guest can be in front of or behind them. Up to 340 tracers follow the current cell velocity in simulation seconds, using substeps of at most 50 ms and 40% of a cell. On a long seek the trails restart. Screen spacing limits clutter. In-plane speeds below 0.004 m/s and 3D speeds below 0.012 m/s are omitted. Arrow lengths are compressed for readability.

Colour shows the guest model's estimated heat transfer to skin (convection plus condensation) at each sampled location. The fixed scale clips below 0 and above 600 W/m². The worker sends water vapour concentration W alongside T, tagged vapour and the three velocity components. The overlay calls physics2.js skin() with local T, W, speed and the run's skin parameters. Actual guest reports use spatially averaged probes. A nearby grid cell can differ. This is a coarse educational model, without a prescribed circulation loop, comfort threshold or safety guarantee. The amount of visible return flow depends on the room and scenario.

Under reduced motion the section freezes during playback. Pause or seek to sample another instant. No moving trails are drawn. A 360 CSS pixel Chromium run checked the still canvas during playback, its refresh on pause and normal animation after changing preferences. Device performance remains untested.

## Integration

For offline publication add **room-flow.mjs** to the service worker cache list and refresh rehearsal-sim.mjs, room-worker.js, room3d.mjs, room3d-ui.mjs and styles/r3.css together with the guest changes. The review images stay out of the app cache. No changes to sw.js here.

Run node tools/check-flow.mjs for the field, axes, skin flux, integration and reduced motion checks. The existing R2, cloth and R3 through R3.7 suites also apply.
