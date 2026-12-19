// The six sauna masters as real 3D figures (rigged glTF from the body solver), doing the one-hand Helicopter
// from Michael's own clips, with the app's towel cloth pinned at the grip the way helicopter.mjs does it.
import * as THREE from "./vendor/three/three.module.min.js";
import { GLTFLoader } from "./vendor/three/GLTFLoader.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { bindAufguss } from "./fig3d/motion.mjs";

const $ = (s) => document.querySelector(s);
const qs = new URLSearchParams(location.search);
const state = { fig: qs.get("fig") || "alyona", variant: qs.get("v") || "fore", playing: true, tempo: 1 };

const canvas = $("#stage");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!qs.get("rec") });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.background = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#F7F2E9");
const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 160);
camera.position.set(0.8, 1.4, 4.9);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1.15, 0); controls.enableDamping = true; controls.minDistance = 1.2; controls.maxDistance = 8; controls.maxPolarAngle = Math.PI * 0.55;
scene.add(new THREE.HemisphereLight(0xfff4e6, 0x8a6a50, 1.6));
const sun = new THREE.DirectionalLight(0xffffff, 1.8); sun.position.set(1.5, 3, 2.5); scene.add(sun);
const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 48), new THREE.MeshStandardMaterial({ color: 0xe6d6c2, roughness: 1 }));
floor.rotation.x = -Math.PI / 2; scene.add(floor);

// Use the visible canvas between the controls, including narrow phones.
const gap = 1.15;
let count = 1;
function resize() {
  const top = $(".top").offsetHeight, w = innerWidth, h = Math.max(1, innerHeight - top - $(".bar").offsetHeight);
  Object.assign(canvas.style, { top: top + "px", width: w + "px", height: h + "px" });
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const halfWidth = (count > 1 ? 1.61 : 1.47) + (count - 1) * gap / 2;
  // The outermost towel swings closer to the lens in the angled lineup.
  const depth = count > 1 ? 1.45 : .65;
  const dist = Math.max(1.43 / tan, halfWidth / (tan * camera.aspect)) + depth;
  const dir = camera.position.clone().sub(controls.target).normalize();
  controls.target.set(0, 1.22, 0);
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  controls.maxDistance = Math.max(8, dist * 1.6);
  controls.update();
}
addEventListener("resize", resize);
const observer = new ResizeObserver(resize);
observer.observe($(".top")); observer.observe($(".bar")); resize();

// ---------- data ----------
const loader = new GLTFLoader();
const cache = {};
const getJSON = (u) => fetch(u).then((r) => r.json());
async function motion(v) {
  if (!cache[v]) cache[v] = Promise.all([getJSON(`fig3d/propeller-${v}.json`), getJSON(`fig3d/propeller-${v}-wrist.json`)]).then(([body, wrist]) => ({ body, wrist }));
  return cache[v];
}
async function figure(f) {
  if (!cache[f]) cache[f] = loader.loadAsync(`fig3d/${f}.glb`).then((g) => {
    g.scene.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; } });
    // the face pass widened the face texture across the head; narrow the whole head ear-to-ear to match the drawings
    const head = g.scene.getObjectByName("head"); const hx = +(qs.get("hx") || 1); if (head && hx !== 1) head.scale.x = hx; // narrowing is baked into the models now
    return { scene: g.scene, drive: bindAufguss(g.scene) };
  });
  return cache[f];
}

// ---------- pose interpolation ----------
const lerp = (a, b, u) => a.map((x, k) => x + (b[k] - x) * u);
function lerpFrame(a, b, u) {
  if (Array.isArray(a)) return typeof a[0] === "number" ? lerp(a, b, u) : a.map((x, i) => lerpFrame(x, b[i], u));
  if (a && typeof a === "object") { const o = {}; for (const k in a) o[k] = lerpFrame(a[k], b[k], u); return o; }
  return a;
}
const unit = (a) => { const n = Math.hypot(...a) || 1; return a.map((x) => x / n); };
function sample(m, phase) {
  const F = m.body.frames, W = m.wrist.frames, n = F.length, x = ((phase % 1) + 1) % 1 * n, i = Math.floor(x) % n, j = (i + 1) % n, u = x - Math.floor(x);
  return { frame: lerpFrame(F[i], F[j], u), grip: lerp(F[i].arms.R.hd, F[j].arms.R.hd, u),
    edge: unit(lerp(W[i].driveEdge, W[j].driveEdge, u)), outward: unit(lerp(W[i].driveOutward, W[j].driveOutward, u)) };
}

