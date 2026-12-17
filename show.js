/* Aufguss Studio – show player: the designed infusion, performed as one timeline.
   It walks through the plan's phases in real time (8 minutes are 8 minutes) and plays each step with
   the chosen figure. Steps whose technique has no animation yet are shown with the closest animated
   move of the same phase, and the caption says so. Motion within a move comes from the existing
   demos; the motion format from the body solver will replace that later. */
(function (root) {
  "use strict";
  // calm moves for talking, pouring and airing: the towel held in front, a slow sway (and a pour reach)
  const hold = (y, z) => [[0, [0.3, y, z], [-0.3, y, z]], [0.25, [0.32, y + 0.03, z + 0.02], [-0.28, y + 0.02, z + 0.02]], [0.5, [0.3, y + 0.01, z], [-0.3, y + 0.01, z]], [0.75, [0.28, y + 0.02, z + 0.02], [-0.32, y + 0.03, z + 0.02]]];
  const REST = { id: "_rest", name: { en: "Talking to the guests", de: "Mit den Gästen sprechen" }, demo: { kind: "keys", grip: "spread", speed: 0.18, cloth: [0.75, 0.5], keys: hold(1.12, 0.3) } };
  const POUR = { id: "_pour", name: { en: "Pouring", de: "Aufgießen" }, demo: { kind: "keys", grip: "spread", speed: 0.22, cloth: [0.75, 0.5],
    keys: [[0, [0.3, 1.12, 0.3], [-0.3, 1.12, 0.3]], [0.3, [0.42, 0.85, 0.55], [-0.25, 1.05, 0.32]], [0.55, [0.42, 0.82, 0.58], [-0.25, 1.05, 0.32]], [0.8, [0.32, 1.1, 0.32], [-0.3, 1.12, 0.3]]] } };
  const STAND_IN = { spread: ["propeller", "circles"], distribute: ["pizza", "eight", "wheel", "super-eight"], peak: ["delphin", "eight"], abschlag: ["delphin", "slap"] };

  function segments(plan, byId, lang) {
    const L = (o) => (o && (o[lang] || o.en)) || "";
    const out = [], sec = (m) => m * 60;
    for (const p of plan.phases) {
      const steps = p.steps || [];
      const techs = steps.filter((s) => s.kind === "tech" && s.chosen);
      const notes = steps.filter((s) => s.kind === "note" || s.kind === "music").map((s) => s.text);
      if (!techs.length) { out.push({ phase: p, title: p.title, label: L(REST.name), text: p.text || "", tech: REST, dur: sec(p.dur) }); continue; }
      // every phase keeps exactly its planned length: pour and short Abschlag take a share, the techniques split the rest
      const total = sec(p.dur), pour = steps.find((s) => s.kind === "pour"), ab = steps.find((s) => s.kind === "abShort");
      const pourDur = pour ? Math.min(20, total * 0.2) : 0, abDur = ab ? Math.min(15, total * 0.15) : 0;
      const each = (total - pourDur - abDur) / techs.length;
      if (pour) out.push({ phase: p, title: p.title, label: L(POUR.name), text: pour.text, tech: POUR, dur: pourDur });
      techs.forEach((s, i) => {
        const x = byId[s.chosen], phase = (x && x.phase && x.phase[0]) || "distribute";
        let shown = x, stand = null;
        if (!x || !x.demo) { const alt = (STAND_IN[phase] || STAND_IN.distribute).map((id) => byId[id]).find((y) => y && y.demo); shown = alt; stand = alt; }
        out.push({ phase: p, title: p.title, label: (s.label ? s.label + " · " : "") + L(x && x.name), text: i === 0 ? (notes.join(" ") || p.text || "") : "", tech: shown, standIn: stand, real: x, dur: each });
      });
      if (ab) { const d = byId.delphin || byId.slap; out.push({ phase: p, title: p.title, label: "Abschlagen", text: ab.text, tech: d, dur: abDur }); }
    }
    let t = 0; out.forEach((s) => { s.start = t; t += s.dur; });
    return { segs: out, total: t };
  }

  function mount(host, plan, opts) {
    const { byId, lang, colors, onClose } = opts;
    let figure = opts.figure || "alyona";
    const tx = (en, de) => (lang === "de" ? de : en);
    const { segs, total } = segments(plan, byId, lang);
    const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
    const I = (n) => `<i class="ico" style="-webkit-mask-image:url(assets/icons/${n}.svg);mask-image:url(assets/icons/${n}.svg)" aria-hidden="true"></i>`;
    host.innerHTML = `
      <div class="show stagecol">
        <header class="ctxbar dark"><button class="iconbtn" id="shClose" aria-label="${tx("Close", "Schließen")}">${I("back")}</button><span class="ctx">${tx("Watch the infusion", "Aufguss ansehen")}</span></header>
        <h2 id="shTitle" class="shtitle"></h2><p id="shLabel" class="shlabel"></p>
        <p id="shStand" class="standin" hidden></p>
        <div class="spot"><canvas id="shCanvas" width="480" height="480"></canvas><span class="who" id="shWho"></span></div>
        <div class="clockrow"><span id="shClock" class="num"></span><span id="shTotal" class="num"></span></div>
        <div class="bar" id="shBar">${segs.map((s, i) => `<button data-seg="${i}" style="flex:${s.dur}" title="${s.title} · ${s.label}" aria-label="${s.title} · ${s.label}" class="seg seg-${s.phase.type}"></button>`).join("")}<i id="shHead"></i></div>
        <div class="ratectl"><button class="iconbtn play" id="shPlay" aria-label="${tx("Pause", "Pause")}">${I("pause")}</button>
          <span class="rlabel">${tx("Preview speed", "Vorschau-Tempo")}</span>${[1, 4, 16].map((k) => `<button class="rate" data-rate="${k}">${k}×</button>`).join("")}</div>
        <div class="figrow">${[["alyona", lang === "de" ? "Aljona" : "Alyona"], ["keledi", "Kē Lèdí"], ["bear", tx("Bear", "Bär")]].map(([f, n]) => `<button class="rate" data-shfig="${f}">${n}</button>`).join("")}</div>
        <h3 class="now">${tx("Now", "Jetzt")}</h3>
        <p id="shText" class="shtext"></p>
      </div>`;
    const $ = (q) => host.querySelector(q);
    let clock = 0, rate = 1, playing = true, cur = -1, demo = null, last = performance.now(), raf = 0;
    const FIGN = { alyona: lang === "de" ? "Aljona" : "Alyona", keledi: "Kē Lèdí", bear: tx("Bear", "Bär") };
    const mark = () => { host.querySelectorAll("[data-rate]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.rate === rate)); host.querySelectorAll("[data-shfig]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.shfig === figure)); $("#shWho").textContent = FIGN[figure] || figure; };
    const show = (i) => {
      cur = i; const s = segs[i];
      if (demo) { demo.destroy(); demo = null; }
      demo = new root.TechniqueDemo($("#shCanvas"), s.tech, { figure, colors });
      if (playing) demo.play();
      $("#shTitle").textContent = s.title;
      $("#shLabel").textContent = s.label;
      const st = $("#shStand"); st.hidden = !s.standIn;
      if (s.standIn) st.textContent = tx(`No animation for this move yet: shown as ${s.standIn.name.en}.`, `Für diese Technik gibt es noch keine Animation: gezeigt als ${s.standIn.name.de || s.standIn.name.en}.`);
      $("#shText").textContent = s.text || "";
    };
    const at = (t) => { let i = segs.findIndex((s) => t < s.start + s.dur); return i < 0 ? segs.length - 1 : i; };
    const frame = (now) => {
      const dt = Math.min(0.25, (now - last) / 1000); last = now;
      if (playing) clock = Math.min(total, clock + dt * rate);
      const i = at(clock); if (i !== cur) show(i);
      $("#shClock").textContent = mmss(clock); $("#shTotal").textContent = mmss(total);
      $("#shHead").style.left = (100 * clock / total).toFixed(2) + "%";
      if (clock >= total && playing) { playing = false; $("#shPlay").innerHTML = I("play"); $("#shPlay").setAttribute("aria-label", tx("Again", "Nochmal")); if (demo) demo.pause(); }
      raf = requestAnimationFrame(frame);
    };
    host.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "shClose") { stop(); onClose && onClose(); }
      else if (b.id === "shPlay") { if (clock >= total) { clock = 0; cur = -1; } playing = !playing; b.innerHTML = I(playing ? "pause" : "play"); b.setAttribute("aria-label", playing ? tx("Pause", "Pause") : tx("Play", "Abspielen")); if (demo) playing ? demo.play() : demo.pause(); }
      else if (b.dataset.rate) { rate = +b.dataset.rate; mark(); }
      else if (b.dataset.seg) { clock = segs[+b.dataset.seg].start + 0.01; }
      else if (b.dataset.shfig) { figure = b.dataset.shfig; opts.onFigure && opts.onFigure(figure); show(cur); mark(); }
    };
    function stop() { cancelAnimationFrame(raf); if (demo) { demo.destroy(); demo = null; } }
    mark(); raf = requestAnimationFrame(frame);
    return { stop, segs, total };
  }
  root.AufgussShow = { mount, segments };
})(typeof window !== "undefined" ? window : globalThis);
