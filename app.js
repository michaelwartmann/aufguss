// Aufguss Studio – app: settings → composer (the grammar of an Aufguss) → timeline; technique library with demos.
(function () {
  "use strict";
  const { TECHNIQUES, OPTIONS, SCENTS, STYLES, RULES, GRAMMAR, EXTRAS } = window.AUFGUSS_DATA;
  const byId = Object.fromEntries(TECHNIQUES.map((t) => [t.id, t]));

  // ---------- Text ----------
  const T = {
    en: {
      tagline: "Design your sauna infusion, round by round.",
      tabMe: "Home", tabDesign: "Compose", settings: "Settings", language: "Language", look: "Appearance", thAuto: "Auto", thLight: "Light", thDark: "Dark steam", labName: "Towel lab (3D)", tabTech: "Techniques", tabPhys: "Physics", tabSaunas: "Saunas", tabAbout: "About",
      setup: "Your infusion", minutes: "Length", min: "min", temp: "Sauna temperature", seats: "Guests who fit", clearance: "Heads on the top bench to the ceiling", clTight: "under 20 cm", clNormal: "20–40 cm", clRoomy: "more than 40 cm", reach: "Farthest guest from the oven", rNear: "under 2 m", rMid: "2–4 m", rFar: "more than 4 m", extras: "Extras", estimate: "estimate", watchTop: "Watch the top bench: if people bend forward or look pale and dizzy, ease off; dizzy guests go to a lower bench or lie down.", tightTxt: "Heads are close to the ceiling, in the hottest layer: a little less water, spread fast.", farTxt: "Far guests: the steam needs longer, keep distributing towards the back rows.", extraTxt: "Hand out: ",
      level: "Your level", lv1: "Beginner", lv2: "Intermediate", lv3: "Advanced",
      style: "Style", rounds: "Rounds", auto: "auto", theme: "Theme (optional)", themePh: "e.g. Forest morning, Ice palace",
      opening: "Opening", pour: "How you pour", scents: "Scents (one per round)", between: "Airing between rounds",
      airingAvail: "My sauna can", airNone: "not be aired", airDoor: "be aired via the door", airDraft: "get a full draft",
      music: "Music", closing: "Closing", build: "Build my infusion", plan: "Your plan", total: "Total",
      water: "Water", ice: "ice ball", perRound: "per round", swap: "Swap", tapTech: "Tap a technique to see it move.",
      phIntro: "Welcome", phOpening: "Opening ritual", phRound: "Round", phAiring: "Airing", phFinale: "Final round", phClose: "Closing",
      introTxt: "Welcome, theme and scents. Rules: anyone may leave at any time; new guests sit lower. Ask about allergies. Aim for about 25 seconds.",
      pourTxt: { ice: "Put the ice ball with {scent} on the stones, then pour {ml} ml pure water around it, slowly, ladle by ladle.",
                 water: "Pour {ml} ml water with {scent}, slowly, ladle by ladle. (Ice balls keep a separate scent per round.)",
                 iceonly: "Put the ice ball with {scent} on the stones and let it melt: gentle, steady steam." },
      spreadTxt: "Spread the steam from the ceiling down.",
      musicTxt: ["♪ Music: calm, slow, open (intro mood).", "♪ Music: building, more rhythm.", "♪ Music: the peak, strong beat; let it end with the last strike."],
      distTxt: "Distribute the heat to all benches.",
      abShort: "Short Abschlagen: one strike for each guest, so everyone gets the scent.",
      abFinal: "The real Abschlagen: strong strikes for each guest or row, now it is hottest.",
      airTxt: { door: "Open the door briefly and wave fresh air in. Heat drops a little.", draft: "Full draft: let the hot air out and start again from gentle." },
      closeTxt: { thanks: "Thank everyone. Ask people to stand up slowly and come down step by step: after the peak, blood pressure is low. Then: fresh air, cold shower, rest, drink.",
                  applause: "Bow, let the music play out. Ask people to stand up slowly. Then the cool-down tips.", silence: "A moment of silence before the door opens. Ask people to stand up slowly. Then the cool-down tips." },
      openTxt: { incense: "Light the incense (Räucherwerk) and let the smoke rise before the first pour.", hydrolate: "A few sprays of hydrolate to set the mood.",
                 bowl: "Strike the singing bowl and let it fade.", story: "Start your story: costume, first scene, first music cue." },
      warnOver: "This plan takes {got} minutes, not the {want} you set: {rounds} rounds need at least about 1.2 minutes each. Choose fewer rounds or more time.",
      warnFallback: "For {phase} none of your ticked techniques fit your limits, so a beginner technique is suggested. Tick more techniques or loosen the limits.",
      warnTooLong: "At {temp} °C a guideline maximum is about {max} minutes. Shorten the infusion or lower the temperature.",
      warnNoTech: "You haven't ticked any techniques yet. Go to Techniques and tick what you can do. Until then the beginner set is used.",
      warnWater: "Scent in the water is less elegant: the oil floats and every round smells the same. Ice balls give each round its own scent.",
      heat: "Heat", show: "Show", air: "Air", family: "Family", related: "Related", canDo: "I can do this",
      toVerify: "description to verify", tempo: "Tempo", tempoHint: "1× is the tempo of the tutorial video, which is slow and clean on purpose. Experienced masters go up to 1.5× (rotations up to 2×). Slower and the towel folds.",
      play: "Play", pause: "Pause", all: "All", mine: "Mine", close: "Close",
      fam: { sail: "Sail · two holds", spin: "Spin · one hold", flight: "Flight · throws" },
      install: "Install on your phone", installTxt: "Android: menu ⋮ → Add to Home screen. iPhone: Share → Add to Home Screen. Works offline after the first visit.",
      aboutTitle: "The grammar of an Aufguss",
      about: [
        "Before: air the cabin, prepare ice balls (one per round, a few drops of essential oil each), pure water in the bucket, towel, music.",
        "Welcome (max. 90 s): theme, scents, rules, allergies. Anyone may leave at any time.",
        "Opening ritual (optional): incense, hydrolate, singing bowl, or the first scene of a story.",
        "2–4 rounds. Each round: pour → spread from the ceiling (Helicopter) → distribute → optional short Abschlagen.",
        "Heat builds round by round. Complicated and show techniques come early, while it is not so hot yet. The last round is classic and strong.",
        "Optional airing between rounds, if the sauna allows: door open, or a full draft to start over.",
        "Final round: the real Abschlagen for every guest.",
        "Closing: thanks, door open, cool-down tips.",
        "Water: about 30 ml per m³ of room per infusion (guideline), more in later rounds.",
        "Length: guideline 6–10 minutes, at most 12, at 90 °C or more; championships 12–15 minutes.",
      ],
      aboutNote: "Prototype. The waving figure is a simulation, not a video. Techniques marked “to verify” have a name in use but no confirmed description yet.",
    },
    de: {
      tagline: "Gestalte deinen Saunaaufguss, Runde für Runde.",
      tabMe: "Start", tabDesign: "Gestalten", settings: "Einstellungen", language: "Sprache", look: "Darstellung", thAuto: "Automatisch", thLight: "Hell", thDark: "Dunkel (Dampf)", labName: "Wedel-Labor (3D)", tabTech: "Techniken", tabPhys: "Physik", tabSaunas: "Saunen", tabAbout: "Über",
      setup: "Dein Aufguss", minutes: "Dauer", min: "Min.", temp: "Saunatemperatur", seats: "Gäste, die Platz haben", clearance: "Köpfe auf der oberen Bank bis zur Decke", clTight: "unter 20 cm", clNormal: "20–40 cm", clRoomy: "mehr als 40 cm", reach: "Fernster Gast vom Ofen", rNear: "unter 2 m", rMid: "2–4 m", rFar: "mehr als 4 m", extras: "Extras", estimate: "geschätzt", watchTop: "Die obere Bank beobachten: Wenn sich Leute nach vorn beugen oder blass und schwindlig wirken, zurücknehmen; Schwindlige setzen sich tiefer oder legen sich hin.", tightTxt: "Die Köpfe sind nah an der Decke, in der heißesten Schicht: etwas weniger Wasser, schnell verteilen.", farTxt: "Ferne Gäste: Der Dampf braucht länger, weiter zu den hinteren Reihen verteilen.", extraTxt: "Reichen: ",
      level: "Dein Level", lv1: "Einsteiger", lv2: "Fortgeschritten", lv3: "Profi",
      style: "Stil", rounds: "Runden", auto: "auto", theme: "Thema (optional)", themePh: "z. B. Waldmorgen, Eispalast",
      opening: "Eröffnung", pour: "Wie du aufgießt", scents: "Düfte (einer pro Runde)", between: "Lüften zwischen den Runden",
      airingAvail: "Meine Sauna kann", airNone: "nicht gelüftet werden", airDoor: "über die Tür gelüftet werden", airDraft: "ganz durchgelüftet werden",
      music: "Musik", closing: "Abschluss", build: "Aufguss erstellen", plan: "Dein Ablauf", total: "Gesamt",
      water: "Wasser", ice: "Eiskugel", perRound: "pro Runde", swap: "Tauschen", tapTech: "Tippe auf eine Technik, um sie in Bewegung zu sehen.",
      phIntro: "Begrüßung", phOpening: "Eröffnungsritual", phRound: "Runde", phAiring: "Lüften", phFinale: "Letzte Runde", phClose: "Abschluss",
      introTxt: "Begrüßung, Thema und Düfte. Regeln: Jeder darf jederzeit gehen; Neue sitzen unten. Nach Allergien fragen. Etwa 25 Sekunden einplanen.",
      pourTxt: { ice: "Eiskugel mit {scent} auf die Steine legen, dann {ml} ml reines Wasser drumherum gießen, langsam, Kelle für Kelle.",
                 water: "{ml} ml Wasser mit {scent} aufgießen, langsam, Kelle für Kelle. (Eiskugeln geben jeder Runde einen eigenen Duft.)",
                 iceonly: "Eiskugel mit {scent} auf die Steine legen und schmelzen lassen: sanfter, gleichmäßiger Dampf." },
      spreadTxt: "Den Dampf von der Decke nach unten verteilen.",
      musicTxt: ["♪ Musik: ruhig, langsam, offen (Einstimmung).", "♪ Musik: steigernd, mehr Rhythmus.", "♪ Musik: der Höhepunkt, kräftiger Beat; mit dem letzten Schlag enden lassen."],
      distTxt: "Die Hitze auf alle Bänke verteilen.",
      abShort: "Kurzes Abschlagen: ein Schlag für jeden Gast, damit jeder den Duft bekommt.",
      abFinal: "Das richtige Abschlagen: kräftig für jeden Gast oder jede Reihe, jetzt ist es am heißesten.",
      airTxt: { door: "Tür kurz öffnen und frische Luft hereinwedeln. Die Hitze sinkt etwas.", draft: "Ganz lüften: heiße Luft raus und wieder sanft beginnen." },
      closeTxt: { thanks: "Allen danken. Bitten, langsam aufzustehen und Stufe für Stufe herunterzukommen: Nach dem Höhepunkt ist der Blutdruck niedrig. Dann: frische Luft, kalt duschen, ruhen, trinken.",
                  applause: "Verbeugen, die Musik ausklingen lassen. Bitten, langsam aufzustehen. Dann die Tipps zum Abkühlen.", silence: "Ein Moment Stille, bevor die Tür aufgeht. Bitten, langsam aufzustehen. Dann die Tipps zum Abkühlen." },
      openTxt: { incense: "Räucherwerk anzünden und den Rauch vor dem ersten Aufguss aufsteigen lassen.", hydrolate: "Ein paar Sprühstöße Hydrolat zur Einstimmung.",
                 bowl: "Klangschale anschlagen und ausklingen lassen.", story: "Die Geschichte beginnt: Kostüm, erste Szene, erster Musikeinsatz." },
      warnOver: "Dieser Plan dauert {got} Minuten statt der eingestellten {want}: {rounds} Runden brauchen je mindestens etwa 1,2 Minuten. Weniger Runden wählen oder mehr Zeit geben.",
      warnFallback: "Für {phase} passt keine deiner angekreuzten Techniken zu deinen Grenzen, darum ist eine Einsteiger-Technik vorgeschlagen. Mehr Techniken ankreuzen oder Grenzen lockern.",
      warnTooLong: "Bei {temp} °C liegt die Richtwert-Obergrenze bei etwa {max} Minuten. Kürzer planen oder die Temperatur senken.",
      warnNoTech: "Du hast noch keine Techniken angekreuzt. Unter Techniken ankreuzen, was du kannst. Bis dahin wird das Einsteiger-Set verwendet.",
      warnWater: "Duft im Wasser ist weniger elegant: Das Öl schwimmt oben und jede Runde riecht gleich. Eiskugeln geben jeder Runde ihren eigenen Duft.",
      heat: "Hitze", show: "Show", air: "Luft", family: "Familie", related: "Verwandt mit", canDo: "Kann ich",
      toVerify: "Beschreibung noch prüfen", tempo: "Tempo", tempoHint: "1× ist das Tempo des Tutorial-Videos, bewusst langsam und sauber. Erfahrene gehen bis 1,5× (Rotationen bis 2×). Langsamer, und das Tuch fällt zusammen.",
      play: "Abspielen", pause: "Pause", all: "Alle", mine: "Meine", close: "Schließen",
      fam: { sail: "Segel · zwei Griffe", spin: "Drehung · ein Griff", flight: "Flug · Würfe" },
      install: "Aufs Handy holen", installTxt: "Android: Menü ⋮ → Zum Startbildschirm hinzufügen. iPhone: Teilen → Zum Home-Bildschirm. Funktioniert nach dem ersten Besuch offline.",
      aboutTitle: "Die Grammatik eines Aufgusses",
      about: [
        "Vorher: Kabine lüften, Eiskugeln vorbereiten (eine pro Runde, je ein paar Tropfen ätherisches Öl), reines Wasser im Kübel, Tuch, Musik.",
        "Begrüßung (max. 90 s): Thema, Düfte, Regeln, Allergien. Jeder darf jederzeit gehen.",
        "Eröffnungsritual (optional): Räucherwerk, Hydrolat, Klangschale oder die erste Szene einer Geschichte.",
        "2–4 Runden. Jede Runde: aufgießen → von der Decke verteilen (Helikopter) → verteilen → optional kurzes Abschlagen.",
        "Die Hitze steigt von Runde zu Runde. Komplizierte und Show-Techniken kommen früh, solange es noch nicht so heiß ist. Die letzte Runde ist klassisch und kräftig.",
        "Optional lüften zwischen den Runden, wenn die Sauna es erlaubt: Tür auf oder ganz durchlüften und neu beginnen.",
        "Letzte Runde: das richtige Abschlagen für jeden Gast.",
        "Abschluss: Dank, Tür auf, Tipps zum Abkühlen.",
        "Wasser: etwa 30 ml pro m³ Raum pro Aufguss (Richtwert), in späteren Runden mehr.",
        "Dauer: Richtwert 6–10 Minuten, höchstens 12, bei 90 °C und mehr; bei Meisterschaften 12–15 Minuten.",
      ],
      aboutNote: "Prototyp. Die wedelnde Figur ist eine Simulation, kein Video. Techniken mit „noch prüfen“ sind im Gebrauch, aber ihre Beschreibung ist noch nicht bestätigt.",
    },
  };

  // ---------- State ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("aufguss." + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("aufguss." + k, JSON.stringify(v)); } catch (e) {} },
  };
  const navLang = (navigator.language || "en").slice(0, 2);
  let lang = store.get("lang", navLang === "de" ? "de" : "en");
  const beginnerSet = TECHNIQUES.filter((t) => t.level === 1 && t.status === "described").map((t) => t.id);
  let mine = new Set(store.get("mine", []));
  let settings = Object.assign({
    minutes: 10, temp: 90, seats: 20, clearance: "normal", reach: "mid", extras: "none", level: 1, style: "classic", rounds: 0, theme: "",
    opening: "none", pour: "ice", scents: ["eucalyptus", "lemon", "mint", "pine"], airingAvail: "door", between: "none",
    music: false, closing: "thanks", roundTools: ["towel", "towel", "towel", "towel"],
  }, store.get("settings", {}));
  let plan = null;
  let libFilter = "all";
  const PR = window.AufgussProfile;
  let me = store.get("me", null);
  let phys = null; // physics view, mounted on first visit // { animal, level, heat, care, scent, answers }

  const t = (k) => T[lang][k];
  const nm = (o) => (o && (o[lang] || o.en)) || "";
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
  const mmss = (m) => { const s = Math.round(m * 60); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  // ---------- Composer: the grammar ----------
  function compose(S) {
    const style = STYLES.find((s) => s.id === S.style) || STYLES[0];
    const canDo = mine.size ? mine : new Set(beginnerSet);
    const maxLevel = Math.min(S.level, style.maxLevel);
    const rounds = S.rounds || (S.minutes >= 8 ? 3 : 2);
    const airing = S.airingAvail === "none" ? "none" : (S.between === "draft" && S.airingAvail !== "draft" ? "door" : S.between);
    const phases = [];
    const warnings = [];

    const intro = 25 / 60; // R3.4: 25-second welcome; remaining plan time belongs to the rounds.
    const opening = S.opening !== "none" ? (S.opening === "story" ? 1 : 0.5) : 0;
    const closing = 0.5;
    const airTime = airing === "none" ? 0 : airing === "draft" ? 1 : 0.5;
    const airAt = airing !== "none" && rounds >= 3 ? Math.ceil(rounds / 2) - 1 : -1; // airing after this round index (0-based)
    const finaleAb = 1.5;
    let roundTime = (S.minutes - intro - opening - closing - (airAt >= 0 ? airTime : 0) - finaleAb) / rounds;
    if (roundTime < 1.2) { roundTime = 1.2; }

    const cab = S.cabin && PL && PL.cabins().find((c) => c.id === S.cabin);
    if (cab) {
      let done = false;
      if (window.AufgussCabinBridge) try { const ctx = window.AufgussCabinBridge.context(cab.plan, RULES); S = Object.assign({}, S, { seats: ctx.stats.seats, clearance: ctx.clearance || S.clearance, reach: ctx.reach || S.reach, _vol: ctx.stats.volume }); done = true; } catch (e) { warnings.push(lang === "de" ? "Die gewählte Kabine hat einen Fehler im Grundriss; bitte unter Saunen prüfen." : "The chosen cabin's floor plan has an error; please check it under Saunas."); }
      if (!done) { const st = PL.stats(cab.plan); S = Object.assign({}, S, { seats: st.seats, clearance: st.clear < 0.2 ? "tight" : st.clear > 0.4 ? "roomy" : "normal", reach: st.reach < 2 ? "near" : st.reach > 4 ? "far" : "mid", _vol: st.volume }); }
    }
    const volume = S._vol ? Math.round(S._vol * 10) / 10 : RULES.volumeFromSeats(S.seats || 20);
    const totalWater = RULES.waterPerM3 * volume * (RULES.clearanceFactor[S.clearance] || 1);
    const reachF = RULES.reachFactor[S.reach] || 1;
    const weights = rounds === 2 ? [0.4, 0.6] : rounds === 3 ? [0.25, 0.35, 0.4] : [0.2, 0.25, 0.25, 0.3];

    const used = new Set(), fallbacks = new Set();
    const prof = me && PR ? PR.options(me) : null;
    const fit = (x) => (prof && prof.fam.includes(x.family) ? 1.5 : 0);
    const avoided = (x) => prof && prof.avoid.some((a) => (a === "wrist" ? ["over-under", "fingers", "reverse", "pre-wind"].includes(x.rule) : a === "shoulder" ? x.towels === 2 || /wrap/.test(x.formal || "") : false));
    const pick = (phase, opts) => {
      let c = TECHNIQUES.filter((x) => canDo.has(x.id) && x.phase.includes(phase) && x.level <= opts.maxLevel && x.show <= opts.maxShow && !opts.exclude?.includes(x.id) && !avoided(x));
      let fellBack = false;
      if (!c.length) { // fall back to the beginner set, but still honour level, show, exclusions and what the body should avoid
        fellBack = mine.size > 0;
        c = TECHNIQUES.filter((x) => beginnerSet.includes(x.id) && x.phase.includes(phase) && x.level <= opts.maxLevel && !opts.exclude?.includes(x.id) && !avoided(x));
        if (!c.length) c = TECHNIQUES.filter((x) => beginnerSet.includes(x.id) && x.phase.includes(phase) && !avoided(x));
        if (fellBack) fallbacks.add(phase);
      }
      c.sort((a, b) => opts.score(b) + fit(b) - opts.score(a) - fit(a));
      const fresh = c.find((x) => !used.has(x.id)) || c[0];
      if (fresh) used.add(fresh.id);
      return { chosen: fresh ? fresh.id : null, candidates: c.map((x) => x.id) };
    };

    let clock = 0, mlSoFar = 0;
    const push = (p) => { p.start = clock; clock += p.dur; phases.push(p); };
    push({ type: "intro", dur: intro, title: t("phIntro"), text: t("introTxt") + (S.theme ? " — " + S.theme : "") });
    if (opening) push({ type: "opening", dur: opening, title: t("phOpening"), text: T[lang].openTxt[S.opening] });

    // heat level per round: builds to the end; after a full draft it builds again
    for (let r = 0; r < rounds; r++) {
      const last = r === rounds - 1;
      const afterDraft = airing === "draft" && airAt >= 0 && r > airAt;
      const heatStage = afterDraft ? (r - airAt) / (rounds - airAt - 1 || 1) : r / (rounds - 1 || 1); // 0 … 1
      const scentId = S.scents[r % S.scents.length];
      const scent = nm(SCENTS.find((s) => s.id === scentId)) || "—";
      const ml = last ? Math.max(0, Math.round(totalWater / 10) * 10 - mlSoFar) : Math.round(totalWater * weights[r] / 10) * 10; mlSoFar += ml;
      const steps = [];
      const tool = ["towel", "fan", "both"].includes(S.roundTools?.[r]) ? S.roundTools[r] : "towel";
      steps.push({ kind: "pour", text: lang === "de" ? `Wasser · Eiskugel (${scent}) · zerschlagen · Wasser · Kelle ablegen. Modellgesamtmenge: ${ml} ml.` : `Water · scent ice (${scent}) · break ice · more water · stow ladle. Model total: ${ml} ml.`, ml });
      steps.push({ kind: "tech", label: t("spreadTxt"), ...pick("spread", { maxLevel, maxShow: 3, score: (x) => x.air * 2 + (x.id === "propeller" ? 3 : 0), exclude: [] }) });
      // complexity falls as heat rises; show techniques early
      const lvl = heatStage < 0.5 ? maxLevel : heatStage < 1 ? Math.min(maxLevel, 2) : 1;
      const showCap = heatStage < 0.5 ? style.show : Math.min(style.show, 2);
      const nTech = roundTime >= 2.5 ? 2 : 1;
      for (let i = 0; i < nTech; i++) {
        steps.push({ kind: "tech", label: t("distTxt"), ...pick(last ? "peak" : "distribute", {
          maxLevel: lvl, maxShow: last ? 1 : showCap,
          score: (x) => (last ? x.heat * 3 + x.air : (heatStage < 0.5 ? x.show * 2 + x.level : x.air * 2 + x.heat) + (x.status === "described" ? 1 : 0)) + (reachF > 1 ? x.air : 0),
        }) });
      }
      if (S.reach === "far" && r === 0) steps.push({ kind: "note", text: t("farTxt") });
      if (S.clearance === "tight" && r === 0) steps.push({ kind: "note", text: t("tightTxt") });
      if (last || heatStage >= 0.99) steps.push({ kind: "note", text: t("watchTop") });
      if (!last) steps.push({ kind: "abShort", text: t("abShort") });
      if (style.music) steps.push({ kind: "music", text: T[lang].musicTxt[heatStage < 0.34 ? 0 : heatStage < 0.99 ? 1 : 2] });
      const title = last ? t("phFinale") : t("phRound") + " " + (r + 1);
      push({ type: "round", dur: roundTime, title, steps, heat: heatStage, scentId, tool, roundIndex: r });
      const extra = S.extras && S.extras !== "none" ? t("extraTxt") + nm(EXTRAS.find((e) => e.id === S.extras)) : "";
      if (r === airAt) push({ type: "airing", dur: airTime, title: t("phAiring"), text: T[lang].airTxt[airing] + (extra ? " " + extra + "." : "") });
      else if (extra && airAt < 0 && r === rounds - 2) phases[phases.length - 1].steps.push({ kind: "note", text: extra + "." });
    }
    push({ type: "abFinal", dur: finaleAb, title: "Abschlagen", text: t("abFinal"),
      steps: [{ kind: "tech", label: "", ...pick("abschlag", { maxLevel, maxShow: 3, score: (x) => x.heat * 2 + (x.id === "delphin" ? 5 : 0) }) }] });
    push({ type: "closing", dur: closing, title: t("phClose"), text: T[lang].closeTxt[S.closing] });

    const max = RULES.maxMinutes(S.temp);
    if (clock > S.minutes + 0.05) warnings.push(fmt(t("warnOver"), { got: (Math.round(clock * 10) / 10).toLocaleString(lang), want: S.minutes, rounds }));
    if (Math.max(clock, S.minutes) > max) warnings.push(fmt(t("warnTooLong"), { temp: S.temp, max }));
    const phaseName = { spread: lang === "de" ? "das Verteilen" : "spreading", distribute: lang === "de" ? "das Wedeln" : "waving", peak: lang === "de" ? "den Höhepunkt" : "the peak", abschlag: lang === "de" ? "das Abschlagen" : "the finale" };
    fallbacks.forEach((ph) => warnings.push(fmt(t("warnFallback"), { phase: phaseName[ph] || ph })));
    if (!mine.size) warnings.push(t("warnNoTech"));

    return { phases, total: clock, rounds, totalWater, volume, warnings };
  }

  // ---------- Rendering ----------
  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-tab]").forEach((b) => { const l = b.querySelector(".lbl"); if (l) l.textContent = t("tab" + b.dataset.tab); else b.textContent = t("tab" + b.dataset.tab); });
    document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    applyTheme();
    renderMeTab(); renderDesign(); renderLibrary(); renderSaunas(); renderAbout();
    if (phys) { phys.stop(); mountPhysics(); if ($("#physics").hidden) phys.pause(); }
  }

  function applyTheme() {
    const th = store.get("theme", "auto"), r = document.documentElement;
    if (th === "auto") delete r.dataset.theme; else r.dataset.theme = th;
    document.querySelectorAll("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.themeSet === th));
  }
  const goTab = (view) => { const b = document.querySelector(`[data-tab][data-view="${view}"]`); if (b) { b.click(); window.scrollTo(0, 0); } };
  const ICON = (n) => `<i class="ico" style="-webkit-mask-image:url(assets/icons/${n}.svg);mask-image:url(assets/icons/${n}.svg)" aria-hidden="true"></i>`;

  function opt(list, val) { return list.map((o) => `<option value="${o.id}" ${o.id === val ? "selected" : ""}>${esc(nm(o))}</option>`).join(""); }

  let setupOpen = false;
  function renderDesign() {
    const S = settings;
    const scentSel = (i) => `<select data-scent="${i}" aria-label="${t("scents")} ${i + 1}">${SCENTS.map((s) => `<option value="${s.id}" ${S.scents[i] === s.id ? "selected" : ""}>${esc(nm(s))}</option>`).join("")}</select>`;
    const rounds = S.rounds || (S.minutes >= 8 ? 3 : 2);
    $("#design").innerHTML = `
      <h1 class="pagetitle">${lang === "de" ? "Aufguss gestalten" : "Compose your infusion"}</h1><p class="pagesub">${lang === "de" ? "Dein Entwurf" : "Your draft"}</p>
      <section id="planOut" aria-live="polite"></section>
      <details class="setup" id="setupBox" ${setupOpen ? "open" : ""}><summary>${ICON("settings")}<span>${lang === "de" ? "Einstellungen ändern" : "Change settings"}</span>${ICON("chevron-down")}</summary>
      <section class="card" aria-labelledby="setupH">
        <h2 id="setupH">${t("setup")}</h2>
        <label class="row"><span>${t("minutes")}</span><output>${S.minutes} ${t("min")}</output></label>
        <input type="range" min="6" max="15" step="1" value="${S.minutes}" data-k="minutes" aria-label="${t("minutes")}">
        <label class="row"><span>${t("temp")}</span><output>${S.temp} °C</output></label>
        <input type="range" min="70" max="105" step="5" value="${S.temp}" data-k="temp" aria-label="${t("temp")}">
        ${PL ? `<label class="row"><span>${lang === "de" ? "Sauna" : "Sauna"}</span><select data-cabin>
          <option value="">${lang === "de" ? "geschätzt aus der Gästezahl" : "estimate from the number of guests"}</option>
          ${PL.cabins().map((c) => `<option value="${c.id}" ${c.id === S.cabin ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>` : ""}
        ${S.cabin && PL && PL.cabins().find((c) => c.id === S.cabin) ? `<p class="hint">${cabinInfo(PL.cabins().find((c) => c.id === S.cabin)).line}</p>` : `
        <label class="row"><span>${t("seats")}</span><output>${S.seats} · ≈ ${RULES.volumeFromSeats(S.seats)} m³ (${t("estimate")})</output></label>
        <input type="range" min="2" max="80" step="1" value="${S.seats}" data-k="seats" aria-label="${t("seats")}">`}
        <div class="grid2">
          <label>${t("level")}<select data-k="level">${[1, 2, 3].map((l) => `<option value="${l}" ${S.level == l ? "selected" : ""}>${t("lv" + l)}</option>`).join("")}</select></label>
          <label>${t("style")}<select data-k="style">${opt(STYLES, S.style)}</select></label>
          <label>${t("rounds")}<select data-k="rounds">${[0, 2, 3, 4].map((n) => `<option value="${n}" ${S.rounds == n ? "selected" : ""}>${n || t("auto")}</option>`).join("")}</select></label>
          <label>${t("opening")}<select data-k="opening">${opt(OPTIONS.opening, S.opening)}</select></label>

          <label>${t("airingAvail")}<select data-k="airingAvail">
            <option value="none" ${S.airingAvail === "none" ? "selected" : ""}>${t("airNone")}</option>
            <option value="door" ${S.airingAvail === "door" ? "selected" : ""}>${t("airDoor")}</option>
            <option value="draft" ${S.airingAvail === "draft" ? "selected" : ""}>${t("airDraft")}</option></select></label>
          <label>${t("between")}<select data-k="between" ${S.airingAvail === "none" ? "disabled" : ""}>${opt(OPTIONS.between.filter((o) => S.airingAvail === "draft" || o.id !== "draft"), S.between)}</select></label>
          <label>${t("closing")}<select data-k="closing">${opt(OPTIONS.closing, S.closing)}</select></label>
          ${S.cabin ? "" : `<label>${t("clearance")}<select data-k="clearance">${["tight", "normal", "roomy"].map((c) => `<option value="${c}" ${S.clearance === c ? "selected" : ""}>${t("cl" + c[0].toUpperCase() + c.slice(1))}</option>`).join("")}</select></label>`}
          ${S.cabin ? "" : `<label>${t("reach")}<select data-k="reach">${["near", "mid", "far"].map((c) => `<option value="${c}" ${S.reach === c ? "selected" : ""}>${t("r" + c[0].toUpperCase() + c.slice(1))}</option>`).join("")}</select></label>`}
          <label>${t("extras")}<select data-k="extras">${opt(EXTRAS, S.extras)}</select></label>
        </div>
        <fieldset class="scents"><legend>${t("scents")}</legend>${Array.from({ length: rounds }, (_, i) => scentSel(i)).join("")}</fieldset>
        <label>${t("theme")}<input type="text" data-k="theme" value="${esc(S.theme)}" placeholder="${esc(t("themePh"))}"></label>
      </section></details>`;
    $("#setupBox").ontoggle = (e) => { setupOpen = e.target.open; };
    renderPlan();
  }

  // ---------- Tab "Start": hero, the four sauna masters, quick routes ----------
  let homeDemo = null; const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function renderMeTab() {
    const de = lang === "de", heli = byId.propeller, fig = humanFigure(figure);
    if (homeDemo) { homeDemo.destroy(); homeDemo = null; }
    const nCab = PL ? PL.cabins().length : 0, nAnim = TECHNIQUES.filter((x) => x.demo).length;
    $("#me").innerHTML = `
      <section class="hero">
        <img class="art" src="assets/img/home-hero.svg" alt="">
        <div class="copy"><h1>${de ? "Dein Aufguss." : "Your infusion."}</h1><p>${de ? "Runde für Runde." : "Round by round."}</p></div>
        <button class="cta" data-goto="design">${ICON("plan")}${de ? "Aufguss planen" : "Plan an infusion"}</button>
      </section>
      ${heli && heli.demo ? `<h2 class="sectionh">${de ? "Deine Saunameister" : "Your sauna masters"}<small>${de ? "Helikopter, von Michael gefilmt" : "Helicopter, filmed by Michael"}</small></h2>
      <div class="stage"><canvas id="homeCanvas" role="img" aria-label="${FIG[fig][lang]} · ${esc(nm(heli.name))}"></canvas>
        <span class="tag">${ICON("play")}${de ? "Animation" : "Animation"}</span>
        <a class="tag r" href="figur3d.html?fig=${fig}">${ICON("3d")}${de ? "Echtes 3D" : "Real 3D"}</a></div>
      <div class="seg2 seg4">${HUMAN_FIGS.map(f => `<button data-homefig="${f}" aria-pressed="${f === fig}">${FIG[f][lang]}</button>`).join("")}</div>` : ""}
      <h2 class="sectionh">${de ? "Direkt loslegen" : "Get going"}</h2>
      <button class="row-link" data-show="1"><span class="badge">${ICON("show-play")}</span><span><b>${de ? "Aufguss ansehen" : "Watch the infusion"}</b><span class="sub">${de ? "Dein aktueller Entwurf, vorgeführt" : "Your current plan, performed"}</span></span><span class="chev">${ICON("chevron-right")}</span></button>
      <button class="row-link" data-goto="library"><span class="badge ember">${ICON("technique")}</span><span><b>${de ? "Technik lernen" : "Learn a technique"}</b><span class="sub">${TECHNIQUES.length} ${de ? "Techniken" : "techniques"} · ${nAnim} ${de ? "animiert" : "animated"}</span></span><span class="chev">${ICON("chevron-right")}</span></button>
      <h2 class="sectionh">${de ? "Dein Studio" : "Your studio"}</h2>
      <div class="duo">
        <button class="row-link" data-goto="saunas"><span class="badge steam">${ICON("sauna")}</span><b>${de ? "Meine Saunen" : "My saunas"}</b><span class="sub">${nCab ? nCab + " " + (de ? (nCab === 1 ? "Kabine" : "Kabinen") : (nCab === 1 ? "cabin" : "cabins")) : (de ? "Kabine erfassen" : "Add a cabin")}</span></button>
        <button class="row-link" data-goto="physics"><span class="badge steam">${ICON("steam")}</span><b>${de ? "Physik" : "Physics"}</b><span class="sub">${de ? "Was in der Luft passiert" : "What the air does"}</span></button>
      </div>
      <section class="card" id="meCard" aria-live="polite" style="margin-top:var(--space-3)"></section>
      <a class="textlink" href="lab.html?t=propeller">${ICON("3d")}${de ? "3D-Wedel-Labor" : "3D towel lab"}<span class="chev">${ICON("chevron-right")}</span></a>`;
    document.querySelectorAll("[data-homefig]").forEach((b) => (b.onclick = () => { figure = b.dataset.homefig; store.set("figure", figure); try { localStorage.setItem("aufguss.labFigure", JSON.stringify(figure)); } catch (e) {} renderMeTab(); }));
    if (heli && heli.demo && window.TechniqueDemo) {
      const cs = getComputedStyle(document.documentElement);
      homeDemo = new window.TechniqueDemo($("#homeCanvas"), heli, { figure: fig, colors: {
        body: cs.getPropertyValue("--color-ink").trim() || "#232C26", towel: "#f6f1e8", edge: cs.getPropertyValue("--color-primary").trim() || "#29483D", line: cs.getPropertyValue("--color-line").trim() || "#D7CFC0" } });
      if (!reduceMotion && !$("#me").hidden) homeDemo.play();
    }
    renderMe();
  }

  // ---------- Tab "Saunas": the cabins on this phone ----------
  const PL = window.AufgussPlan;
  function cabinInfo(c) {
    const st = PL.stats(c.plan), f = (x, d = 1) => x.toFixed(d).replace(".", lang === "de" ? "," : ".");
    return { st, line: `${f(st.area)} m² · ${f(st.volume)} m³ · ${st.seats} ${lang === "de" ? "Plätze" : "seats"} · ${lang === "de" ? "Köpfe bis Decke" : "heads to ceiling"} ${Math.round(st.clear * 100)} cm` };
  }
  // Physik: the illustrated cross-section on top, the room experiment (ChatGPT round 2) below, mounted only when opened
  let phys2 = null; // retained for compatibility with the legacy tab lifecycle
  function mountPhysics() {
    phys = window.AufgussR3.mountPhysics($("#physics"), { lang, store: PL, cabinId: settings.cabin, byId });
  }
  let cabEditor = null, cabPreview = null;
  function closeCabEditor() { if (cabPreview) { cabPreview.stop(); cabPreview = null; } if (cabEditor) { cabEditor.stop(); cabEditor = null; } }
  function renderSaunas() {
    if (!PL) return;
    closeCabEditor();
    const L = PL.cabins(), use = settings.cabin, de = lang === "de";
    $("#saunas").innerHTML = `
      <h1 class="pagetitle">${de ? "Deine Saunen" : "Your saunas"}</h1>
      <p class="pagesub">${de ? "Erfasse jede Kabine, in der du Aufgüsse machst. Alles bleibt auf diesem Handy; Gestalten und Physik nutzen die gewählte Kabine." : "Capture every cabin where you do infusions. Everything stays on this phone; Compose and Physics use the chosen cabin."}</p>
      ${L.map((c) => { const i = cabinInfo(c), on = c.id === use; return `<section class="card cab" aria-current="${on}">
        <h2>${ICON("sauna")} ${esc(c.name)}${on ? ` <small class="flag">${ICON("check")}${de ? "im Aufguss" : "in your plan"}</small>` : ""}</h2><p class="hint">${i.line}</p>
        <div class="frow"><button data-editcab="${c.id}">${ICON("edit")}${de ? "Bearbeiten" : "Edit"}</button>
          ${on ? "" : `<button data-usecab="${c.id}">${ICON("check")}${de ? "Für meinen Aufguss" : "Use for my infusion"}</button>`}
          <a class="labbtn ghost" href="sauna.html?id=${c.id}">${ICON("3d")}${de ? "3D-Ansicht" : "3D view"}</a></div></section>`; }).join("")}
      <button class="row-link" data-newcab>${ICON("add")}<span><b>${de ? "Neue Sauna" : "New sauna"}</b><span class="sub">${de ? "Mit einer Vorlage starten: Finnisch, Event, Panorama" : "Start from a template: Finnish, event, panorama"}</span></span></button>
      <a class="row-link" href="/co-driver/sauna/${de ? "de/" : ""}" style="color:inherit;text-decoration:none">${ICON("heat")}<span><b>${de ? "Eine Sauna führen" : "Run a sauna"}</b><span class="sub">${de ? "Ein Spiel nebenan: Ofen, Frischluft und Wasser für acht Gäste. Ein kleines Programm lernt mit." : "A game next door: stove, fresh air and water for eight guests. A small program learns along."}</span></span></a>`;
  }
  function openCabEditor(id) {
    if (!window.AufgussCabinEditor) return;
    closeCabEditor();
    const de = lang === "de";
    $("#saunas").innerHTML = `<header class="ctxbar inpage"><button class="iconbtn" data-cabback aria-label="${de ? "Zurück" : "Back"}">${ICON("back")}</button><span class="ctx">${de ? "Sauna-Designer" : "Sauna designer"}</span></header><div id="r3CabView"></div><div id="cabHost"></div>`;
    cabPreview = window.AufgussR3.mountCabin($("#r3CabView"), { lang });
    cabEditor = window.AufgussCabinEditor.mount($("#cabHost"), { lang, store: PL, id, rules: RULES,
      onDraft: (p) => cabPreview?.setPlan(p),
      onSave: () => { if (phys) { phys.stop(); phys = null; } },
      onUse: (cid) => { if (phys) { phys.stop(); phys = null; } settings.cabin = cid; store.set("settings", settings); renderPlan(); } });
    window.scrollTo(0, 0);
  }


  // ---------- Profile: your sauna animal ----------
  const L2 = (pair) => (lang === "de" ? pair[1] : pair[0]);
  function portrait(animal, wave) {
    const E = window.PoseEngine; if (!E) return "";
    const pose = { view: "front", aN: wave ? [70, 110] : [-75, -95], aF: [-105, -85], lN: [-90, -90, 0], lF: [-90, -90, 180] };
    try { return `<svg viewBox="-10 -20 300 250" aria-hidden="true">${E.svgInner(pose, { style: "cat", animal })}</svg>`; } catch (e) { return ""; }
  }
  function renderMe() {
    const el = $("#meCard"); if (!el || !PR) return;
    if (!me) {
      el.innerHTML = `<div class="me">${portrait("fox", true)}<div><h2>${lang === "de" ? "Welches Sauna-Tier bist du?" : "Which sauna animal are you?"}</h2>
        <p>${lang === "de" ? "Sieben kurze Fragen zu Hitze, Kraft, Rhythmus und Düften. Daraus wird dein Level und ein Aufguss, der zu dir passt." : "Seven short questions about heat, power, rhythm and scents. They set your level and an infusion that suits you."}</p>
        <button class="primary" data-quiz>${lang === "de" ? "Finde es heraus (1 Minute)" : "Find out (1 minute)"}</button></div></div>`;
      return;
    }
    const a = PR.ANIMAL[me.animal], nat = PR.NATURE[a.nature], h = PR.HEATS[me.heat - 1], o = PR.options(me);
    el.innerHTML = `<div class="me">${portrait(me.animal, true)}<div>
      <p class="code">${esc(PR.code(me, lang))}</p>
      <p>${esc(lang === "de" ? nat.de : nat.en)} · ${esc(lang === "de" ? "Techniken bis" : "techniques up to")} ${t("lv" + o.level)} · ${esc(lang === "de" ? h.textDe : h.text)}</p></div></div>
      <details><summary>${lang === "de" ? "Mehr zu dir" : "More about you"}</summary>
        <p>${esc(lang === "de" ? nat.textDe : nat.text)}</p>
        <p>${esc(L2(PR.SCENT_TXT[me.scent || 0]))}</p>
        ${(me.care || []).map((c) => `<p class="warn">${esc(L2(PR.CARE_TXT[c]))}</p>`).join("")}
        <p class="hint">${lang === "de" ? "Merk dir deinen Code: Er ist dein Profil. Kein Konto, nichts verlässt dein Handy." : "Remember your code: it is your profile. No account, nothing leaves your phone."}</p>
        <p>${lang === "de" ? "Nach einem Aufguss:" : "After an infusion:"}</p>
        <div class="controls"><button data-fb="easy">${lang === "de" ? "Techniken zu leicht" : "Techniques too easy"}</button>
        <button data-fb="hard">${lang === "de" ? "zu schwer" : "too hard"}</button>
        <button data-fb="much">${lang === "de" ? "Zu heiß für mich" : "Too hot for me"}</button></div>
      </details>
      <div class="controls"><button data-quiz>${lang === "de" ? "Neu testen" : "Take the test again"}</button></div>`;
  }
  let quizAnswers = {};
  function openQuiz() {
    quizAnswers = Object.assign({}, me && me.answers);
    const dlg = $("#sheet");
    dlg.innerHTML = `<div class="sheet-in quiz"><header><h2>${lang === "de" ? "Dein Sauna-Tier" : "Your sauna animal"}</h2><button class="x" data-close aria-label="${t("close")}">✕</button></header>
      ${PR.QUESTIONS.map((q) => `<fieldset><legend>${esc(lang === "de" ? q.de : q.en)}</legend>
        ${q.opts.map((o, i) => q.multi
          ? `<label><input type="checkbox" name="q-${q.id}" value="${o[0]}" ${(quizAnswers[q.id] || []).includes(o[0]) ? "checked" : ""}> ${esc(lang === "de" ? o[2] : o[1])}</label>`
          : `<label><input type="radio" name="q-${q.id}" value="${i}" ${quizAnswers[q.id] === i ? "checked" : ""}> ${esc(L2(o))}</label>`).join("")}
      </fieldset>`).join("")}
      <p class="hint" id="quizHint"></p>
      <button class="primary" id="quizGo">${lang === "de" ? "Mein Tier zeigen" : "Show my animal"}</button></div>`;
    dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    $("#quizGo").onclick = () => {
      const a = {};
      for (const q of PR.QUESTIONS) {
        if (q.multi) a[q.id] = [...dlg.querySelectorAll(`input[name="q-${q.id}"]:checked`)].map((x) => x.value);
        else { const c = dlg.querySelector(`input[name="q-${q.id}"]:checked`); if (!c) { $("#quizHint").textContent = (lang === "de" ? "Noch offen: " : "Still open: ") + (lang === "de" ? q.de : q.en); dlg.querySelector(`input[name="q-${q.id}"]`).focus(); return; } a[q.id] = +c.value; }
      }
      showResult(a);
    };
  }
  function showResult(a, natIdx = 0) {
    const r = PR.assess(a), natId = r.natures[natIdx], nat = PR.NATURE[natId];
    let chosen = me && PR.ANIMAL[me.animal] && PR.ANIMAL[me.animal].nature === natId ? me.animal : nat.animals[0][0];
    const st = () => ({ animal: chosen, level: r.level, heat: r.heat, care: r.care, scent: r.scent, answers: a });
    const dlg = $("#sheet");
    const draw = () => {
      dlg.innerHTML = `<div class="sheet-in"><header><h2>${esc(PR.code(st(), lang))}</h2><button class="x" data-close aria-label="${t("close")}">✕</button></header>
        <p><b>${esc(lang === "de" ? nat.de : nat.en)}.</b> ${esc(lang === "de" ? nat.textDe : nat.text)}</p>
        <p>${lang === "de" ? "Wähle dein Tier:" : "Choose your animal:"}</p>
        <div class="pickanimal" role="group">${nat.animals.map(([id, en, de]) => `<button data-animal="${id}" aria-pressed="${id === chosen}">${portrait(id, id === chosen)}<span>${esc(lang === "de" ? de : en)}</span></button>`).join("")}</div>
        <p>${lang === "de" ? "Alter = dein Level" : "Age = your level"}: ${esc(lang === "de" ? PR.AGES[r.level - 1].de : PR.AGES[r.level - 1].en)} · ${lang === "de" ? "Hitze" : "Heat"}: ${esc(lang === "de" ? PR.HEATS[r.heat - 1].de : PR.HEATS[r.heat - 1].en)}</p>
        ${r.care.map((c) => `<p class="warn">${esc(L2(PR.CARE_TXT[c]))}</p>`).join("")}
        <div class="controls"><button class="primary" id="meSave">${lang === "de" ? "Das bin ich" : "That's me"}</button>
          <button id="meOther">${lang === "de" ? "Passt nicht – nächste Natur" : "Doesn't fit – next nature"}</button></div></div>`;
      dlg.querySelectorAll("[data-animal]").forEach((b) => (b.onclick = () => { chosen = b.dataset.animal; draw(); }));
      $("#meOther").onclick = () => showResult(a, (natIdx + 1) % r.natures.length);
      $("#meSave").onclick = () => { me = st(); store.set("me", me); applyProfile(); closeTech(); };
    };
    draw();
  }
  function applyProfile() {
    const o = PR.options(me);
    settings.level = o.level;
    settings.minutes = Math.min(o.minutes, RULES.maxMinutes(settings.temp));
    if (o.style) settings.style = o.style;
    store.set("settings", settings);
    if (PR.ANIMAL[me.animal]) { figure = me.animal; store.set("figure", figure); }
    if (!mine.size) { // a first guess at what you can do; untick what you can't
      TECHNIQUES.filter((x) => x.status === "described" && (x.level < o.level || (x.level === o.level && (o.fam.includes(x.family) || x.level === 1)))).forEach((x) => mine.add(x.id));
      store.set("mine", [...mine]);
    }
    render();
  }

  function renderPlan(existing) {
    plan = existing || compose(settings);
    const el = $("#planOut"), de = lang === "de", S = settings;
    const liters = (Math.round(plan.totalWater / 100) / 10).toLocaleString(lang);
    const styleName = nm(STYLES.find((o) => o.id === S.style)) || "";
    const chip = (step, pi, si) => {
      const x = byId[step.chosen]; if (!x) return "";
      return `<div class="tech">
        <button class="tchip" data-open="${x.id}">${ICON(x.family)}<span>${esc(nm(x.name))}</span>${x.demo ? "" : `<span class="verify" title="${de ? "noch ohne Animation" : "no animation yet"}">·</span>`}${x.status === "named" ? ' <span class="verify" aria-label="' + t("toVerify") + '">?</span>' : ""}</button>
        ${step.candidates.length > 1 ? `<button class="iconbtn swapb" data-swap="${pi}:${si}" aria-label="${t("swap")}: ${esc(nm(x.name))}">${ICON("swap")}</button>` : ""}
        ${step.label ? `<span class="lbl">${esc(step.label)}</span>` : ""}</div>`;
    };
    const icoFor = (p) => ({ intro: "info", opening: "scent", round: "round", airing: "airing", closing: "towel", abFinal: "flight" })[p.type] || "round";
    el.innerHTML = `
      <section class="summary">
        <div class="big"><span class="num">${Math.round(plan.total)} ${t("min")}</span><span class="temp">${ICON("heat")}${S.temp} °C</span></div>
        <p class="sub">${plan.rounds} ${de ? "Runden" : "rounds"} · ${t("water")} ≈ ${liters} l (${t("estimate")})</p>
        <div class="foot"><span>${esc(styleName)} · ${t("lv" + S.level)}</span><button data-editplan>${de ? "Ändern" : "Change"}${ICON("chevron-right")}</button></div>
      </section>
      ${plan.warnings.map((w) => `<p class="warn">${ICON("info")} ${esc(w)}</p>`).join("")}
      <h2 class="sectionh">${t("plan")}<small>${t("total")} ${mmss(plan.total)} · ${t("tapTech")}</small></h2>
      <ol class="timeline">${plan.phases.map((p, pi) => `
        <li class="ph ph-${p.type}" style="--heat:${p.heat ?? (p.type === "abFinal" ? 1 : 0)}">
          <div class="when">${mmss(p.start)}</div>
          <div class="body"><h3>${ICON(icoFor(p))}<span>${esc(p.title)}</span><small>${mmss(p.dur)}</small></h3>
            ${p.text ? `<p>${esc(p.text)}</p>` : ""}
            ${p.type === "round" ? `<label class="r32-tool">${de ? "Werkzeug" : "Tool"}<select data-roundtool="${p.roundIndex}" aria-label="${de ? "Werkzeug für Runde" : "Tool for round"} ${p.roundIndex+1}">${[["towel",de?"Handtuch":"Towel"],["fan",de?"Fächer":"Fan"],["both",de?"Handtuch + Fächer":"Towel + fan"]].map(([id,name])=>`<option value="${id}" ${p.tool===id?"selected":""}>${name}</option>`).join("")}</select></label>${p.tool!=="towel"?`<p class="hint">${de?"Fächer: Animation ohne berechnete Strömungsquelle.":"Fan: animation without a modeled airflow source."}</p>`:""}` : ""}
            ${(p.steps || []).map((s, si) => s.kind === "tech" ? (p.tool === "fan" ? "" : chip(s, pi, si)) : `<p class="k-${s.kind}">${esc(s.text)}</p>`).join("")}
          </div></li>`).join("")}
      </ol>
      <div class="watchbar"><button class="primary" data-show="1">${ICON("show-play")}${de ? "Aufguss ansehen" : "Watch the infusion"}<small>${de ? "In 3D: Aljona, Kē Lèdí, Henrik, Thiago, Zawadi oder Kojo" : "In 3D: Alyona, Kē Lèdí, Henrik, Thiago, Zawadi or Kojo"}</small></button></div>`;
  }

  // ---------- Tab "Techniques": search, families, compact rows ----------
  let libQ = "", libFam = store.get("libFam", "all"), libLevel = "all", libMine = false, libAnim = false;
  const fold = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
  const FAMS = ["sail", "spin", "flight"];
  const famName = (f) => (lang === "de" ? { sail: "Segel", spin: "Drehung", flight: "Flug" } : { sail: "Sail", spin: "Spin", flight: "Flight" })[f];
  function libMatches(x) {
    if (libLevel !== "all" && String(x.level) !== libLevel) return false;
    if (libMine && !mine.has(x.id)) return false;
    if (libAnim && !x.demo) return false;
    if (!libQ) return true;
    const hay = fold([x.code, x.name && x.name.en, x.name && x.name.de, ...(x.aka || []), ...(x.related || [])].join(" "));
    return fold(libQ).split(/\s+/).every((w) => hay.includes(w));
  }
  const bmIcon = (on) => ICON(on ? "favourite-checked" : "favourite");
  function libRow(x) {
    const de = lang === "de", on = mine.has(x.id);
    return `<li class="trow">
      <button class="topen" data-open="${x.id}">
        <span class="thumb${x.demo ? " anim" : ""}">${ICON(x.family)}</span>
        <span class="tt"><b>${esc(nm(x.name))}</b><span class="sub">${esc(x.code)} · ${t("lv" + x.level)}</span>
          ${x.demo ? `<span class="flag">${ICON("play")}Animation</span>` : x.status === "named" ? `<span class="flag warnf">${ICON("info")}${t("toVerify")}</span>` : ""}</span>
      </button>
      <label class="bm" title="${t("canDo")}"><input type="checkbox" data-mine="${x.id}" ${on ? "checked" : ""} aria-label="${t("canDo")}: ${esc(nm(x.name))}">${bmIcon(on)}</label>
    </li>`;
  }
  function renderLibList() {
    const el = $("#libList"); if (!el) return;
    const list = TECHNIQUES.filter(libMatches), de = lang === "de";
    const fams = libQ || libFam === "all" ? FAMS : [libFam];
    const html = fams.map((f) => { const L = list.filter((x) => x.family === f); return L.length ? `<h2 class="sectionh">${famName(f)}<small>${L.length} ${de ? "Techniken" : "techniques"}</small></h2><ul class="tlist">${L.map(libRow).join("")}</ul>` : ""; }).join("");
    el.innerHTML = html || `<p class="hint">${de ? "Nichts gefunden. Ein anderes Wort oder weniger Filter probieren." : "Nothing found. Try another word or fewer filters."}</p>`;
  }
  function refreshMine(id) {
    const on = mine.has(id);
    document.querySelectorAll(`label.bm input[data-mine="${id}"]`).forEach((i) => { i.checked = on; const ic = i.nextElementSibling; if (ic) ic.outerHTML = bmIcon(on); });
    const sb = $("#sheetMine"); if (sb) { sb.classList.toggle("on", on); const i = sb.querySelector("input"); if (i) i.checked = on; }
    const m = document.querySelector("[data-libmine]"); if (m) m.innerHTML = `${ICON("favourite-checked")}${t("canDo")} · ${mine.size}`;
    if (libMine) renderLibList();
  }
  function renderLibrary() {
    const de = lang === "de", nAnim = TECHNIQUES.filter((x) => x.demo).length;
    $("#library").innerHTML = `
      <h1 class="pagetitle">${t("tabTech")}</h1><p class="pagesub">${TECHNIQUES.length} ${de ? "Techniken" : "techniques"} · ${nAnim} ${de ? "animiert" : "animated"}</p>
      <label class="search">${ICON("search")}<input type="search" id="libQ" value="${esc(libQ)}" placeholder="${de ? "Technik oder Kürzel suchen" : "Search a technique or code"}" aria-label="${de ? "Suchen" : "Search"}"></label>
      <div class="frow">
        <button data-libmine aria-pressed="${libMine}">${ICON("favourite-checked")}${t("canDo")} · ${mine.size}</button>
        <button data-libanim aria-pressed="${libAnim}">${ICON("play")}${de ? "Animiert" : "Animated"}</button>
        <label class="lvl">${ICON("filter")}<select id="libLevel" aria-label="Level"><option value="all">${de ? "Alle Level" : "All levels"}</option>${[1, 2, 3].map((l) => `<option value="${l}" ${libLevel == l ? "selected" : ""}>${t("lv" + l)}</option>`).join("")}</select></label>
      </div>
      <h2 class="sectionh">${de ? "Bewegungsfamilien" : "Movement families"}</h2>
      <div class="fams">${[["all", "technique"], ...FAMS.map((f) => [f, f])].map(([f, ic]) => `<button data-fam="${f}" aria-pressed="${libFam === f}">${ICON(ic)}<b>${f === "all" ? (de ? "Alle" : "All") : famName(f)}</b><span class="n">${f === "all" ? TECHNIQUES.length : TECHNIQUES.filter((x) => x.family === f).length}</span></button>`).join("")}</div>
      <div id="libList"></div>
      <a class="textlink" href="lab.html">${ICON("3d")}${de ? "Wedel-Labor: Techniken in 3D ausprobieren" : "Towel lab: try techniques in 3D"}<span class="chev">${ICON("chevron-right")}</span></a>`;
    renderLibList();
    $("#libQ").oninput = (e) => { libQ = e.target.value; renderLibList(); };
    $("#libLevel").onchange = (e) => { libLevel = e.target.value; renderLibList(); };
  }

  function renderAbout() {
    $("#about").innerHTML = `<section class="card"><h2>${t("aboutTitle")}</h2><ol class="gram">${GRAMMAR.map((g) => `<li><b>${g.no}</b> ${esc(g[lang] || g.en)}</li>`).join("")}</ol>
      <p class="hint">${t("aboutNote")}</p></section>
      <section class="card"><h2>${t("install")}</h2><p>${t("installTxt")}</p></section>
      <p class="foot">MIT · ${lang === "de" ? "Kostenlos, ohne Konto, ohne Tracking." : "Free, no account, no tracking."}</p>`;
  }

  // ---------- Technique sheet with demo ----------
  let demo = null;
  const HUMAN_FIGS = ["alyona", "keledi", "henrik", "thiago"];
  const humanFigure = f => HUMAN_FIGS.includes(f) ? f : "alyona";
  let figure = store.get("figure", "alyona"); // humans first; mascots remain available in technique sheets
  const FIG = { bear: { en: "Bear", de: "Bär" }, cat: { en: "Cat", de: "Katze" }, panda: { en: "Panda", de: "Panda" }, fox: { en: "Fox", de: "Fuchs" },
    otter: { en: "Otter", de: "Otter" }, tiger: { en: "Tiger", de: "Tiger" }, koala: { en: "Koala", de: "Koala" }, stick: { en: "Stick figure", de: "Strichmännchen" }, alyona: { en: "Alyona", de: "Aljona" }, keledi: { en: "Kē Lèdí", de: "Kē Lèdí" }, henrik: { en: "Henrik", de: "Henrik" }, thiago: { en: "Thiago", de: "Thiago" } };
  function openTech(id) {
    const x0 = byId[id]; if (!x0) return;
    const ov = store.get("lab.override", {})[id], V = !ov && x0.demo && x0.demo.variants, vi = V ? Math.min(store.get("variant." + id, 0), V.length - 1) : 0;
    const x = ov ? Object.assign({}, x0, { demo: ov }) : V ? Object.assign({}, x0, { demo: V[vi].demo }) : x0; // variants: e.g. forehand / backhand of the same move
    const dlg = $("#sheet");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const de = lang === "de", dots = (n) => "●".repeat(n) + "○".repeat(3 - n);
    const figs = (PR ? PR.ANIMALS.map((a) => a.id) : ["bear", "cat", "panda", "fox", "otter", "tiger", "koala"]).filter((f) => f === "cat" || (window.PoseEngine && window.PoseEngine.KITS[f])).concat(["stick"]).filter((f) => !HUMAN_FIGS.includes(f)).reduce((l, f) => l.concat([f]), [...HUMAN_FIGS]);
    const figName = (f) => FIG[f] ? FIG[f][lang] : PR && PR.ANIMAL[f] ? PR.ANIMAL[f][lang] : f;
    dlg.innerHTML = `<div class="sheet-in tsheet">
      <header class="ctxbar"><button class="iconbtn" data-close aria-label="${t("close")}">${ICON("back")}</button><span class="ctx">${t("tabTech")}</span>
        <label class="bm big" title="${t("canDo")}"><input type="checkbox" data-mine="${x.id}" ${mine.has(x.id) ? "checked" : ""} aria-label="${t("canDo")}">${bmIcon(mine.has(x.id))}</label></header>
      <h1 class="pagetitle">${esc(nm(x.name))}</h1>
      <p class="pagesub">${t("lv" + x.level)} · ${famName(x.family)} · ${x.hands === 2 ? (de ? "2 Hände" : "2 hands") : (de ? "1 Hand" : "1 hand")}${x.towels === 2 ? (de ? " · 2 Tücher" : " · 2 towels") : ""}</p>
      ${x.demo ? `<div class="stage tstage"><canvas id="demoCanvas" role="img" aria-label="${esc(nm(x.name))}"></canvas>
        <span class="tag">${ICON("play")}Animation</span>
        ${id === "propeller" ? `<a class="tag r" href="figur3d.html?fig=${humanFigure(figure)}&v=${vi === 1 ? "back" : "fore"}">${ICON("3d")}${de ? "Echtes 3D" : "Real 3D"}</a>` : ""}</div>
      ${V ? `<div class="seg2">${V.map((v, i) => `<button data-var="${i}" aria-pressed="${i === vi}">${esc(nm(v.label))}</button>`).join("")}</div>` : ""}
      <div class="playrow"><button class="iconbtn primary" id="playBtn" aria-label="${t("pause")}">${ICON(reduce ? "play" : "pause")}</button>
        <label>${t("tempo")}<input id="tempo" type="range" min="0.5" max="${["spin", "flight"].includes(x.family) ? 2 : 1.5}" step="0.05" value="1"></label><output id="tempoO">1×</output></div>
      <label class="figpick">${de ? "Figur" : "Figure"}<select id="figSel">${figs.map((f) => `<option value="${f}" ${f === figure ? "selected" : ""}>${figName(f)}</option>`).join("")}</select></label>
      ${ov ? `<p><button class="chip" id="ovReset">${de ? "Deine Labor-Version · zurücksetzen" : "Your lab version · reset"}</button></p>` : ""}` :
      `<div class="stage tstage empty">${ICON(x.family)}<p>${de ? "Noch keine Animation. Die Videos der Lehrer unten zeigen die Bewegung." : "No animation yet. The teachers' videos below show the motion."}</p></div>`}
      ${x.status === "named" ? `<p class="warn">${t("toVerify")}</p>` : ""}
      ${nm(x.use) ? `<h2 class="sectionh">${de ? "Wofür?" : "What for?"}</h2><p>${esc(nm(x.use))}</p>` : ""}
      ${nm(x.desc) ? `<h2 class="sectionh">${de ? "So geht's" : "How it goes"}</h2><p>${esc(nm(x.desc))}</p>` : ""}
      ${x.demo ? `<p class="hint">${t("tempoHint")}</p>` : ""}
      <div class="ratings"><span>${t("air")} <b>${dots(x.air)}</b></span><span>${t("heat")} <b>${dots(x.heat)}</b></span><span>${t("show")} <b>${dots(x.show)}</b></span></div>
      ${x.from && byId[x.from.id] ? `<p class="meta">${de ? "Kommt von" : "Comes from"}: <button class="chip" data-open="${x.from.id}">${esc(nm(byId[x.from.id].name))}</button></p>` : ""}
      ${x.clip ? `<button class="clipbtn" id="clipBtn">${ICON("play")} ${de ? "Clip ansehen" : "Watch clip"} · ${esc(x.clip.credit || "YouTube")}</button><div class="cliphost" id="clipHost"></div>` : ""}
      ${x.videos && x.videos.length ? `<h2 class="sectionh">${de ? "Von den Lehrern" : "From the teachers"}</h2><ul class="vids">${x.videos.map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener">${ICON("play")}<span>${esc(v.title)}</span></a></li>`).join("")}</ul>` : ""}
      <details class="more"><summary>${de ? "Details: Kürzel, Notation, Verwandtes" : "Details: code, notation, related"}</summary>
        <p class="meta">${esc(x.code)} · ${t("fam")[x.family]}</p>
        ${x.formal ? `<p class="meta"><code>${esc(x.formal)}</code></p>` : ""}
        ${x.related && x.related.length ? `<p class="meta">${t("related")}: ${esc(x.related.join(", "))}</p>` : ""}
        ${x.aka && x.aka.length ? `<p class="meta">aka ${esc(x.aka.join(", "))}</p>` : ""}
      </details>
      ${x.demo ? `<a class="textlink" href="lab.html?t=${esc(id)}">${ICON("3d")}${de ? "Im Wedel-Labor ausprobieren" : "Try it in the towel lab"}<span class="chev">${ICON("chevron-right")}</span></a>` : ""}
      <label class="minebar${mine.has(x.id) ? " on" : ""}" id="sheetMine"><input type="checkbox" data-mine="${x.id}" ${mine.has(x.id) ? "checked" : ""}>${ICON("favourite-checked")}<span>${t("canDo")}</span></label>
    </div>`;
    dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    const cs = getComputedStyle(document.documentElement);
    if (x.demo) {
    demo = new window.TechniqueDemo($("#demoCanvas"), x, { figure, colors: {
      body: cs.getPropertyValue("--ink").trim() || "#3b2a20", towel: "#f6f1e8", edge: cs.getPropertyValue("--wood").trim() || "#b98a5c", line: cs.getPropertyValue("--line").trim() || "#d9c7b3" } });
    if (!reduce) demo.play();
    if (ov) $("#ovReset").onclick = () => { const all = store.get("lab.override", {}); delete all[id]; store.set("lab.override", all); closeTech(); openTech(id); };
    $("#playBtn").onclick = () => { if (demo.running) { demo.pause(); $("#playBtn").innerHTML = ICON("play"); } else { demo.play(); $("#playBtn").innerHTML = ICON("pause"); } };
    $("#tempo").oninput = (e) => { demo.setTempo(parseFloat(e.target.value)); $("#tempoO").textContent = (+e.target.value).toFixed(2).replace(/0$/, "") + "×"; };
    $("#figSel").onchange = (e) => { figure = e.target.value; store.set("figure", figure); if (HUMAN_FIGS.includes(figure)) store.set("labFigure", figure); closeTech(); openTech(id); };
    document.querySelectorAll("[data-var]").forEach((b) => (b.onclick = () => { store.set("variant." + id, +b.dataset.var); closeTech(); openTech(id); }));
    document.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => { figure = b.dataset.fig; store.set("figure", figure); if (HUMAN_FIGS.includes(figure)) store.set("labFigure", figure); closeTech(); openTech(id); }));
    }
    if (x.clip) $("#clipBtn").onclick = () => {
      if (clipLoop) { clipLoop.stop(); clipLoop = null; return; }
      window.AufgussClip.loop($("#clipHost"), x.clip).then((h) => (clipLoop = h)).catch(() => { $("#clipHost").textContent = lang === "de" ? "Offline: Clip nicht verfügbar." : "Offline: clip not available."; });
    };
  }
  let clipLoop = null, showPlayer = null;
  function closeTech() { const dlg = $("#sheet"); if (clipLoop) { clipLoop.stop(); clipLoop = null; } if (demo) { demo.destroy(); demo = null; } dlg.close ? dlg.close() : dlg.removeAttribute("open"); }

  // ---------- Events ----------
  document.addEventListener("input", (e) => {
    const k = e.target.dataset.k;
    if (k && e.target.type === "range") {
      settings[k] = parseFloat(e.target.value);
      e.target.previousElementSibling.querySelector("output").textContent = k === "seats" ? `${settings[k]} · ≈ ${RULES.volumeFromSeats(settings[k])} m³ (${t("estimate")})` : settings[k] + (k === "minutes" ? " " + t("min") : " °C");
      store.set("settings", settings); renderPlan();
    }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.closest(".r3-ui")) return;
    if (el.dataset.roundtool !== undefined) {
      const i=+el.dataset.roundtool;
      if(!Array.isArray(settings.roundTools)) settings.roundTools=[];
      settings.roundTools[i]=el.value; store.set("settings",settings);
      const ph=plan?.phases.find(p=>p.type==="round"&&p.roundIndex===i);
      if(ph){ph.tool=el.value;renderPlan(plan);}else renderPlan();
      const sel=document.querySelector('[data-roundtool="'+i+'"]');sel?.focus({preventScroll:true});
    } else if (el.dataset.k && el.type !== "range") {
      const k = el.dataset.k;
      settings[k] = ["level", "rounds"].includes(k) ? parseInt(el.value, 10) : el.value;
      if (settings.seats === undefined) settings.seats = 20;
      store.set("settings", settings);
      if (["rounds", "airingAvail", "style"].includes(k)) renderDesign(); else renderPlan();
    } else if (el.dataset.cabin !== undefined) {
      settings.cabin = el.value || null; store.set("settings", settings); renderDesign(); renderSaunas();
    } else if (el.dataset.scent !== undefined) {
      settings.scents[+el.dataset.scent] = el.value; store.set("settings", settings); renderPlan();
    } else if (el.dataset.mine) {
      el.checked ? mine.add(el.dataset.mine) : mine.delete(el.dataset.mine);
      store.set("mine", [...mine]); refreshMine(el.dataset.mine); renderPlan();
    }
  });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-about]");
    if (a) { e.preventDefault(); $("#settings").close(); document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", "false")); document.querySelectorAll("main > section.view").forEach((s_) => (s_.hidden = s_.id !== "about")); if (phys) phys.pause(); if (cabPreview) cabPreview.pause(); window.scrollTo(0, 0); return; }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.settings !== undefined) { $("#settings").showModal(); return; }
    if (b.dataset.closeset !== undefined) { $("#settings").close(); return; }
    if (b.dataset.themeSet) { store.set("theme", b.dataset.themeSet); applyTheme(); return; }
    if (b.dataset.goto) { goTab(b.dataset.goto); return; }
    if (b.dataset.editcab) { openCabEditor(b.dataset.editcab); return; }
    if (b.dataset.cabback !== undefined) { if (!cabEditor || cabEditor.canLeave()) { renderSaunas(); renderDesign(); renderMeTab(); } return; }
    if (b.dataset.editplan !== undefined) { const d = $("#setupBox"); if (d) { d.open = true; setupOpen = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
    if (b.dataset.tab) {
      document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b));
      document.querySelectorAll("main > section.view").forEach((s) => (s.hidden = s.id !== b.dataset.view));
      if (homeDemo) { if (b.dataset.view === "me" && !reduceMotion) homeDemo.play(); else homeDemo.pause(); }
      if (cabPreview) { if (b.dataset.view === "saunas") cabPreview.resume(); else cabPreview.pause(); }
      if (b.dataset.view === "physics") { if (!phys && window.AufgussR3) mountPhysics(); else if (phys) phys.resume(); }
      else { if (phys) phys.pause(); if (phys2) phys2.pause(); }
    } else if (b.dataset.lang) { lang = b.dataset.lang; store.set("lang", lang); render(); }
    else if (b.dataset.usecab) { if (phys) { phys.stop(); phys = null; } settings.cabin = b.dataset.usecab; store.set("settings", settings); renderSaunas(); renderDesign(); renderMeTab(); }
    else if (b.dataset.newcab !== undefined) { openCabEditor(null); }
    else if (b.dataset.about !== undefined) { document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", "false")); document.querySelectorAll("main > section.view").forEach((s_) => (s_.hidden = s_.id !== "about")); if (phys) phys.pause(); }
    else if (b.dataset.open) openTech(b.dataset.open);
    else if (b.dataset.show && window.AufgussR3) {
      const dlg = $("#showDlg");
      if (phys) phys.pause();
      dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
      showPlayer = window.AufgussR3.mountShow(dlg, plan, { byId, lang, figure: store.get("r3master", figure), store: PL, cabinId: settings.cabin, temperature: Number(settings.temp),
        onFigure: (f) => store.set("r3master", f),
        onClose: () => { showPlayer = null; dlg.close ? dlg.close() : dlg.removeAttribute("open"); } });
    }
    else if (b.dataset.quiz !== undefined) openQuiz();
    else if (b.dataset.fb) { me = PR.next(me, { tech: b.dataset.fb, heat: b.dataset.fb }); store.set("me", me); applyProfile(); }
    else if (b.dataset.close !== undefined) closeTech();
    else if (b.dataset.filter) { libFilter = b.dataset.filter; renderLibrary(); }
    else if (b.dataset.fam) { libFam = b.dataset.fam; store.set("libFam", libFam); document.querySelectorAll("[data-fam]").forEach((x) => x.setAttribute("aria-pressed", x === b)); renderLibList(); }
    else if (b.dataset.libmine !== undefined) { libMine = !libMine; b.setAttribute("aria-pressed", libMine); renderLibList(); }
    else if (b.dataset.libanim !== undefined) { libAnim = !libAnim; b.setAttribute("aria-pressed", libAnim); renderLibList(); }
    else if (b.dataset.swap) {
      const [pi, si] = b.dataset.swap.split(":").map(Number);
      const step = plan.phases[pi].steps[si];
      const i = step.candidates.indexOf(step.chosen);
      step.chosen = step.candidates[(i + 1) % step.candidates.length];
      // re-render this plan without recomposing
      renderPlan(plan);
    }
  });
  $("#sheet").addEventListener("close", () => { if (clipLoop) { clipLoop.stop(); clipLoop = null; } if (demo) { demo.destroy(); demo = null; } });
  $("#sheet").addEventListener("click", (e) => { if (e.target.id === "sheet") closeTech(); });

  $("#showDlg").addEventListener("close", () => { if (showPlayer) { showPlayer.stop(); showPlayer = null; } });
  render();
  if (me) { const d = document.querySelector('[data-tab="Design"]'); d && d.click(); }
  const fromHash = () => { const m = location.hash.match(/^#t-([\w-]+)$/); if (m && byId[m[1]]) openTech(m[1]); };
  fromHash(); window.addEventListener("hashchange", fromHash);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