// ---------- towel: the app's own cloth, pinned like helicopter.mjs (one per figure) ----------
const COLS = 4, ROWS = 12;
// Body heights (Michael): Henrik 1.95 m, Thiago ~1.84, Kojo 1.81, Aljona 1.76, Zawadi 1.72, Kē Lèdí ~1.68; the GLBs are built at ~1.875 m.
const HEIGHT = { alyona: 1.76, keledi: 1.68, henrik: 1.95, thiago: 1.84, zawadi: 1.72, kojo: 1.81 }, BIND_H = 1.875;
function makeActor(f, id, x) {
  const rig = new THREE.Group(); rig.scale.setScalar((HEIGHT[id] || BIND_H) / BIND_H); rig.position.x = x;
  const geo = new THREE.PlaneGeometry(1, 1, COLS - 1, ROWS - 1);
  const towel = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf8f4ec, roughness: 0.95, side: THREE.DoubleSide }));
  towel.frustumCulled = false; rig.add(f.scene); rig.add(towel);
  return { id, rig, f, geo, towel, cloth: null };
}
function attach(a, s) {
  const cloth = a.cloth, off = (v, k) => s.grip.map((x, i) => x + v[i] * k);
  cloth.pin.clear();
  cloth.pin.set(cloth.idx(0, 0), s.grip);
  cloth.pin.set(cloth.idx(1, 0), off(s.edge, 0.07));
  cloth.pin.set(cloth.idx(0, 1), off(s.outward, cloth.h / (cloth.rows - 1)));
  for (const [i, p] of cloth.pin) { cloth.q[i] = cloth.p[i].slice(); cloth.p[i] = p.slice(); }
}
function resetCloth(a, m) {
  a.cloth = new window.AufgussCloth(COLS, ROWS, 0.375, 1);
  const s = sample(m, 0);
  a.cloth.place((i) => s.grip.map((x, k) => x + s.outward[k] * Math.floor(i / COLS) / (ROWS - 1) + s.edge[k] * (i % COLS) * 0.125));
}
function drawTowel(a) {
  const pos = a.geo.attributes.position, p = a.cloth.p;
  for (let i = 0; i < p.length; i++) pos.setXYZ(i, p[i][0], p[i][1], p[i][2]);
  pos.needsUpdate = true; a.geo.computeVertexNormals();
}

// ---------- scene state ----------
let actors = [], mot = null, phase = 0, last = performance.now(), acc = 0;
const ALL = ["henrik", "thiago", "kojo", "alyona", "zawadi", "keledi"];
const hint = $("#hint").textContent;
if (state.fig !== "all" && !ALL.includes(state.fig)) state.fig = "alyona";
if (!["fore", "back"].includes(state.variant)) state.variant = "fore";
let epoch = 0;
async function load() {
  const request = ++epoch;
  $("#msg").textContent = "Lade …"; $("#msg").style.display = "";
  const ids = state.fig === "all" ? ALL : [state.fig];
  const variant = state.variant;
  let figs, m;
  try {
    [figs, m] = await Promise.all([Promise.all(ids.map(figure)), motion(variant)]);
  } catch (error) {
    if (request !== epoch) return;
    for (const id of [...ids, variant]) {
      const pending = cache[id];
      pending?.catch(() => { if (cache[id] === pending) delete cache[id]; });
    }
    $("#msg").textContent = "Konnte das 3D-Modell nicht laden: " + error.message;
    return;
  }
  if (request !== epoch) return;
  for (const a of actors) { a.towel.material.dispose(); a.rig.remove(a.f.scene); scene.remove(a.rig); a.geo.dispose(); }
  $("#hint").textContent = $('[data-fig="' + state.fig + '"]').title || hint;
  actors = figs.map((f, i) => makeActor(f, ids[i], (i - (ids.length - 1) / 2) * gap));
  mot = m; phase = 0; for (const a of actors) { scene.add(a.rig); resetCloth(a, m); }
  count = ids.length; resize();
  $("#msg").style.display = "none";
  document.querySelectorAll("[data-fig]").forEach((b) => b.classList.toggle("on", b.dataset.fig === state.fig));
  document.querySelectorAll("[data-var]").forEach((b) => b.classList.toggle("on", b.dataset.var === state.variant));
}
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (actors.length && mot) {
    if (state.playing) {
      acc += dt * state.tempo;
      const h = 1 / 240;
      while (acc >= h) { phase += h * mot.wrist.turnsPerSecond; const s = sample(mot, phase); for (const a of actors) { attach(a, s); a.cloth.step(h, 0.9995); } acc -= h; }
    }
    const fr = sample(mot, phase).frame; for (const a of actors) { a.f.drive(fr); drawTowel(a); }
  }
  controls.update(); renderer.render(scene, camera);
  if (!qs.get("rec")) requestAnimationFrame(tick);
}

document.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => { state.fig = b.dataset.fig; load(); }));
document.querySelectorAll("[data-var]").forEach((b) => (b.onclick = () => { state.variant = b.dataset.var; load(); }));
$("#play").onclick = () => { state.playing = !state.playing; $("#play").textContent = state.playing ? "Pause" : "Abspielen"; };
$("#tempo").onclick = () => { state.tempo = state.tempo === 1 ? 0.5 : state.tempo === 0.5 ? 0.25 : 1; $("#tempo").textContent = state.tempo + "×"; };

window.__fig3d = { state, setPhase: (p) => { phase = p; }, get ready() { return !!(actors.length && mot); }, render: () => renderer.render(scene, camera), camera, controls, step: (n) => { for (let i = 0; i < n; i++) { phase += mot.wrist.turnsPerSecond / 240; const s = sample(mot, phase); for (const a of actors) { attach(a, s); a.cloth.step(1 / 240, 0.9995); } } } };
load();
if (!qs.get("rec")) requestAnimationFrame(tick);
// recording hook (?rec=1): advance by one video frame, orbit the camera, return a JPEG
window.__fig3d.frame = (fps, orbitDeg) => {
  window.__fig3d.step(Math.round(240 / fps)); const fr = sample(mot, phase).frame; for (const a of actors) { a.f.drive(fr); drawTowel(a); }
  const r = Math.hypot(camera.position.x, camera.position.z), a = Math.atan2(camera.position.x, camera.position.z) + orbitDeg * Math.PI / 180;
  camera.position.x = r * Math.sin(a); camera.position.z = r * Math.cos(a); camera.lookAt(controls.target);
  renderer.render(scene, camera); return canvas.toDataURL("image/jpeg", 0.9);
};
