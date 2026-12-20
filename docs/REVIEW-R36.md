# Review of R3.6 (Claude, 20 Dec 2026)

Roles (Michael, 20 Dec): ChatGPT leads creative and 3D. Claude reviews, keeps the app on its purpose, tests in a real browser and publishes after Michael's yes.

**Result: good to publish with the fixes in this branch.** All seven suites and a real Chrome run (DE/EN, every page) pass. Not tested: a real phone.

## Fixed here
1. **Torn towel.** `master3d.mjs` rebuilt the towel mesh only when the point count changed. Helicopter (4x12) and Parachute (8x6) both have 48 points, so after a Helicopter the next towel was drawn as spikes. The live R3.5 has this too. It is now keyed on the grid. `tools/check-cloth.mjs` tests every switch between the 25 moves.
2. **Speckled faces.** The face textures of Henrik, Thiago, Zawadi and Kojo used `minFilter` LINEAR (no mipmaps). Now LINEAR_MIPMAP_LINEAR (9987). Please export future GLBs this way.
3. **Offline cache:** both GLBs added, v53.

## For the next creative round
- Zawadi and Kojo: the neck and arms are paler and greyer than the face. The shoulders still look like separate balls.
- Wave camera: good distance, but the master is seen from behind or the side and the front guests fill a third of the picture. The hands and the towel path are what people want to learn from, so show them from the front or at a three-quarter angle.
- Steam: the dots line up in visible rows and look like a string of lights.
- Welcome lines: Zawadi and Kojo do not mention the towel under the body and feet on the bench.

## Staying on purpose
The app is for rehearsing a real infusion and learning the moves. Not yet in the R3.6-R8 plan:
- **Learning path:** "this one I can do, this one is similar", built on docs/motion-map.json, with a link to the teacher's video and credit on every move.
- **Motion sources:** only Michael's own recordings or authored motion. YouTube is for study only.
- **Guests:** Michael approved all eight pictures for 3D on 20 Dec. Keep them light, since up to 45 sit in one cabin.
