# Aufguss Studio – Handover

## Status 2 Jan 2027: finished, open for anyone
Michael closed the project on 2 Jan 2027: **the app stays as it is and he won't work on it any more.** Anyone who wants to pick it up is welcome to; this file and the docs beside it are the starting point.

- **Live:** https://向日葵.世界/aufguss/ = `main` (offline cache aufguss-v56 at closing). Last feature releases: R3.7 (round music from Michael's own songs, Strömung arrows, 8 guests) and R3.8 (atmosphere: wood grain, tiled floor, glowing stove, LED strips, ceiling lamp dims during rounds, steam column).
- **Checks:** `node tools/check-*.mjs` and `python3 tools/pipeline.py check <label>` all passed at closing.
- **Unmerged branches (ideas, not required):** `claude-labor` (2D "Aufguss-Labor": live cabin section with felt heat per guest and Bogdan Albu's sensor readings for comparison), `r3.7-flow`, `r3.7-guests`, `r3.6-integration`, `motion-map-v2`.
- **Open ideas if someone continues:** nicer guests in the camera's foreground; learning path (R3.8 plan in R37.md); 2D kits for Zawadi and Kojo; small ChatGPT follow-ups listed in REVIEW-R36.md. Ask Bogdan Albu before publishing anything built on his readings.
- The ground rules in section 1 (free, offline, credit creators, characters are Michael's) still hold.

---

## Earlier handover (18 Dec 2026)

Hand this file to a new Claude chat. It holds everything needed to continue without Michael re-explaining.

## 0. Why a new chat, and how to start it (important)
The old chat's link to Michael's computer broke when he reinstalled it. That link is what lets Claude pick up files ChatGPT delivers from **~/Downloads** itself. Without it, Michael has to drag every zip in by hand.

**Start the new chat in the Claude desktop app on Michael's (reinstalled) computer**, then:
1. In the + menu choose **"Add folder"** → add `~/Downloads`. (Optionally also the folder where the repo should live.)
2. Make sure **Claude in Chrome** is installed and signed in, in his own Chrome, with the same claude.ai account.
3. Attach the GitHub repo **michaelwartmann/aufguss** with **push** access (Claude: use add_repo with access "push", then clone).
4. First check: `get_device_info` must list Downloads; `tabs_context_mcp` must answer. If either fails, say so plainly; don't switch to the built-in browser.

## 1. The project
- **Aufguss Studio**: free, offline PWA for sauna masters (towel-waving / Aufguss). Design an infusion, then watch a sauna master perform it as an ~8-min rehearsal **in your own 3D sauna**.
- **Live:** https://向日葵.世界/aufguss/ (punycode https://xn--iqru82bwkw.xn--rhqv96g/aufguss/), GitHub Pages from `main`.
- **Repo:** github.com/michaelwartmann/aufguss. Work on branch `r3`, fast-forward into `main`, push as "Michael Wartmann". Michael is happy to put work-in-progress live ("it's a work in progress").
- **Ground rules:** free, no ads, no tracking, offline. Creators credited and linked; never copy a creator's performance. Motion data only from people who consent (Michael) or authored by us; YouTube is study only. Characters are Michael's (LICENSE: code MIT, characters/art all rights reserved). The app only lets you **rehearse** (public music in a real sauna needs the venue's licence, e.g. GEMA).

## 2. Working style with Michael
- He talks while he reviews; play back what he said, sorted, then act. Few questions; when offering "X or Y", assume both.
- Use **his own Chrome** (Claude in Chrome) for websites: ChatGPT, Suno, GitHub, Gemini. Never the built-in browser pane.
- Paid generations (ElevenLabs, Higgsfield): always state credits **and** real euro/cent cost.
- New people/character looks: show pictures first, he approves, only then 3D.
- Write to him in English, plain words, short.

## 3. Pipeline: ChatGPT ↔ repo
- **ChatGPT chat "Design zip":** https://chatgpt.com/c/6b237118-8844-83eb-8690-0bf8da104aaf – ChatGPT leads graphics/3D/big modules. Brief it with a zip (TASK.md + screenshots, ≤ 3.8 MB upload) or a text message; it replies with `Aufguss-R…zip` (README, design/, site/ at exact repo paths, check script). "Files first, then a short summary."
- Older chat "Saunaanimation planen": https://chatgpt.com/c/6b20d77e-4584-83e8-9375-5d4611d72c60 (women's 3D models, faces).
- If ChatGPT shows "Verbindung unterbrochen"/stalls: reload, nudge "Hey, what's happening? Files first."
- **Download:** in the chat click the zip → "Datei herunterladen"; it lands in ~/Downloads → stage it with `device_stage_files` → unzip in its own empty folder.
- **Integrate:** compare ChatGPT's files against the commit it was based on; use `git merge-file` (3-way) when it built on an older main – ChatGPT often drops Claude's later edits otherwise. Then:
  - `python3 tools/pipeline.py bump` (service-worker cache version; now `aufguss-v51`), add every new file to `FILES` in sw.js.
  - `python3 tools/pipeline.py check <label>` → headless Chrome, all pages DE/EN, must show `"problems": {}`. Also `node tools/check-r3.mjs`, `check-r32.mjs`, `check-r33.mjs`.
  - Look at it: Playwright scripts that record the show (example: start show, choose `@aufguss` cabin, rate 16× time-lapse or 1× video via `record_video_dir`, crop the stage, ffmpeg to mp4) and send Michael a short clip.
  - Commit, `git checkout main && git merge --ff-only r3 && git push`, back to `r3`.
- **Protected files** ChatGPT must not overwrite: techniques.js (generated – never hand-format), data.js, sw.js, LICENSE, fig3d/motion.mjs.

## 4. State of the app (live)
- **Tabs:** Start (live Helicopter, figure switch), Gestalten (plan composer), Bibliothek (techniques, sheets with variants Forehand/Backhand, "Echtes 3D"), Physik, Saunen. Design system "Glut & Dampf" (tokens.css, shell.css, r2.css, r3.css). DE/EN, light/dark.
- **3D room (R3):** room3d.mjs, room3d-ui.mjs, master3d.mjs, crowd3d.mjs, choreography.mjs, rehearsal-sim.mjs, room-worker.js, ritual.mjs, props3d.mjs, music-rehearsal.mjs (opt-in YouTube, nocookie). Used by Saunen, Physik (3D steam/heat) and "Aufguss ansehen" (show in your cabin).
- **Example sauna** `aufguss` preset (cabin.js): 6.5×6.5×3 m, 3 tiers on back wall, free-standing stove at (3.25, 2.4) – default for show and Physik. `clearance(p, xy, above)` is height-aware (Claude's change: a high Helicopter passes over lower-bench heads). Dev tool: `node tools/try-cabin.mjs <preset>`.
- **Procedure** (docs/aufguss-procedure.md, Michael's words): pour → wave from behind the stove (fairness) → optional show moment → walk the benches, hit each guest → 2–3 rounds. Pour ritual: water, scent-ice ball, **smash it**, ladle more water, ladle back, towel up and unfold, Helicopter spread, direct waves, towel away. Props bench with bucket, ladle, ice bowl, towel, fan.
- **Four masters** (fig3d/*.glb, same 20-joint rig; 2D kits in fig/<name>/):
  - Алёна (Aljona, "a-LYO-na") 1.76 m · 柯乐笛 (Kē Lèdí, "kuh luh-DEE") 1.68 m
  - Henrik Solberg, German-Norwegian, 1.95 m, power, 3–5 day beard, calm · Thiago Rocha, Brazil, capoeira, 1.84 m, quick, clean-shaven, laughs a lot
  - Heights applied in master3d.mjs and figur3d.js (`HEIGHT`, bind height 1.875 m). "Alle vier" lineup on figur3d.html.
- **Guests:** crowd with postures and heat reactions (hand roof, head down, towel shield, clapping). Still simple, doll-like – to improve.

## 5. Open – next steps (in order)
1. **Integrate Aufguss-R3-4.zip** (ready in "Design zip", 2.7 MB): Henrik's beard back, softer faces (~33k/30k tris), 25-s welcome with gesture + DE/EN subtitles, sound toggle (off by default) with 8 event hooks (pour, ice_smash, ladle, towel_unfold, wave_start, clap, round_end, finale → `assets/audio/<event>.mp3`) and music slots per phase. Merge carefully onto current main (see §3).
2. **Welcome lines:** draft in docs/welcome-lines.md – Michael corrects them.
3. **Music:** Suno (Michael has Premier, logged in in his Chrome). Claude made playlists in his Suno: **"Aufguss"** (Kazakh dombra, Kazakh anthem, Icelandic, Bulgarian lullaby, Swahili, Japanese, Benmingnian instrumental, Forget a Little Nordic), **"Favoriten (zum Hören)"** (43, one version each, for the car), **"Archiv (Tests & Doppelte)"** (145) – nothing deleted. Suno API works from the suno.com page via the `__session` cookie as Bearer token to studio-api.prod.suno.com (feed/v2, playlist/create/, playlist/update_clips/). Audio CDN is blocked from the shell and for page fetch (CORS): get MP3s via Suno's download → ~/Downloads.
   - Goal: music that **follows the infusion** – pour = refrain, spread = build-up, direct waves = verse at the technique's rhythm, finale; master's track vs. guest's track (guests feel it seconds later). Inspiration: Grieg "In the Hall of the Mountain King", Ravel "Boléro" (both public domain as compositions; recordings must be free too) – or our own Suno song (best).
4. **Voices** (docs/voices.md): Aljona = ElevenLabs voice `y5RzlVUoWWdmXCno0fvj` (Voice Design → **can sing** in Eleven Music v2.5 via the music node's `voice` port; test song exists, 30 s = 225 credits ≈ 4 ct). Kē Lèdí = library voice Shan Shan `ByhETIclHirOlWnWKhHc` (eleven_flash_v2_5) – **cannot sing** ("Only voices made with Voice Design can sing"); next: design a similar voice, or Suno song → Voice Changer. Henrik = Michael himself (Suno Voices). Thiago = to design. ElevenLabs account: Starter, ~22k of 40k credits left this month. Flow "Aufguss – Aljona singt (Test)".
5. **Sound effects:** ElevenLabs SFX (state cost) or Michael's own beatbox recordings.
6. **Heat/comfort curves per seat** (lower bench near/far, top bench, corner) over the infusion – theory in data.js G10/G12 (circulation load, head heat, skin peak). Validate with **Bogdan Albu's video with temperature/humidity readings** – Michael will send the link.
7. Later: physics illustration, "resume last plan" card, library evidence facets, Pizza filming checklist, real-user test with Alessandro (Fildorado).

## 6. Useful facts
- Workspace (cloud) is not Michael's computer; push works from the cloud clone once the repo is attached with push access.
- Shell network is allowlisted: curl to suno CDN etc. is refused – use Chrome or Michael's Downloads.
- Michael's ChatGPT is set to English UI now ("Ask ChatGPT", "Download file").
