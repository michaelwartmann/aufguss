#!/usr/bin/env python3
"""Aufguss Studio pipeline: ChatGPT zip -> repo branch -> automated screen checks -> push.

  python3 tools/pipeline.py import <zip>      unpack, validate site/ (paths, size), copy into the repo
  python3 tools/pipeline.py check [label]     open every page/tab headless, fail on console errors or
                                              missing offline files, save phone screenshots
  python3 tools/pipeline.py bump              bump the offline cache version in sw.js

Typical round: import -> (Claude integrates) -> check -> bump -> commit -> push.
"""
import json, os, re, shutil, subprocess, sys, time, zipfile

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(os.path.dirname(REPO), "review", "check")
MAX_BYTES = 1_500_000
PROTECTED = {"techniques.js", "data.js", "sw.js", "LICENSE", "fig3d/motion.mjs"}  # only Claude edits these


def sh(*a, **k):
    return subprocess.run(a, check=True, text=True, capture_output=True, **k).stdout


def cmd_import(zpath):
    name = os.path.splitext(os.path.basename(zpath))[0]
    tmp = f"/tmp/pipe/{name}"
    shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    with zipfile.ZipFile(zpath) as z:
        for m in z.namelist():
            if m.startswith("/") or ".." in m.split("/"):
                sys.exit(f"refused: unsafe path in zip: {m}")
        z.extractall(tmp)
    roots = [d for d in os.listdir(tmp) if os.path.isdir(os.path.join(tmp, d))]
    base = tmp if "site" in os.listdir(tmp) else os.path.join(tmp, roots[0]) if len(roots) == 1 else tmp
    site = os.path.join(base, "site")
    if not os.path.isdir(site):
        print(f"no site/ folder; unpacked to {base} for reading only"); return
    files, total = [], 0
    for dp, _, fs in os.walk(site):
        for f in fs:
            p = os.path.join(dp, f); rel = os.path.relpath(p, site)
            if rel in PROTECTED: sys.exit(f"refused: {rel} is protected (Claude merges it by hand)")
            files.append(rel); total += os.path.getsize(p)
    if total > MAX_BYTES: print(f"WARNING: site/ is {total/1e6:.2f} MB (> {MAX_BYTES/1e6} MB budget)")
    for rel in files:
        dst = os.path.join(REPO, rel); os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(os.path.join(site, rel), dst)
    print(json.dumps({"unpacked": base, "copied": sorted(files), "bytes": total}, indent=1))


PAGES = [  # (label, url, action js or None)
    ("home", "index.html", None),
    ("techniques", "index.html", "document.querySelector(\"[data-view='library']\").click()"),
    ("physics", "index.html", "document.querySelector(\"[data-view='physics']\").click()"),
    ("saunas", "index.html", "document.querySelector(\"[data-view='saunas']\").click()"),
    ("design", "index.html", "document.querySelector(\"[data-view='design']\").click()"),
    ("sheet-helicopter", "index.html#t-propeller", None),
    ("sheet-pizza", "index.html#t-pizza", None),
    ("show", "index.html", "document.querySelector(\"[data-view='design']\").click(); setTimeout(()=>document.querySelector('[data-show]')&&document.querySelector('[data-show]').click(),300)"),
    ("lab", "lab.html", None),
    ("sauna", "sauna.html", None),
    ("review", "review.html", None),
    ("figur3d", "figur3d.html", None),
]


def cmd_check(label="check"):
    from playwright.sync_api import sync_playwright
    # every file the offline cache lists must exist
    sw = open(os.path.join(REPO, "sw.js")).read()
    listed = re.findall(r'"([^"]+)"', sw.split("const FILES")[1].split("];")[0])
    missing = [f for f in listed if f not in ("./",) and not os.path.exists(os.path.join(REPO, f))]
    stamp = time.strftime("%Y%m%d-%H%M") + "-" + label
    out = os.path.join(OUT, stamp); os.makedirs(out, exist_ok=True)
    srv = subprocess.Popen(["python3", "-m", "http.server", "8790", "-d", REPO], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1); problems = {}
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
            for lang in ("de", "en"):
                ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
                ctx.add_init_script(f"try{{localStorage.setItem('aufguss.lang', JSON.stringify('{lang}'))}}catch(e){{}}")
                for name, url, act in PAGES:
                    pg = ctx.new_page(); errs = []
                    pg.on("pageerror", lambda e, errs=errs: errs.append(str(e)))
                    pg.on("console", lambda m, errs=errs: errs.append(m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
                    pg.on("response", lambda r, errs=errs: errs.append(f"{r.status}: {r.url}") if r.status >= 400 and not r.url.endswith("favicon.ico") else None)
                    pg.on("requestfailed", lambda r, errs=errs: errs.append("failed: " + r.url))
                    pg.goto(f"http://localhost:8790/{url}"); time.sleep(2.5)
                    if act: pg.evaluate(act); time.sleep(2)
                    pg.screenshot(path=f"{out}/{lang}-{name}.png")
                    if errs: problems[f"{lang}/{name}"] = errs[:5]
                    pg.close()
                ctx.close()
            b.close()
    finally:
        srv.terminate()
    report = {"screens": out, "missing_offline_files": missing, "problems": problems}
    print(json.dumps(report, indent=1))
    if missing or problems: sys.exit(1)


def cmd_bump():
    p = os.path.join(REPO, "sw.js"); s = open(p).read()
    m = re.search(r'aufguss-v(\d+)', s); n = int(m.group(1)) + 1
    open(p, "w").write(s.replace(m.group(0), f"aufguss-v{n}", 1)); print(f"cache -> aufguss-v{n}")


if __name__ == "__main__":
    c = sys.argv[1] if len(sys.argv) > 1 else ""
    if c == "import": cmd_import(sys.argv[2])
    elif c == "check": cmd_check(*(sys.argv[2:3]))
    elif c == "bump": cmd_bump()
    else: print(__doc__)
