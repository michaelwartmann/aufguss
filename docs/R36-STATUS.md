# R3.6 integration

Integrated from ChatGPT's Aufguss-R3-6.zip, based on e380e40. The overlay contains Zawadi and Kojo, six-person 3D selectors, bilingual welcome lines, and the closer wave camera. Offline cache update is pending approval. Add both GLBs to sw.js and bump v52 to v53 before publishing. Existing four designs, room lighting, gesture animations, physics and guest crowd are unchanged.

## Tested

All six Node suites passed (`tools/check-r3.mjs`, `check-r32.mjs`, `check-r33.mjs`, `check-r34.mjs`, `check-r35.mjs`, `check-r36.mjs`). All files in the existing offline cache manifest exist. The two GLBs retain the canonical rig, at 31,134 and 31,382 triangles. Visual proofs rendered using the room shader on OpenGL ES were supplied in the R3.6 ZIP. Actual Chrome/phone verification is still outstanding. Use `tools/check-r36-light.html` on a served checkout, then test the show with both new masters.

## Next

- Zawadi and Kojo cut-out kits, then distinct long-arc/double-pulse waving styles.
- Eight illustrated guests need Michael's approval before replacement 3D guest meshes.
- Voice/music/sound work, heat/comfort validation, and further recorded technique loops remain open. See HANDOVER.md for the earlier details.
- Keep the technique data, motion driver and license unchanged unless specifically updating those systems.
