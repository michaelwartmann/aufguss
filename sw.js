// Offline cache: the app works without internet after the first visit.
const CACHE = "aufguss-v45";
const FILES = ["./", "index.html", "techniques.js", "data.js", "review.html", "pose-engine.js", "demo.js", "clip.js", "profile.js", "physics.js", "sauna.html", "plan.js", "sauna3d.js", "lab.html", "lab.js", "figur3d.html", "figur3d.js", "vendor/three/three.module.min.js", "vendor/three/GLTFLoader.js", "vendor/three/OrbitControls.js", "vendor/three/BufferGeometryUtils.js", "fig3d/motion.mjs", "fig3d/alyona.glb", "fig3d/keledi.glb", "fig3d/propeller-fore.json", "fig3d/propeller-fore-wrist.json", "fig3d/propeller-back.json", "fig3d/propeller-back-wrist.json", "app.js", "manifest.webmanifest", "cabin.js", "towelflow.js", "physics2.js", "cabin-bridge.js", "cabin-editor.js", "physics2-ui.js", "styles/r2.css", "assets/data/towelflow-v1.json", "assets/icons/add.svg", "assets/icons/edit.svg", "styles/tokens.css", "styles/shell.css", "show.js", "assets/img/home-hero.svg", "assets/fonts/dm-sans-regular.woff2", "assets/fonts/dm-sans-bold.woff2", "assets/fonts/fraunces-regular.woff2", "assets/icons/3d.svg", "assets/icons/airing.svg", "assets/icons/back.svg", "assets/icons/brand.svg", "assets/icons/check.svg", "assets/icons/chevron-down.svg", "assets/icons/chevron-right.svg", "assets/icons/close.svg", "assets/icons/favourite-checked.svg", "assets/icons/favourite.svg", "assets/icons/filter.svg", "assets/icons/flight.svg", "assets/icons/heat.svg", "assets/icons/home.svg", "assets/icons/info.svg", "assets/icons/language.svg", "assets/icons/level-advanced.svg", "assets/icons/level-beginner.svg", "assets/icons/level-pro.svg", "assets/icons/pause.svg", "assets/icons/physics.svg", "assets/icons/plan.svg", "assets/icons/play.svg", "assets/icons/pour.svg", "assets/icons/round.svg", "assets/icons/sail.svg", "assets/icons/sauna.svg", "assets/icons/scent.svg", "assets/icons/search.svg", "assets/icons/settings.svg", "assets/icons/show-play.svg", "assets/icons/spin.svg", "assets/icons/steam.svg", "assets/icons/swap.svg", "assets/icons/technique.svg", "assets/icons/timer.svg", "assets/icons/towel.svg", 
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res;
  }).catch(() => caches.match("index.html"))));
});
