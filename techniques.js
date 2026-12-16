// Aufguss Studio – technique database, version 2 (13 Dec 2026). Built from the motion map: docs/ontology.md, docs/motion-map.json.
// family: sail (two holds) | spin (one hold) | flight (no hold) ; level: 1 beginner, 2 intermediate, 3 advanced
// status: "described" = placed from a source that was read; "named" = placed by name only, or no source yet (see "source").
// formal: kit · hold  path plane  rule (legend in docs/ontology.md) ; from: the move it derives from and by which change.
// videos: the teachers' own videos. They are the credit for each move. demo/clip exist only where the app had them.
window.AUFGUSS_TECHNIQUES = [
 {
  "no": 1,
  "id": "shovel",
  "code": "S1",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 3,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Parachute",
   "de": "Fallschirm"
  },
  "aka": [
   "Parachute (Bogdan, Loylymasters, PortaSauna)",
   "パラシュート (Japan)",
   "Paracadute (Aufguss.it)",
   "Parachute / Shovel (app)",
   "Fallschirm / Schaufel (app (DE))"
  ],
  "desc": {
   "en": "Collect the hot air under the ceiling and bring it down to the guests. Arms straight, the towel opens with a pop, passes behind the back without touching. The Japanese interview teaches it as a pitching motion with a pendulum swing.",
   "de": "Die heiße Luft unter der Decke sammeln und zu den Gästen bringen. Arme gestreckt, das Tuch öffnet sich mit einem „Plopp“ und geht hinter dem Rücken vorbei, ohne ihn zu berühren. Wie ein Wurf im Baseball: Schritt, Gewicht verlagern, drehen."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [
   "Volleyball overhead pass",
   "Rowing stroke"
  ],
  "formal": "O·CC ⌒S mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=ZY2BvJcWN0U",
    "title": "Bogdan Albu, lesson 2"
   },
   {
    "url": "https://www.youtube.com/watch?v=122-RbP8ThI",
    "title": "Aufguss vs Neppa: grips and parachute (JP)"
   },
   {
    "url": "https://www.youtube.com/watch?v=uqz_wpzrpvA",
    "title": "Aufguss.it – Bovenklap (via Dutch sauna master association)"
   },
   {
    "url": "https://www.youtube.com/watch?v=YJMdM9D-fZ8",
    "title": "Loylymasters: Parachute"
   },
   {
    "url": "https://www.youtube.com/watch?v=OmhDskeVANg",
    "title": "PortaSauna: What is Aufguss?"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.8,
   "cloth": [
    0.85,
    0.6
   ],
   "source": "Aufguss.it 4 Parachute, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.3,
      2,
      0.05
     ],
     [
      -0.3,
      2,
      0.05
     ]
    ],
    [
     0.22,
     [
      0.28,
      1.5,
      0.5
     ],
     [
      -0.28,
      1.5,
      0.5
     ]
    ],
    [
     0.4,
     [
      0.22,
      0.92,
      0.42
     ],
     [
      -0.22,
      0.92,
      0.42
     ]
    ],
    [
     0.6,
     [
      0.45,
      1.1,
      0.2
     ],
     [
      0,
      1.05,
      0.25
     ]
    ],
    [
     0.8,
     [
      0.4,
      1.72,
      0
     ],
     [
      -0.05,
      1.78,
      0.05
     ]
    ]
   ]
  },
  "clip": {
   "id": "uqz_wpzrpvA",
   "start": 37.8,
   "end": 40.9,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 2,
  "id": "side-open",
  "code": "S2",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Side open and collect",
   "de": "Seitlich öffnen und sammeln"
  },
  "aka": [
   "Lesson 3 and 4 (no name) (Bogdan)",
   "Wave ? (Loylymasters, by name only)"
  ],
  "desc": {
   "en": "From a collected towel at the side, open, pass behind the back, open on the other side. Two pops. Single or double.",
   "de": "Aus dem gesammelten Tuch an der Seite öffnen, hinter dem Rücken vorbei, auf der anderen Seite öffnen. Zwei „Plopps“. Einfach oder doppelt."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ⌒D mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=6Nb6QPIW5V4",
    "title": "Bogdan Albu, lesson 3"
   },
   {
    "url": "https://www.youtube.com/watch?v=nndLmsA3hSQ",
    "title": "Bogdan Albu, lesson 4"
   }
  ]
 },
 {
  "no": 3,
  "id": "half-stroke",
  "code": "S3",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Fast half-stroke",
   "de": "Schneller halber Schlag"
  },
  "aka": [
   "Lesson 5 (no name) (Bogdan)",
   "Shortened Parachute ? (Loylymasters, by name only)",
   "Beats ? (Loylymasters, by name only)"
  ],
  "desc": {
   "en": "The stroke stops at mid height and opens there. Faster air, fits the beats of the music.",
   "de": "Der Schlag stoppt auf halber Höhe und öffnet sich dort. Schnellere Luft, passt auf die Beats der Musik."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ⌒S mirror, stop",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=xCWftOGsx88",
    "title": "Bogdan Albu, lesson 5"
   }
  ]
 },
 {
  "no": 4,
  "id": "delphin",
  "code": "S4",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Dolphin",
   "de": "Delphin"
  },
  "aka": [
   "Delphin (Visar B)",
   "Dolphin (app)"
  ],
  "desc": {
   "en": "Continuous loop: up over the head, forward and down with a snap toward the guests, scoop back up. A heat strike, effectiveness 4 of 5.",
   "de": "Durchgehende Schleife: über den Kopf, nach vorn unten mit einem Schnapp zu den Gästen, wieder hochschaufeln. Ein Abschlag, Wirkung 4 von 5."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ○S mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "LOOP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=6SD0Dz3Vm2c",
    "title": "Visar B, Classic 4: Delphin"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.8,
   "cloth": [
    0.85,
    0.6
   ],
   "keys": [
    [
     0,
     [
      0.3,
      1.95,
      0.3
     ],
     [
      -0.3,
      1.95,
      0.3
     ]
    ],
    [
     0.0833,
     [
      0.3,
      1.89,
      0.46
     ],
     [
      -0.3,
      1.89,
      0.46
     ]
    ],
    [
     0.1667,
     [
      0.3,
      1.725,
      0.577
     ],
     [
      -0.3,
      1.725,
      0.577
     ]
    ],
    [
     0.25,
     [
      0.3,
      1.5,
      0.62
     ],
     [
      -0.3,
      1.5,
      0.62
     ]
    ],
    [
     0.3333,
     [
      0.3,
      1.275,
      0.577
     ],
     [
      -0.3,
      1.275,
      0.577
     ]
    ],
    [
     0.4167,
     [
      0.3,
      1.11,
      0.46
     ],
     [
      -0.3,
      1.11,
      0.46
     ]
    ],
    [
     0.5,
     [
      0.3,
      1.05,
      0.3
     ],
     [
      -0.3,
      1.05,
      0.3
     ]
    ],
    [
     0.5833,
     [
      0.3,
      1.11,
      0.14
     ],
     [
      -0.3,
      1.11,
      0.14
     ]
    ],
    [
     0.6667,
     [
      0.3,
      1.275,
      0.023
     ],
     [
      -0.3,
      1.275,
      0.023
     ]
    ],
    [
     0.75,
     [
      0.3,
      1.5,
      -0.02
     ],
     [
      -0.3,
      1.5,
      -0.02
     ]
    ],
    [
     0.8333,
     [
      0.3,
      1.725,
      0.023
     ],
     [
      -0.3,
      1.725,
      0.023
     ]
    ],
    [
     0.9167,
     [
      0.3,
      1.89,
      0.14
     ],
     [
      -0.3,
      1.89,
      0.14
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 5,
  "id": "bagger",
  "code": "S5",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Excavator",
   "de": "Bagger"
  },
  "aka": [
   "Bagger (Visar B)",
   "Shovel, Pala ? (Aufguss.it)"
  ],
  "desc": {
   "en": "The dolphin loop with a smaller, folded towel in front of face and chest.",
   "de": "Die Delphin-Schleife mit kleinerem, gefaltetem Tuch vor Gesicht und Brust."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "H·CC ○S mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "delphin",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=hMbukTAlwkI",
    "title": "Visar B, Event 7: Bagger (excavator)"
   }
  ]
 },
 {
  "no": 6,
  "id": "holzfaeller",
  "code": "S6",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Lumberjack",
   "de": "Holzfäller"
  },
  "aka": [
   "Lumberjack (app, Aufguss.it)",
   "Holzfäller (app (DE))"
  ],
  "desc": {
   "en": "Swing back over the head and chop. AUFGUSS Now 17 names the fist grip as right for these strong winds.",
   "de": "Über den Kopf zurückschwingen und hacken. Für solche kräftigen Winde passt der Faustgriff."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [
   "Wood chopping"
  ],
  "formal": "O·CC ⌒S mirror, stop",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=f7coDy7PCqQ",
    "title": "AUFGUSS Now #17"
   },
   {
    "url": "https://www.youtube.com/watch?v=6dSv-wg8PXs",
    "title": "Aufguss.it 22 – Lumberjack"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.5,
   "source": "Aufguss.it 22 Lumberjack, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.25,
      1,
      0.35
     ],
     [
      -0.25,
      1,
      0.35
     ]
    ],
    [
     0.18,
     [
      0.25,
      1.5,
      0.3
     ],
     [
      -0.25,
      1.5,
      0.3
     ]
    ],
    [
     0.32,
     [
      0.22,
      1.98,
      0.02
     ],
     [
      -0.22,
      1.98,
      0.02
     ]
    ],
    [
     0.46,
     [
      0.2,
      1.72,
      -0.2
     ],
     [
      -0.2,
      1.72,
      -0.2
     ]
    ],
    [
     0.56,
     [
      0.22,
      1.98,
      0.02
     ],
     [
      -0.22,
      1.98,
      0.02
     ]
    ],
    [
     0.72,
     [
      0.25,
      1.4,
      0.55
     ],
     [
      -0.25,
      1.4,
      0.55
     ]
    ],
    [
     0.84,
     [
      0.25,
      1.02,
      0.45
     ],
     [
      -0.25,
      1.02,
      0.45
     ]
    ]
   ]
  },
  "clip": {
   "id": "6dSv-wg8PXs",
   "start": 38.4,
   "end": 40.8,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 7,
  "id": "neppa",
  "code": "S7",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Neppa strike",
   "de": "Neppa-Schlag"
  },
  "aka": [
   "熱波 (Neppa) (Japan)"
  ],
  "desc": {
   "en": "The Japanese heat-wave stroke. Hooked grip with ring and little finger. A loop forms behind the back; flick it flat; lower the hands at the speed the towel falls.",
   "de": "Der japanische Hitzewellen-Schlag. Hakengriff mit Ring- und kleinem Finger. Hinter dem Rücken bildet sich eine Schlaufe; flach ausschnippen; die Hände so schnell senken, wie das Tuch fällt."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC !S mirror, fist grip",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "holzfaeller",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=122-RbP8ThI",
    "title": "Aufguss vs Neppa: grips and parachute (JP)"
   }
  ]
 },
 {
  "no": 8,
  "id": "comb",
  "code": "S8",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 1,
  "show": 1,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Comb",
   "de": "Kamm"
  },
  "aka": [
   "Comb (app, Aufguss.it, Loylymasters)",
   "Kamm (app (DE))"
  ],
  "desc": {
   "en": "Gather at the chest, snap the hands apart so the sheet bursts open.",
   "de": "Vor der Brust sammeln, dann die Hände auseinanderschnappen, sodass das Tuch aufplatzt."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [
   "Reverse parachute"
  ],
  "formal": "O·CC hands apart",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=pzGbE27Oh9s",
    "title": "Aufguss.it 3 – Comb"
   },
   {
    "url": "https://www.youtube.com/watch?v=Nc-3e1x6XdE",
    "title": "Loylymasters: Comb"
   }
  ],
  "demo": {
   "kind": "comb",
   "speed": 0.9
  },
  "clip": {
   "id": "pzGbE27Oh9s",
   "start": 30.8,
   "end": 32.8,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 9,
  "id": "unfolding",
  "code": "S9",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 1,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Unfolding",
   "de": "Entfaltung"
  },
  "aka": [
   "Unfolding (app)",
   "Entfaltung (app (DE))"
  ],
  "desc": {
   "en": "The spread towel goes round in front instead of reversing.",
   "de": "Das gespannte Tuch läuft vorn im Kreis, statt umzukehren."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [
   "Chinese water sleeves",
   "Ribbon snakes"
  ],
  "formal": "O·CC ○F mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "LOOP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=r2BRLXQRSu4",
    "title": "Aufguss.it 7 – Unfolding"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.75,
   "source": "Aufguss.it 7 Unfolding, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.05,
      1.1,
      0.4
     ],
     [
      -0.45,
      1.08,
      0.35
     ]
    ],
    [
     0.14,
     [
      0.2,
      1.55,
      0.32
     ],
     [
      -0.25,
      1.65,
      0.25
     ]
    ],
    [
     0.3,
     [
      0.27,
      2,
      -0.05
     ],
     [
      -0.22,
      2,
      -0.08
     ]
    ],
    [
     0.48,
     [
      0.22,
      1.95,
      0.1
     ],
     [
      -0.25,
      1.9,
      0.08
     ]
    ],
    [
     0.66,
     [
      0,
      1.6,
      0.3
     ],
     [
      -0.45,
      1.35,
      0.25
     ]
    ],
    [
     0.84,
     [
      -0.02,
      1.2,
      0.4
     ],
     [
      -0.5,
      1.1,
      0.32
     ]
    ]
   ],
   "cloth": [
    0.95,
    0.75
   ]
  },
  "clip": {
   "id": "r2BRLXQRSu4",
   "start": 44,
   "end": 46.6,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 10,
  "id": "fallschirm-vb",
  "code": "S10",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Canopy circle",
   "de": "Baldachin-Kreis"
  },
  "aka": [
   "Fallschirm (Visar B)"
  ],
  "desc": {
   "en": "Both arms up, the open towel circles above and behind the head like a canopy. Not the same as other schools' Parachute.",
   "de": "Beide Arme oben, das offene Tuch kreist über und hinter dem Kopf wie ein Baldachin. Bei Visar B heißt das Fallschirm; andere Schulen meinen damit etwas anderes."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ○H mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "unfolding",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=X_S23Le76TA",
    "title": "Visar B, Event 18: Fallschirm (parachute)"
   }
  ]
 },
 {
  "no": 11,
  "id": "riesenrad",
  "code": "S11",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Ferris wheel",
   "de": "Riesenrad"
  },
  "aka": [
   "Riesenrad (Visar B)"
  ],
  "desc": {
   "en": "A diagonally folded towel held at both ends turns over in an upright plane above the head.",
   "de": "Ein diagonal gefaltetes Tuch, an beiden Enden gehalten, dreht sich aufrecht über dem Kopf."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "D·CC ○ upright, overhead, mirror",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "fallschirm-vb",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=j2nqsGsHd-g",
    "title": "Visar B, Event 20: Riesenrad (Ferris wheel)"
   }
  ]
 },
 {
  "no": 12,
  "id": "open-close-big",
  "code": "S12",
  "level": 3,
  "family": "sail",
  "tool": "big towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Open and close (big towel)",
   "de": "Öffnen & Schließen (großes Tuch)"
  },
  "aka": [
   "Open & close (app)",
   "Öffnen & Schließen (app (DE))"
  ],
  "desc": {
   "en": "Big towel, both hands on one edge, beside the body. Open it up into a full vertical sheet, flip it flat like a tabletop, sweep it low and gather it again, then repeat. The big surface pushes a lot of air sideways along the benches.",
   "de": "Großes Tuch, beide Hände an einer Kante, neben dem Körper. Zu einer vollen senkrechten Fläche öffnen, flach wie eine Tischplatte kippen, tief durchziehen und wieder sammeln, dann wiederholen. Die große Fläche schiebt viel Luft seitlich an den Bänken entlang."
  },
  "use": {
   "en": "Moves a lot of air with elegance.",
   "de": "Bewegt viel Luft mit Eleganz."
  },
  "related": [],
  "formal": "O·CC ○ beside, big",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "unfolding",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=rDgSMBsU1sg",
    "title": "Aufguss.it 51 – Open & Close big towel"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.8,
   "cloth": [
    0.72,
    1
   ],
   "source": "Aufguss.it 51 Open&Close big towel, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.05,
      1.25,
      0.25
     ],
     [
      -0.5,
      1.2,
      0.25
     ]
    ],
    [
     0.2,
     [
      0.1,
      1.85,
      0.15
     ],
     [
      -0.58,
      1.75,
      0.1
     ]
    ],
    [
     0.38,
     [
      0.12,
      1.7,
      0.6
     ],
     [
      -0.55,
      1.6,
      0.55
     ]
    ],
    [
     0.6,
     [
      0.05,
      1.15,
      0.5
     ],
     [
      -0.58,
      1.1,
      0.4
     ]
    ],
    [
     0.82,
     [
      0,
      1.2,
      0.3
     ],
     [
      -0.48,
      1.15,
      0.28
     ]
    ]
   ]
  },
  "clip": {
   "id": "rDgSMBsU1sg",
   "start": 44.8,
   "end": 46.8,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 13,
  "id": "flag",
  "code": "S13",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Flag",
   "de": "Fahne"
  },
  "aka": [
   "Flag (Bogdan, Aufguss.it, Loylymasters)",
   "フラッグ (Japan)",
   "Fahne (DE)",
   "Bandiera (IT)",
   "Side flag (app)"
  ],
  "desc": {
   "en": "One hand high, one low, the towel upright like a flag. Japan: a parachute done at the side; the upper hand leading gives a soft wind. One of the three basics there, with Parachute and Angel.",
   "de": "Eine Hand oben, eine unten, das Tuch steht wie eine Fahne. In Japan: ein Fallschirm an der Seite; führt die obere Hand, wird der Wind weich. Dort eine der drei Grundtechniken."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [
   "Color guard flag",
   "Sbandieratori",
   "Fan dance"
  ],
  "formal": "O·CC ⌒ side, alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=7sdVOeogack",
    "title": "Kechichi: Flag in 5 minutes"
   },
   {
    "url": "https://www.youtube.com/watch?v=8v8GQ9QxDtM",
    "title": "Aufguss.it 2 – Flag (Zijslag)"
   }
  ],
  "demo": {
   "kind": "sweep",
   "speed": 0.9
  },
  "clip": {
   "id": "8v8GQ9QxDtM",
   "start": 48,
   "end": 54,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 14,
  "id": "sail",
  "code": "S14",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 1,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Sail",
   "de": "Segel"
  },
  "aka": [
   "Sail (app)",
   "Segel (app (DE))"
  ],
  "desc": {
   "en": "No source uses this name. Probably a slow flag.",
   "de": "Diesen Namen nutzt keine Quelle. Vermutlich eine langsame Fahne."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [
   "Sailing",
   "Tai chi cloud hands"
  ],
  "formal": "O·CC ⌒H alternate, slow",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "none",
  "from": {
   "id": "flag",
   "op": "SCALE"
  },
  "videos": []
 },
 {
  "no": 15,
  "id": "slap",
  "code": "S15",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 3,
  "show": 2,
  "phase": [
   "abschlag",
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Slap",
   "de": "Slap"
  },
  "aka": [
   "Slap (app)"
  ],
  "desc": {
   "en": "Hold the towel like the oblique flag, hands apart on the same edge. Lift it over the head and slap it down across the front, so it cracks flat towards the guests; let it swing back and repeat (about one slap per second).",
   "de": "Das Tuch wie bei der schrägen Fahne halten, die Hände auseinander an derselben Kante. Über den Kopf heben und vorne quer nach unten schlagen, sodass es flach zu den Gästen knallt; zurückschwingen lassen und wiederholen (etwa ein Schlag pro Sekunde)."
  },
  "use": {
   "en": "Accents and heat pushes.",
   "de": "Akzente und Hitzestöße."
  },
  "related": [
   "Whip crack",
   "Tennis smash"
  ],
  "formal": "O·CC !D alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=RTUyyz0JPLE",
    "title": "Aufguss.it 26 – Slaps"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "vertical",
   "speed": 1,
   "source": "Aufguss.it 26 Slaps, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      -0.3,
      1.75,
      0.25
     ],
     [
      -0.12,
      1.15,
      0.25
     ]
    ],
    [
     0.28,
     [
      0.08,
      2,
      0.05
     ],
     [
      -0.02,
      1.6,
      0.12
     ]
    ],
    [
     0.42,
     [
      0.38,
      1.45,
      0.5
     ],
     [
      0.18,
      1.05,
      0.42
     ]
    ],
    [
     0.6,
     [
      0.15,
      1.3,
      0.4
     ],
     [
      0.02,
      0.95,
      0.32
     ]
    ],
    [
     0.8,
     [
      -0.2,
      1.5,
      0.3
     ],
     [
      -0.12,
      1,
      0.28
     ]
    ]
   ]
  },
  "clip": {
   "id": "RTUyyz0JPLE",
   "start": 34,
   "end": 36,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 16,
  "id": "flag-variants",
  "code": "S16",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Flag with crossing hands",
   "de": "Fahne mit kreuzenden Händen"
  },
  "aka": [
   "The Flag: variations (Aufguss.it)",
   "Flag variants (app)"
  ],
  "desc": {
   "en": "Big arcs in front and overhead; the hands pass each other each cycle. Knees and torso carry it.",
   "de": "Große Bögen vorn und über Kopf; die Hände gehen in jedem Zyklus aneinander vorbei. Knie und Rumpf tragen die Bewegung."
  },
  "use": {
   "en": "Hands cross. Held as: two corners.",
   "de": "Hände kreuzen. Griff: Zwei Ecken."
  },
  "related": [
   "Color guard drop spin",
   "Sbandieratori"
  ],
  "formal": "O·CC ⌒F crossed",
  "hold": "CC",
  "rule": "crossed",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=-7g1S3D1WPI",
    "title": "Aufguss.it 6: The Flag: variations"
   },
   {
    "url": "https://www.youtube.com/watch?v=8v8GQ9QxDtM",
    "title": "Aufguss.it 2 – Flag (Double Flag)"
   }
  ],
  "clip": {
   "id": "8v8GQ9QxDtM",
   "start": 34,
   "end": 40,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 17,
  "id": "flag-to-back",
  "code": "S17",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Flag to the back",
   "de": "Fahne bis zum Rücken"
  },
  "aka": [
   "Flag rotation to the back (app)",
   "Backwards Flag extended ? (Loylymasters, by name only)"
  ],
  "desc": {
   "en": "A flag movement where the towel rotates all the way to your back, using the arms from behind to move air around the heater. (Details to verify.)",
   "de": "Eine Fahnenbewegung, bei der das Tuch bis zum Rücken dreht und die Arme von hinten Luft um den Ofen bewegen. (Details noch prüfen.)"
  },
  "use": {
   "en": "Moves air around the heater.",
   "de": "Bewegt Luft um den Ofen herum."
  },
  "related": [],
  "formal": "O·CC ⌒ wrap, alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "name",
  "from": {
   "id": "flag",
   "op": "TURN"
  },
  "videos": []
 },
 {
  "no": 18,
  "id": "yin",
  "code": "S18",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Yin",
   "de": "Yin"
  },
  "aka": [
   "Yin (Visar B)"
  ],
  "desc": {
   "en": "One hand high while the other passes low at the hip, crossing diagonally and swapping each cycle.",
   "de": "Eine Hand hoch, die andere tief an der Hüfte, diagonal kreuzend und in jedem Zyklus wechselnd."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ○D alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "delphin",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=fWU44po2WFw",
    "title": "Visar B, Classic 5: Yin"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.7,
   "cloth": [
    0.85,
    0.6
   ],
   "keys": [
    [
     0,
     [
      0.3,
      1.45,
      0.47
     ],
     [
      -0.3,
      1.45,
      0.23
     ]
    ],
    [
     0.0833,
     [
      0.3,
      1.675,
      0.454
     ],
     [
      -0.3,
      1.225,
      0.246
     ]
    ],
    [
     0.1667,
     [
      0.3,
      1.84,
      0.41
     ],
     [
      -0.3,
      1.06,
      0.29
     ]
    ],
    [
     0.25,
     [
      0.3,
      1.9,
      0.35
     ],
     [
      -0.3,
      1,
      0.35
     ]
    ],
    [
     0.3333,
     [
      0.3,
      1.84,
      0.29
     ],
     [
      -0.3,
      1.06,
      0.41
     ]
    ],
    [
     0.4167,
     [
      0.3,
      1.675,
      0.246
     ],
     [
      -0.3,
      1.225,
      0.454
     ]
    ],
    [
     0.5,
     [
      0.3,
      1.45,
      0.23
     ],
     [
      -0.3,
      1.45,
      0.47
     ]
    ],
    [
     0.5833,
     [
      0.3,
      1.225,
      0.246
     ],
     [
      -0.3,
      1.675,
      0.454
     ]
    ],
    [
     0.6667,
     [
      0.3,
      1.06,
      0.29
     ],
     [
      -0.3,
      1.84,
      0.41
     ]
    ],
    [
     0.75,
     [
      0.3,
      1,
      0.35
     ],
     [
      -0.3,
      1.9,
      0.35
     ]
    ],
    [
     0.8333,
     [
      0.3,
      1.06,
      0.41
     ],
     [
      -0.3,
      1.84,
      0.29
     ]
    ],
    [
     0.9167,
     [
      0.3,
      1.225,
      0.454
     ],
     [
      -0.3,
      1.675,
      0.246
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 19,
  "id": "yang",
  "code": "S19",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Yang",
   "de": "Yang"
  },
  "aka": [
   "Yang (Visar B)"
  ],
  "desc": {
   "en": "The towel sweeps diagonally down and across the torso in a continuous eight.",
   "de": "Das Tuch fährt diagonal über den Rumpf nach unten, in einer durchgehenden Acht."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ∞D alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "yin",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=C5WxYxshIMw",
    "title": "Visar B, Classic 6: Yang"
   }
  ]
 },
 {
  "no": 20,
  "id": "x-swing",
  "code": "S20",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "X swing",
   "de": "X-Schwung"
  },
  "aka": [
   "X (Nordic Health & Living)",
   "X swing (app)",
   "X-Schwung (app (DE))"
  ],
  "desc": {
   "en": "Diagonal overhead sweeps that cross in front. In the Nordic videos it is the hub from which one-hand moves start and end.",
   "de": "Diagonale Schwünge über Kopf, die sich vorn kreuzen. In den nordischen Videos der Knoten, an dem Einhand-Techniken beginnen und enden."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [
   "Nunchaku figure eight",
   "Tennis forehand/backhand"
  ],
  "formal": "O·CC ∞D overhead, alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=uC2O0l2fzgY",
    "title": "Nordic Health & Living: X to one-hand transitions"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.6,
   "cloth": [
    0.85,
    0.6
   ],
   "keys": [
    [
     0,
     [
      0.68,
      1.9,
      0.35
     ],
     [
      0.12,
      1.3,
      0.35
     ]
    ],
    [
     0.0625,
     [
      0.65,
      2.16,
      0.35
     ],
     [
      0.09,
      1.606,
      0.35
     ]
    ],
    [
     0.125,
     [
      0.563,
      2.212,
      0.35
     ],
     [
      0.003,
      1.788,
      0.35
     ]
    ],
    [
     0.1875,
     [
      0.433,
      1.998,
      0.35
     ],
     [
      -0.127,
      1.768,
      0.35
     ]
    ],
    [
     0.25,
     [
      0.28,
      1.6,
      0.35
     ],
     [
      -0.28,
      1.6,
      0.35
     ]
    ],
    [
     0.3125,
     [
      0.127,
      1.202,
      0.35
     ],
     [
      -0.433,
      1.432,
      0.35
     ]
    ],
    [
     0.375,
     [
      -0.003,
      0.988,
      0.35
     ],
     [
      -0.563,
      1.412,
      0.35
     ]
    ],
    [
     0.4375,
     [
      -0.09,
      1.04,
      0.35
     ],
     [
      -0.65,
      1.594,
      0.35
     ]
    ],
    [
     0.5,
     [
      -0.12,
      1.3,
      0.35
     ],
     [
      -0.68,
      1.9,
      0.35
     ]
    ],
    [
     0.5625,
     [
      -0.09,
      1.606,
      0.35
     ],
     [
      -0.65,
      2.16,
      0.35
     ]
    ],
    [
     0.625,
     [
      -0.003,
      1.788,
      0.35
     ],
     [
      -0.563,
      2.212,
      0.35
     ]
    ],
    [
     0.6875,
     [
      0.127,
      1.768,
      0.35
     ],
     [
      -0.433,
      1.998,
      0.35
     ]
    ],
    [
     0.75,
     [
      0.28,
      1.6,
      0.35
     ],
     [
      -0.28,
      1.6,
      0.35
     ]
    ],
    [
     0.8125,
     [
      0.433,
      1.432,
      0.35
     ],
     [
      -0.127,
      1.202,
      0.35
     ]
    ],
    [
     0.875,
     [
      0.563,
      1.412,
      0.35
     ],
     [
      0.003,
      0.988,
      0.35
     ]
    ],
    [
     0.9375,
     [
      0.65,
      1.594,
      0.35
     ],
     [
      0.09,
      1.04,
      0.35
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 21,
  "id": "schmetterling",
  "code": "S21",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Butterfly",
   "de": "Schmetterling"
  },
  "aka": [
   "Schmetterling (Visar B)"
  ],
  "desc": {
   "en": "A lying eight in front of the body and beside the head.",
   "de": "Eine liegende Acht vor dem Körper und neben dem Kopf."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ∞F alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "yang",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=tz8AydXR-NE",
    "title": "Visar B, Event 11: Schmetterling (butterfly)"
   }
  ]
 },
 {
  "no": 22,
  "id": "libelle",
  "code": "S22",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 2,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Dragonfly",
   "de": "Libelle"
  },
  "aka": [
   "Libelle (Visar B)",
   "Dragonfly (app)"
  ],
  "desc": {
   "en": "One towel, two hands, a wide eight across the front and overhead. The app had guessed two towels.",
   "de": "Ein Tuch, zwei Hände, eine weite Acht vor dem Körper und über Kopf. Die App hatte zwei Tücher vermutet."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ∞H/D alternate, arms cross",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "schmetterling",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=AhzU6AE06rI",
    "title": "Visar B, Event 12: Libelle (dragonfly)"
   }
  ]
 },
 {
  "no": 23,
  "id": "engel-vb",
  "code": "S23",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 3,
  "show": 1,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Angel (behind the back)",
   "de": "Engel (hinter dem Rücken)"
  },
  "aka": [
   "Engel (Visar B)"
  ],
  "desc": {
   "en": "One arm goes over the head and behind the back while the other sweeps down and out. A heat strike, effectiveness 5.",
   "de": "Ein Arm geht über den Kopf und hinter den Rücken, der andere fährt nach unten außen. Ein Abschlag, Wirkung 5."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ⌒ wrap, alternate",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=LIjxZXjWE4I",
    "title": "Visar B, Event 10: Engel (angel)"
   }
  ]
 },
 {
  "no": 24,
  "id": "angelo",
  "code": "S24",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Angel (pivot at the shoulder)",
   "de": "Engel (Drehpunkt an der Schulter)"
  },
  "aka": [
   "Angel (Aufguss.it, Loylymasters)",
   "Angel wings (Bogdan, app)",
   "エンジェル (Japan)",
   "Engelsflügel (app (DE))"
  ],
  "desc": {
   "en": "One hand rests on the opposite shoulder as a pivot; the other arm sweeps the open sheet forward. Then the other side. Give the first impulse, then follow the towel.",
   "de": "Eine Hand liegt als Drehpunkt auf der gegenüberliegenden Schulter; der andere Arm schwingt das offene Tuch nach vorn. Dann die andere Seite. Den ersten Impuls geben, dann dem Tuch folgen."
  },
  "use": {
   "en": "One hand holds, one leads. Held as: two corners.",
   "de": "Eine Hand hält, eine führt. Griff: Zwei Ecken."
  },
  "related": [
   "Poi butterfly"
  ],
  "formal": "O·CC ⌒D anchor + lead",
  "hold": "CC",
  "rule": "anchor",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=-2r3yqL0ecM",
    "title": "Bogdan Albu, lesson 8"
   },
   {
    "url": "https://www.youtube.com/watch?v=koMBFmkIC8s",
    "title": "Aufguss.it 11: Angel"
   },
   {
    "url": "https://www.youtube.com/watch?v=7TEES9A-Y0k",
    "title": "Loylymasters: Angel v1"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.6,
   "cloth": [
    0.85,
    0.6
   ],
   "keys": [
    [
     0,
     [
      0.483,
      1.28,
      -0.14
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.0833,
     [
      0.512,
      1.309,
      -0.082
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.1667,
     [
      0.55,
      1.394,
      0.088
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.25,
     [
      0.495,
      1.509,
      0.317
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.3333,
     [
      0.331,
      1.6,
      0.499
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.4167,
     [
      0.162,
      1.639,
      0.578
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.5,
     [
      0.093,
      1.646,
      0.593
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.5833,
     [
      0.162,
      1.639,
      0.578
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.6667,
     [
      0.331,
      1.6,
      0.499
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.75,
     [
      0.495,
      1.509,
      0.317
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.8333,
     [
      0.55,
      1.394,
      0.088
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ],
    [
     0.9167,
     [
      0.512,
      1.309,
      -0.082
     ],
     [
      0.16,
      1.45,
      0.14
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 25,
  "id": "achter",
  "code": "S25",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Two-hand eight",
   "de": "Zweihand-Acht"
  },
  "aka": [
   "Achter, liegende Acht (Gerald Gärtner)"
  ],
  "desc": {
   "en": "One hand holds, one hand leads. A spiral carries air from the floor up, with the sauna's own convection. His base for every two-hand strike.",
   "de": "Eine Hand hält, eine führt. Eine Spirale trägt Luft von unten nach oben, mit der Thermik der Sauna. Gärtners Grundlage für alle Zweihand-Abschläge."
  },
  "use": {
   "en": "One hand holds, one leads. Held as: two corners.",
   "de": "Eine Hand hält, eine führt. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ∞ upright or lying, anchor + lead",
  "hold": "CC",
  "rule": "anchor",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "angelo",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=aH5VBpaSJsk",
    "title": "Gerald Gärtner: Achter-Technik"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.6,
   "cloth": [
    0.85,
    0.6
   ],
   "keys": [
    [
     0,
     [
      0.32,
      1.4,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.0625,
     [
      0.404,
      1.626,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.125,
     [
      0.476,
      1.72,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.1875,
     [
      0.523,
      1.626,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.25,
     [
      0.54,
      1.4,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.3125,
     [
      0.523,
      1.174,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.375,
     [
      0.476,
      1.08,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.4375,
     [
      0.404,
      1.174,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.5,
     [
      0.32,
      1.4,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.5625,
     [
      0.236,
      1.626,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.625,
     [
      0.164,
      1.72,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.6875,
     [
      0.117,
      1.626,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.75,
     [
      0.1,
      1.4,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.8125,
     [
      0.117,
      1.174,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.875,
     [
      0.164,
      1.08,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ],
    [
     0.9375,
     [
      0.236,
      1.174,
      0.42
     ],
     [
      -0.12,
      1.25,
      0.36
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 26,
  "id": "spirale",
  "code": "S26",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 2,
  "phase": [
   "peak",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Spiral",
   "de": "Spirale"
  },
  "aka": [
   "Spirale (Visar B)"
  ],
  "desc": {
   "en": "The hands circle over and under each other in a tight orbit in front of the face.",
   "de": "Die Hände kreisen über- und untereinander in einer engen Bahn vor dem Gesicht."
  },
  "use": {
   "en": "Hands cross. Held as: two corners.",
   "de": "Hände kreuzen. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ○F crossed",
  "hold": "CC",
  "rule": "crossed",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "flag-variants",
   "op": "LOOP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=dnbetFn41Sc",
    "title": "Visar B, Event 9: Spirale"
   }
  ]
 },
 {
  "no": 27,
  "id": "shoulder-wrap",
  "code": "S27",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Three-step shoulder wrap",
   "de": "Schulterwickel in drei Schritten"
  },
  "aka": [
   "Lesson 29 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Left hand to the right shoulder, head between the arms, arms twist and come back. Learn the one-hand version first.",
   "de": "Linke Hand an die rechte Schulter, Kopf zwischen die Arme, Arme verdrehen und zurück. Zuerst die Einhand-Version lernen."
  },
  "use": {
   "en": "Hands cross. Held as: two corners.",
   "de": "Hände kreuzen. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC wrap, crossed",
  "hold": "CC",
  "rule": "crossed",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "engel-vb",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=mAvqJK5q2zE",
    "title": "Bogdan Albu, lesson 29"
   }
  ]
 },
 {
  "no": 28,
  "id": "in-out",
  "code": "S28",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "In and out sequences",
   "de": "Rein-Raus-Folgen"
  },
  "aka": [
   "Lessons 67 and 70 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Counted sequences of inside-out turns ending in a parachute. A clear stop and reverse; steps merge when fast.",
   "de": "Gezählte Folgen von Innen-außen-Drehungen, die im Fallschirm enden. Klarer Stopp und Umkehr; schnell verschmelzen die Schritte."
  },
  "use": {
   "en": "Hands cross. Held as: two corners.",
   "de": "Hände kreuzen. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC in, out, up",
  "hold": "CC",
  "rule": "crossed",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shoulder-wrap",
   "op": "SEQ"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=c5Mu5TYNUzo",
    "title": "Bogdan Albu, lesson 67"
   },
   {
    "url": "https://www.youtube.com/watch?v=1aUbaRbJuTA",
    "title": "Bogdan Albu, lesson 70"
   }
  ]
 },
 {
  "no": 29,
  "id": "release-steer",
  "code": "S29",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Release one corner and steer",
   "de": "Eine Ecke loslassen und steuern"
  },
  "aka": [
   "Lesson 30 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Let one corner go and keep the towel flat with the other hand alone by steering against the free corner. Catch the corner when it comes up.",
   "de": "Eine Ecke loslassen und das Tuch mit der anderen Hand allein flach halten, indem man gegen die freie Ecke steuert. Die Ecke fangen, wenn sie hochkommt."
  },
  "use": {
   "en": "One hand lets go and comes back. Held as: two corners.",
   "de": "Eine Hand lässt los und kommt zurück. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC → C → CC",
  "hold": "CC",
  "rule": "bridge",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=bJynzrnMlaE",
    "title": "Bogdan Albu, lesson 30"
   },
   {
    "url": "https://www.youtube.com/watch?v=j_beh3NG9uQ",
    "title": "Bogdan Albu, lesson 72"
   },
   {
    "url": "https://www.youtube.com/watch?v=-lAOF23-B2U",
    "title": "Bogdan Albu, lesson 73"
   }
  ]
 },
 {
  "no": 30,
  "id": "half-glitch",
  "code": "S30",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Half-Glitch",
   "de": "Half-Glitch"
  },
  "aka": [
   "The Half-Glitch (Bogdan (his own))"
  ],
  "desc": {
   "en": "In normal waving, let one corner go on the way up and catch it again as if nothing happened. A hand gesture makes it read as intended.",
   "de": "Im normalen Wedeln auf dem Weg nach oben eine Ecke loslassen und wieder fangen, als wäre nichts gewesen. Eine Handgeste zeigt, dass es Absicht war."
  },
  "use": {
   "en": "One hand lets go and comes back. Held as: two corners.",
   "de": "Eine Hand lässt los und kommt zurück. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC → C → CC, mid-stroke",
  "hold": "CC",
  "rule": "bridge",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "release-steer",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=ONaIwb9vJe0",
    "title": "Bogdan Albu, lesson 64"
   }
  ]
 },
 {
  "no": 31,
  "id": "resting",
  "code": "S31",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 3,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Resting and connecting move",
   "de": "Ruhe- und Verbindungsbewegung"
  },
  "aka": [
   "Lesson 21 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Put extra speed on the towel on the way down; it opens and stays open, and you only follow. Used to connect moves and rest the arms.",
   "de": "Auf dem Weg nach unten extra Tempo geben; das Tuch öffnet sich, bleibt offen, und man folgt nur. Verbindet Techniken und entlastet die Arme."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC, extra pressure down",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=VVU-nT7lNKQ",
    "title": "Bogdan Albu, lesson 21"
   }
  ]
 },
 {
  "no": 32,
  "id": "twirl-angel",
  "code": "S32",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Twirl angel",
   "de": "Twirl-Engel"
  },
  "aka": [
   "Twirl angel (app)"
  ],
  "desc": {
   "en": "Hold two adjacent corners at your side: one hand at the chest, the other arm stretched out like a wing. Turn your whole body once around (a twirl) and keep the towel open, so it flies flat around you. Spot like a dancer so you don't get dizzy (tutorial: difficulty ++, air ++).",
   "de": "Zwei benachbarte Ecken an der Seite halten: eine Hand an der Brust, der andere Arm ausgestreckt wie ein Flügel. Den ganzen Körper einmal herumdrehen (Twirl) und das Tuch offen halten, sodass es flach um dich fliegt. Mit dem Blick einen Punkt fixieren wie beim Tanzen, damit dir nicht schwindlig wird (Tutorial: Schwierigkeit ++, Luft ++)."
  },
  "use": {
   "en": "Very showy; for show infusions only.",
   "de": "Sehr showreich; nur für Show-Aufgüsse."
  },
  "related": [],
  "formal": "O·CC + body turn",
  "hold": "CC",
  "rule": "anchor",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "angelo",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=_FGsVbxjGh8",
    "title": "Aufguss.it 15 – Twirl Angel"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.6,
   "spin": 1,
   "cloth": [
    0.85,
    0.6
   ],
   "source": "Aufguss.it 15 Twirl Angel, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.55,
      1.5,
      0.1
     ],
     [
      0.05,
      1.38,
      0.25
     ]
    ],
    [
     0.5,
     [
      0.56,
      1.56,
      0.05
     ],
     [
      0.06,
      1.42,
      0.22
     ]
    ]
   ]
  },
  "clip": {
   "id": "_FGsVbxjGh8",
   "start": 43.8,
   "end": 46,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 33,
  "id": "twirl-pizza",
  "code": "S33",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Twirl pizza",
   "de": "Twirl-Pizza"
  },
  "aka": [
   "Twirl pizza (app)"
  ],
  "desc": {
   "en": "Held at two corners throughout; the body turns. Looks like a pizza, is a sail.",
   "de": "Die ganze Zeit an zwei Ecken gehalten; der Körper dreht sich. Sieht aus wie eine Pizza, ist ein Segel."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC ○H + body turn",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": {
   "id": "fallschirm-vb",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=n60EEXnAYhc",
    "title": "Aufguss.it 17 – Twirl Pizza"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "spread",
   "speed": 0.5,
   "spin": 1,
   "cloth": [
    0.85,
    0.65
   ],
   "source": "Aufguss.it 17 Twirl Pizza, watched and keyframed by hand",
   "keys": [
    [
     0,
     [
      0.45,
      1.6,
      0.1
     ],
     [
      0.05,
      1.45,
      0.25
     ]
    ],
    [
     0.45,
     [
      0.5,
      1.82,
      0.05
     ],
     [
      0.1,
      1.7,
      0.2
     ]
    ],
    [
     0.78,
     [
      0.3,
      2,
      0
     ],
     [
      -0.3,
      2,
      0
     ]
    ],
    [
     0.92,
     [
      0.42,
      1.62,
      0.12
     ],
     [
      0.02,
      1.47,
      0.24
     ]
    ]
   ]
  },
  "clip": {
   "id": "n60EEXnAYhc",
   "start": 30,
   "end": 37,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 34,
  "id": "raute-bogen",
  "code": "S34",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "named",
  "name": {
   "en": "Diamond and bow",
   "de": "Raute & Bogen"
  },
  "aka": [
   "Raute & Bogen (Visar B)"
  ],
  "desc": {
   "en": "Seen only in a vague description.",
   "de": "Nur aus einer vagen Beschreibung bekannt."
  },
  "use": {
   "en": "Hands take turns. Held as: two corners.",
   "de": "Hände abwechselnd. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "O·CC angular sweeps",
  "hold": "CC",
  "rule": "alternate",
  "state": "c2",
  "source": "name",
  "from": {
   "id": "x-swing",
   "op": "SEQ"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=nQKP7Xjs5O0",
    "title": "Visar B, Event 22: Raute & Bogen (diamond & bow)"
   }
  ]
 },
 {
  "no": 35,
  "id": "spoon",
  "code": "S35",
  "level": 1,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "named",
  "name": {
   "en": "Spoon",
   "de": "Löffel"
  },
  "aka": [
   "Spoon (app)",
   "Löffel (app (DE))"
  ],
  "desc": {
   "en": "No source found.",
   "de": "Keine Quelle gefunden."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "?",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "none",
  "from": {
   "id": "shovel",
   "op": "SEQ"
  },
  "videos": []
 },
 {
  "no": 36,
  "id": "affenschaukel",
  "code": "S36",
  "level": 2,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Monkey swing",
   "de": "Affenschaukel"
  },
  "aka": [
   "Monkey swing (app)",
   "Affenschaukel (app (DE))"
  ],
  "desc": {
   "en": "No source found.",
   "de": "Keine Quelle gefunden."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [],
  "formal": "?",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "none",
  "from": null,
  "videos": []
 },
 {
  "no": 37,
  "id": "fan",
  "code": "S37",
  "level": 1,
  "family": "sail",
  "tool": "fan",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "abschlag"
  ],
  "status": "described",
  "name": {
   "en": "Fan and Welling",
   "de": "Fächer und Welling"
  },
  "aka": [
   "Fächer (DE)",
   "Welling (W4) (Gerald Gärtner)",
   "Sauna fan (app)"
  ],
  "desc": {
   "en": "A continuous slow wave of air with no tear-off edge, always in one direction. Strokes from below bring cooler air. Also shown with a towel.",
   "de": "Eine durchgehende, langsame Luftwelle ohne Abrisskante, immer in dieselbe Richtung. Schläge von unten bringen kühlere Luft. Geht auch mit dem Tuch."
  },
  "use": {
   "en": "Hands together. Held as: two corners.",
   "de": "Hände gemeinsam. Griff: Zwei Ecken."
  },
  "related": [
   "Fan dance"
  ],
  "formal": "rigid fan, ⌒ or ∞, slow",
  "hold": "CC",
  "rule": "mirror",
  "state": "c2",
  "source": "sourced",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=h8GVdh-ZPWU",
    "title": "Gerald Gärtner: W4 Welling"
   }
  ],
  "demo": {
   "kind": "fan",
   "speed": 1.2
  }
 },
 {
  "no": 38,
  "id": "propeller",
  "code": "R1",
  "level": 1,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "spread",
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "Helicopter",
   "de": "Helikopter"
  },
  "aka": [
   "Helicopter (Bogdan, Aufguss.it, Canada)",
   "Windmühle (Visar B)",
   "Propeller / Hubschrauber (app)",
   "Elicottero (IT)"
  ],
  "desc": {
   "en": "Spreads scent and heat after pouring. The towel must not wrap around the hand: a counter-rotation in the wrist prevents it. The grip is a launch pad into the Pizza or the two-hand basics.",
   "de": "Verteilt Duft und Hitze nach dem Aufguss. Das Tuch darf sich nicht um die Hand wickeln: eine Gegendrehung im Handgelenk verhindert das. Der Griff ist der Startpunkt für die Pizza oder die Zweihand-Grundtechniken."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [
   "Nunchaku upper wheel",
   "Color guard parallel plane",
   "Poi",
   "Lasso",
   "Rope flow propeller"
  ],
  "formal": "G·M ○H cone",
  "hold": "M",
  "rule": "cone",
  "state": "g1",
  "source": "sourced",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=L1gMSjO0PmQ",
    "title": "Bogdan Albu, lesson 1"
   },
   {
    "url": "https://www.youtube.com/watch?v=f-mNQ6mTVl8",
    "title": "Visar B, Classic 1: Windmühle"
   },
   {
    "url": "https://www.youtube.com/watch?v=YETT86EXfyA",
    "title": "Aufguss.it – Helicopter (Helikopter)"
   },
   {
    "url": "https://www.youtube.com/watch?v=OmhDskeVANg",
    "title": "PortaSauna: What is Aufguss?"
   }
  ],
  "demo": {
   "kind": "recorded",
   "hand": "R",
   "speed": 0.615,
   "source": "Michael's own clips (15 Dec 2026: front, side and wrist close-up), cleaned by the body solver; wrist does his 'lazy 8' (estimated angles)",
   "data": {
    "sR": [
     [
      0.1771,
      1.467,
      -0.0292
     ],
     [
      0.1761,
      1.4676,
      -0.0302
     ],
     [
      0.1753,
      1.4689,
      -0.0302
     ],
     [
      0.1747,
      1.471,
      -0.0293
     ],
     [
      0.1744,
      1.4739,
      -0.0273
     ],
     [
      0.1742,
      1.4775,
      -0.0242
     ],
     [
      0.174,
      1.4818,
      -0.0201
     ],
     [
      0.1739,
      1.4865,
      -0.0151
     ],
     [
      0.1737,
      1.4914,
      -0.0092
     ],
     [
      0.1734,
      1.4962,
      -0.0028
     ],
     [
      0.1728,
      1.5006,
      0.0038
     ],
     [
      0.1722,
      1.5043,
      0.0102
     ],
     [
      0.1714,
      1.5073,
      0.0163
     ],
     [
      0.1706,
      1.5095,
      0.0219
     ],
     [
      0.1699,
      1.5111,
      0.0269
     ],
     [
      0.1692,
      1.512,
      0.0315
     ],
     [
      0.1686,
      1.5126,
      0.0359
     ],
     [
      0.168,
      1.5128,
      0.04
     ],
     [
      0.1673,
      1.513,
      0.0441
     ],
     [
      0.1664,
      1.513,
      0.0484
     ],
     [
      0.1653,
      1.513,
      0.0528
     ],
     [
      0.1639,
      1.5129,
      0.0572
     ],
     [
      0.1624,
      1.5126,
      0.0616
     ],
     [
      0.1608,
      1.512,
      0.0658
     ],
     [
      0.1594,
      1.5111,
      0.0694
     ],
     [
      0.1583,
      1.5098,
      0.0723
     ],
     [
      0.1578,
      1.508,
      0.0741
     ],
     [
      0.1579,
      1.5058,
      0.0748
     ],
     [
      0.1588,
      1.5033,
      0.0743
     ],
     [
      0.1604,
      1.5005,
      0.0728
     ],
     [
      0.1625,
      1.4977,
      0.0704
     ],
     [
      0.1651,
      1.495,
      0.0671
     ],
     [
      0.1679,
      1.4924,
      0.0632
     ],
     [
      0.1708,
      1.4901,
      0.0588
     ],
     [
      0.1736,
      1.4881,
      0.0538
     ],
     [
      0.1763,
      1.4865,
      0.0485
     ],
     [
      0.1788,
      1.485,
      0.0428
     ],
     [
      0.1809,
      1.4837,
      0.0367
     ],
     [
      0.1827,
      1.4825,
      0.0302
     ],
     [
      0.184,
      1.4813,
      0.0234
     ],
     [
      0.1849,
      1.4799,
      0.0163
     ],
     [
      0.1852,
      1.4783,
      0.0091
     ],
     [
      0.1851,
      1.4766,
      0.002
     ],
     [
      0.1845,
      1.4747,
      -0.0047
     ],
     [
      0.1836,
      1.4728,
      -0.0108
     ],
     [
      0.1824,
      1.4709,
      -0.0163
     ],
     [
      0.181,
      1.4693,
      -0.0208
     ],
     [
      0.1797,
      1.468,
      -0.0245
     ],
     [
      0.1783,
      1.4672,
      -0.0273
     ]
    ],
    "eR": [
     [
      0.4311,
      1.599,
      0.1449
     ],
     [
      0.4269,
      1.5901,
      0.1551
     ],
     [
      0.4222,
      1.5832,
      0.1652
     ],
     [
      0.4172,
      1.5791,
      0.1751
     ],
     [
      0.4119,
      1.5782,
      0.1847
     ],
     [
      0.4062,
      1.5809,
      0.1941
     ],
     [
      0.4002,
      1.5873,
      0.2034
     ],
     [
      0.3936,
      1.597,
      0.2124
     ],
     [
      0.3865,
      1.6094,
      0.2211
     ],
     [
      0.3786,
      1.6235,
      0.2293
     ],
     [
      0.3701,
      1.6384,
      0.2368
     ],
     [
      0.3609,
      1.6533,
      0.2435
     ],
     [
      0.3511,
      1.6675,
      0.2493
     ],
     [
      0.3409,
      1.6807,
      0.2541
     ],
     [
      0.3301,
      1.693,
      0.2581
     ],
     [
      0.3189,
      1.7045,
      0.2612
     ],
     [
      0.3071,
      1.7155,
      0.2636
     ],
     [
      0.2947,
      1.7262,
      0.265
     ],
     [
      0.2818,
      1.7367,
      0.2656
     ],
     [
      0.2685,
      1.747,
      0.2653
     ],
     [
      0.2553,
      1.757,
      0.2639
     ],
     [
      0.2429,
      1.7662,
      0.2617
     ],
     [
      0.2321,
      1.7744,
      0.2587
     ],
     [
      0.2238,
      1.7812,
      0.2551
     ],
     [
      0.2186,
      1.7862,
      0.2512
     ],
     [
      0.2172,
      1.7895,
      0.2469
     ],
     [
      0.2195,
      1.791,
      0.2424
     ],
     [
      0.2255,
      1.7908,
      0.2374
     ],
     [
      0.2348,
      1.789,
      0.2319
     ],
     [
      0.2469,
      1.7859,
      0.2255
     ],
     [
      0.2613,
      1.7817,
      0.218
     ],
     [
      0.2775,
      1.7766,
      0.2094
     ],
     [
      0.2949,
      1.7708,
      0.1996
     ],
     [
      0.3132,
      1.7642,
      0.1885
     ],
     [
      0.3317,
      1.7569,
      0.1762
     ],
     [
      0.35,
      1.749,
      0.1631
     ],
     [
      0.3676,
      1.7403,
      0.1495
     ],
     [
      0.3838,
      1.731,
      0.1363
     ],
     [
      0.3983,
      1.7211,
      0.124
     ],
     [
      0.4107,
      1.7109,
      0.1135
     ],
     [
      0.4209,
      1.7003,
      0.1054
     ],
     [
      0.4288,
      1.6895,
      0.1001
     ],
     [
      0.4346,
      1.6785,
      0.0979
     ],
     [
      0.4383,
      1.6673,
      0.0988
     ],
     [
      0.4403,
      1.6559,
      0.1023
     ],
     [
      0.4407,
      1.6442,
      0.1082
     ],
     [
      0.4398,
      1.6323,
      0.1159
     ],
     [
      0.4377,
      1.6206,
      0.1249
     ],
     [
      0.4348,
      1.6094,
      0.1347
     ]
    ],
    "wR": [
     [
      0.4716,
      1.8422,
      0.0231
     ],
     [
      0.4826,
      1.8374,
      0.0485
     ],
     [
      0.4923,
      1.8342,
      0.0772
     ],
     [
      0.5005,
      1.8328,
      0.1094
     ],
     [
      0.5068,
      1.8332,
      0.145
     ],
     [
      0.5105,
      1.8351,
      0.1831
     ],
     [
      0.5108,
      1.8383,
      0.2226
     ],
     [
      0.5068,
      1.8428,
      0.2614
     ],
     [
      0.4984,
      1.8486,
      0.2978
     ],
     [
      0.4855,
      1.856,
      0.3302
     ],
     [
      0.4684,
      1.865,
      0.3579
     ],
     [
      0.4473,
      1.8755,
      0.3805
     ],
     [
      0.4225,
      1.8874,
      0.3981
     ],
     [
      0.394,
      1.9003,
      0.4109
     ],
     [
      0.3618,
      1.9137,
      0.4191
     ],
     [
      0.3262,
      1.9269,
      0.4229
     ],
     [
      0.2878,
      1.939,
      0.4226
     ],
     [
      0.248,
      1.9491,
      0.4191
     ],
     [
      0.2083,
      1.9567,
      0.4133
     ],
     [
      0.1704,
      1.9617,
      0.4064
     ],
     [
      0.1358,
      1.9642,
      0.3996
     ],
     [
      0.1055,
      1.9648,
      0.3933
     ],
     [
      0.08,
      1.9638,
      0.3877
     ],
     [
      0.0598,
      1.9614,
      0.3826
     ],
     [
      0.0447,
      1.958,
      0.3772
     ],
     [
      0.0346,
      1.9539,
      0.3705
     ],
     [
      0.0289,
      1.9494,
      0.3616
     ],
     [
      0.0271,
      1.9449,
      0.3493
     ],
     [
      0.0286,
      1.9406,
      0.3325
     ],
     [
      0.0331,
      1.9366,
      0.3105
     ],
     [
      0.0409,
      1.9329,
      0.2828
     ],
     [
      0.0523,
      1.9293,
      0.2496
     ],
     [
      0.0679,
      1.9255,
      0.212
     ],
     [
      0.088,
      1.9211,
      0.1716
     ],
     [
      0.1122,
      1.9162,
      0.1305
     ],
     [
      0.1396,
      1.9107,
      0.0908
     ],
     [
      0.1691,
      1.905,
      0.054
     ],
     [
      0.1994,
      1.8994,
      0.0212
     ],
     [
      0.2295,
      1.8944,
      -0.0069
     ],
     [
      0.259,
      1.89,
      -0.0297
     ],
     [
      0.2875,
      1.8864,
      -0.0469
     ],
     [
      0.3149,
      1.8833,
      -0.0583
     ],
     [
      0.3411,
      1.8804,
      -0.0638
     ],
     [
      0.3659,
      1.877,
      -0.0638
     ],
     [
      0.3889,
      1.8728,
      -0.0586
     ],
     [
      0.4098,
      1.8676,
      -0.049
     ],
     [
      0.4285,
      1.8615,
      -0.0356
     ],
     [
      0.4448,
      1.8549,
      -0.0189
     ],
     [
      0.4591,
      1.8482,
      0.0007
     ]
    ],
    "hR": [
     [
      0.4547,
      1.8954,
      -0.0342
     ],
     [
      0.4661,
      1.9022,
      0.0047
     ],
     [
      0.4775,
      1.9071,
      0.0478
     ],
     [
      0.4885,
      1.9104,
      0.0941
     ],
     [
      0.4985,
      1.9127,
      0.1423
     ],
     [
      0.5067,
      1.9146,
      0.1915
     ],
     [
      0.5118,
      1.9164,
      0.2398
     ],
     [
      0.5131,
      1.9189,
      0.2851
     ],
     [
      0.51,
      1.9228,
      0.3252
     ],
     [
      0.5026,
      1.9287,
      0.3587
     ],
     [
      0.4911,
      1.9368,
      0.3848
     ],
     [
      0.4759,
      1.9465,
      0.4039
     ],
     [
      0.4568,
      1.9573,
      0.4166
     ],
     [
      0.4335,
      1.9686,
      0.4241
     ],
     [
      0.4056,
      1.9801,
      0.4274
     ],
     [
      0.3727,
      1.9918,
      0.4274
     ],
     [
      0.3355,
      2.0032,
      0.4248
     ],
     [
      0.2949,
      2.0139,
      0.4205
     ],
     [
      0.2526,
      2.0233,
      0.4158
     ],
     [
      0.2102,
      2.0309,
      0.412
     ],
     [
      0.169,
      2.0362,
      0.4106
     ],
     [
      0.1299,
      2.0386,
      0.4121
     ],
     [
      0.0938,
      2.0373,
      0.4162
     ],
     [
      0.0615,
      2.0314,
      0.4214
     ],
     [
      0.0342,
      2.021,
      0.4254
     ],
     [
      0.0131,
      2.0075,
      0.4259
     ],
     [
      -0.0017,
      1.9932,
      0.4212
     ],
     [
      -0.0106,
      1.9805,
      0.4102
     ],
     [
      -0.015,
      1.9711,
      0.3923
     ],
     [
      -0.0158,
      1.9657,
      0.3667
     ],
     [
      -0.0132,
      1.9639,
      0.3329
     ],
     [
      -0.0063,
      1.9651,
      0.2906
     ],
     [
      0.0063,
      1.9677,
      0.2406
     ],
     [
      0.026,
      1.9701,
      0.1845
     ],
     [
      0.0536,
      1.9703,
      0.1252
     ],
     [
      0.0882,
      1.9668,
      0.0662
     ],
     [
      0.128,
      1.9586,
      0.0112
     ],
     [
      0.1701,
      1.946,
      -0.0369
     ],
     [
      0.2117,
      1.9304,
      -0.0761
     ],
     [
      0.2506,
      1.914,
      -0.1056
     ],
     [
      0.2856,
      1.8989,
      -0.1259
     ],
     [
      0.3166,
      1.8863,
      -0.1382
     ],
     [
      0.3438,
      1.8771,
      -0.1437
     ],
     [
      0.3674,
      1.8712,
      -0.1435
     ],
     [
      0.3876,
      1.8686,
      -0.1385
     ],
     [
      0.4047,
      1.8691,
      -0.1289
     ],
     [
      0.4191,
      1.8728,
      -0.1143
     ],
     [
      0.4317,
      1.8792,
      -0.094
     ],
     [
      0.4433,
      1.8872,
      -0.0674
     ]
    ],
    "sL": [
     [
      -0.1915,
      1.4421,
      0.0595
     ],
     [
      -0.1915,
      1.4417,
      0.0624
     ],
     [
      -0.1917,
      1.4408,
      0.0641
     ],
     [
      -0.1921,
      1.4394,
      0.0646
     ],
     [
      -0.1927,
      1.4375,
      0.0639
     ],
     [
      -0.1935,
      1.4353,
      0.0619
     ],
     [
      -0.1945,
      1.4329,
      0.0585
     ],
     [
      -0.1956,
      1.4306,
      0.0539
     ],
     [
      -0.1966,
      1.4285,
      0.0482
     ],
     [
      -0.1976,
      1.4268,
      0.0417
     ],
     [
      -0.1984,
      1.4257,
      0.0347
     ],
     [
      -0.1991,
      1.4252,
      0.0275
     ],
     [
      -0.1996,
      1.4252,
      0.0205
     ],
     [
      -0.1999,
      1.4256,
      0.0136
     ],
     [
      -0.2,
      1.4262,
      0.0071
     ],
     [
      -0.1998,
      1.4268,
      0.0008
     ],
     [
      -0.1994,
      1.4274,
      -0.0054
     ],
     [
      -0.1988,
      1.4278,
      -0.0116
     ],
     [
      -0.1979,
      1.428,
      -0.0179
     ],
     [
      -0.1968,
      1.428,
      -0.0244
     ],
     [
      -0.1954,
      1.4278,
      -0.0311
     ],
     [
      -0.1939,
      1.4274,
      -0.0378
     ],
     [
      -0.1922,
      1.4269,
      -0.0446
     ],
     [
      -0.1905,
      1.4265,
      -0.0509
     ],
     [
      -0.1888,
      1.4262,
      -0.0567
     ],
     [
      -0.1874,
      1.4259,
      -0.0615
     ],
     [
      -0.1861,
      1.4259,
      -0.0651
     ],
     [
      -0.1853,
      1.426,
      -0.0674
     ],
     [
      -0.1848,
      1.4262,
      -0.0683
     ],
     [
      -0.1847,
      1.4265,
      -0.0679
     ],
     [
      -0.1849,
      1.4269,
      -0.0663
     ],
     [
      -0.1852,
      1.4273,
      -0.0637
     ],
     [
      -0.1857,
      1.4278,
      -0.0601
     ],
     [
      -0.1863,
      1.4282,
      -0.0556
     ],
     [
      -0.187,
      1.4287,
      -0.0504
     ],
     [
      -0.1877,
      1.4291,
      -0.0445
     ],
     [
      -0.1884,
      1.4296,
      -0.0379
     ],
     [
      -0.1892,
      1.4301,
      -0.0307
     ],
     [
      -0.19,
      1.4307,
      -0.0228
     ],
     [
      -0.1908,
      1.4314,
      -0.0143
     ],
     [
      -0.1915,
      1.4323,
      -0.0055
     ],
     [
      -0.1921,
      1.4334,
      0.0037
     ],
     [
      -0.1924,
      1.4347,
      0.0128
     ],
     [
      -0.1926,
      1.4361,
      0.0217
     ],
     [
      -0.1926,
      1.4377,
      0.0302
     ],
     [
      -0.1924,
      1.4391,
      0.0379
     ],
     [
      -0.1921,
      1.4404,
      0.0447
     ],
     [
      -0.1919,
      1.4413,
      0.0506
     ],
     [
      -0.1917,
      1.4419,
      0.0556
     ]
    ],
    "eL": [
     [
      -0.3763,
      1.3769,
      0.3312
     ],
     [
      -0.3815,
      1.3753,
      0.3302
     ],
     [
      -0.3861,
      1.3707,
      0.3278
     ],
     [
      -0.3901,
      1.3635,
      0.324
     ],
     [
      -0.3935,
      1.354,
      0.3187
     ],
     [
      -0.3963,
      1.3429,
      0.312
     ],
     [
      -0.3984,
      1.3308,
      0.3039
     ],
     [
      -0.3996,
      1.3181,
      0.2946
     ],
     [
      -0.4,
      1.3055,
      0.2843
     ],
     [
      -0.3992,
      1.2932,
      0.2734
     ],
     [
      -0.3972,
      1.2813,
      0.2624
     ],
     [
      -0.3935,
      1.2697,
      0.2517
     ],
     [
      -0.388,
      1.2585,
      0.2416
     ],
     [
      -0.3802,
      1.2473,
      0.2325
     ],
     [
      -0.3699,
      1.2361,
      0.2244
     ],
     [
      -0.3565,
      1.225,
      0.2174
     ],
     [
      -0.3401,
      1.2143,
      0.2115
     ],
     [
      -0.3206,
      1.2046,
      0.2065
     ],
     [
      -0.2984,
      1.1963,
      0.2022
     ],
     [
      -0.2745,
      1.1903,
      0.1985
     ],
     [
      -0.25,
      1.1868,
      0.1951
     ],
     [
      -0.2262,
      1.186,
      0.1922
     ],
     [
      -0.2044,
      1.1878,
      0.1897
     ],
     [
      -0.1857,
      1.1915,
      0.1878
     ],
     [
      -0.1709,
      1.1966,
      0.1867
     ],
     [
      -0.1603,
      1.2025,
      0.1866
     ],
     [
      -0.1539,
      1.2084,
      0.1877
     ],
     [
      -0.1517,
      1.2139,
      0.1898
     ],
     [
      -0.1533,
      1.2189,
      0.1929
     ],
     [
      -0.1582,
      1.223,
      0.1968
     ],
     [
      -0.166,
      1.2264,
      0.2014
     ],
     [
      -0.176,
      1.2293,
      0.2064
     ],
     [
      -0.1877,
      1.2321,
      0.2118
     ],
     [
      -0.2007,
      1.235,
      0.2177
     ],
     [
      -0.2145,
      1.2386,
      0.2241
     ],
     [
      -0.2287,
      1.2432,
      0.2311
     ],
     [
      -0.2431,
      1.2492,
      0.239
     ],
     [
      -0.2573,
      1.2568,
      0.2478
     ],
     [
      -0.2713,
      1.2661,
      0.2574
     ],
     [
      -0.2849,
      1.2769,
      0.2677
     ],
     [
      -0.2978,
      1.2892,
      0.2782
     ],
     [
      -0.3099,
      1.3025,
      0.2887
     ],
     [
      -0.3212,
      1.3163,
      0.2986
     ],
     [
      -0.3315,
      1.3299,
      0.3075
     ],
     [
      -0.3409,
      1.3429,
      0.3152
     ],
     [
      -0.3494,
      1.3544,
      0.3214
     ],
     [
      -0.3572,
      1.364,
      0.3261
     ],
     [
      -0.3642,
      1.3711,
      0.3292
     ],
     [
      -0.3705,
      1.3755,
      0.3309
     ]
    ],
    "wL": [
     [
      -0.1425,
      1.5217,
      0.3348
     ],
     [
      -0.1479,
      1.5203,
      0.3352
     ],
     [
      -0.153,
      1.5165,
      0.3354
     ],
     [
      -0.1579,
      1.5103,
      0.3355
     ],
     [
      -0.1625,
      1.5022,
      0.3354
     ],
     [
      -0.1667,
      1.4926,
      0.3349
     ],
     [
      -0.1705,
      1.4818,
      0.3339
     ],
     [
      -0.1737,
      1.4703,
      0.3322
     ],
     [
      -0.1759,
      1.4584,
      0.3298
     ],
     [
      -0.177,
      1.4461,
      0.3267
     ],
     [
      -0.1764,
      1.4336,
      0.3232
     ],
     [
      -0.1739,
      1.4207,
      0.3194
     ],
     [
      -0.1689,
      1.4073,
      0.3156
     ],
     [
      -0.1611,
      1.3933,
      0.3118
     ],
     [
      -0.1502,
      1.3786,
      0.3083
     ],
     [
      -0.1358,
      1.3637,
      0.305
     ],
     [
      -0.118,
      1.3489,
      0.302
     ],
     [
      -0.0969,
      1.3349,
      0.2992
     ],
     [
      -0.0732,
      1.3228,
      0.2965
     ],
     [
      -0.0478,
      1.3133,
      0.2938
     ],
     [
      -0.0222,
      1.3072,
      0.2911
     ],
     [
      0.0023,
      1.305,
      0.2884
     ],
     [
      0.0242,
      1.3065,
      0.2859
     ],
     [
      0.0425,
      1.3113,
      0.2837
     ],
     [
      0.0564,
      1.3187,
      0.282
     ],
     [
      0.0655,
      1.328,
      0.281
     ],
     [
      0.0699,
      1.3382,
      0.2808
     ],
     [
      0.0698,
      1.3487,
      0.2813
     ],
     [
      0.0659,
      1.3589,
      0.2823
     ],
     [
      0.0586,
      1.3682,
      0.2837
     ],
     [
      0.0486,
      1.3765,
      0.2853
     ],
     [
      0.0368,
      1.3838,
      0.2868
     ],
     [
      0.0238,
      1.3903,
      0.2884
     ],
     [
      0.0101,
      1.3962,
      0.2899
     ],
     [
      -0.0038,
      1.402,
      0.2915
     ],
     [
      -0.0175,
      1.4079,
      0.2935
     ],
     [
      -0.0307,
      1.4143,
      0.296
     ],
     [
      -0.0433,
      1.4216,
      0.2992
     ],
     [
      -0.0552,
      1.4298,
      0.3029
     ],
     [
      -0.0663,
      1.4391,
      0.3073
     ],
     [
      -0.0768,
      1.4494,
      0.312
     ],
     [
      -0.0865,
      1.4603,
      0.3167
     ],
     [
      -0.0954,
      1.4717,
      0.3211
     ],
     [
      -0.1036,
      1.4829,
      0.3251
     ],
     [
      -0.1112,
      1.4935,
      0.3283
     ],
     [
      -0.1183,
      1.503,
      0.3308
     ],
     [
      -0.1248,
      1.511,
      0.3325
     ],
     [
      -0.131,
      1.5169,
      0.3336
     ],
     [
      -0.1369,
      1.5206,
      0.3343
     ]
    ],
    "hL": [
     [
      -0.067,
      1.5433,
      0.3501
     ],
     [
      -0.0722,
      1.5411,
      0.3506
     ],
     [
      -0.0772,
      1.5367,
      0.351
     ],
     [
      -0.0821,
      1.5304,
      0.3513
     ],
     [
      -0.0867,
      1.5223,
      0.3514
     ],
     [
      -0.091,
      1.5129,
      0.351
     ],
     [
      -0.0949,
      1.5024,
      0.3502
     ],
     [
      -0.0982,
      1.4912,
      0.3487
     ],
     [
      -0.1007,
      1.4797,
      0.3465
     ],
     [
      -0.1019,
      1.468,
      0.3437
     ],
     [
      -0.1017,
      1.4562,
      0.3405
     ],
     [
      -0.0995,
      1.4444,
      0.337
     ],
     [
      -0.0951,
      1.4324,
      0.3335
     ],
     [
      -0.088,
      1.4201,
      0.3301
     ],
     [
      -0.078,
      1.4077,
      0.3269
     ],
     [
      -0.0648,
      1.3952,
      0.324
     ],
     [
      -0.0483,
      1.3832,
      0.3213
     ],
     [
      -0.0289,
      1.3722,
      0.3189
     ],
     [
      -0.007,
      1.363,
      0.3166
     ],
     [
      0.0164,
      1.3564,
      0.3143
     ],
     [
      0.0401,
      1.3529,
      0.312
     ],
     [
      0.0627,
      1.3529,
      0.3098
     ],
     [
      0.083,
      1.3562,
      0.3078
     ],
     [
      0.0998,
      1.3623,
      0.3062
     ],
     [
      0.1126,
      1.3707,
      0.3051
     ],
     [
      0.121,
      1.3805,
      0.3047
     ],
     [
      0.1249,
      1.391,
      0.305
     ],
     [
      0.1247,
      1.4015,
      0.3059
     ],
     [
      0.1207,
      1.4115,
      0.3073
     ],
     [
      0.1136,
      1.4206,
      0.3088
     ],
     [
      0.1039,
      1.4286,
      0.3103
     ],
     [
      0.0925,
      1.4357,
      0.3116
     ],
     [
      0.0799,
      1.4419,
      0.3126
     ],
     [
      0.0667,
      1.4476,
      0.3134
     ],
     [
      0.0535,
      1.453,
      0.3142
     ],
     [
      0.0407,
      1.4584,
      0.3152
     ],
     [
      0.0284,
      1.4642,
      0.3166
     ],
     [
      0.017,
      1.4704,
      0.3187
     ],
     [
      0.0065,
      1.4773,
      0.3215
     ],
     [
      -0.0031,
      1.4848,
      0.3249
     ],
     [
      -0.0118,
      1.4928,
      0.3288
     ],
     [
      -0.0197,
      1.5012,
      0.3329
     ],
     [
      -0.0268,
      1.5097,
      0.3369
     ],
     [
      -0.0334,
      1.518,
      0.3405
     ],
     [
      -0.0396,
      1.5256,
      0.3435
     ],
     [
      -0.0454,
      1.5323,
      0.3458
     ],
     [
      -0.051,
      1.5377,
      0.3475
     ],
     [
      -0.0564,
      1.5415,
      0.3487
     ],
     [
      -0.0618,
      1.5434,
      0.3495
     ]
    ]
   },
   "wrist": {
    "edge": [
     [
      0.5024,
      0.4992,
      0.706
     ],
     [
      0.4244,
      0.5006,
      0.7545
     ],
     [
      0.3382,
      0.5062,
      0.7933
     ],
     [
      0.238,
      0.5159,
      0.8229
     ],
     [
      0.1307,
      0.5284,
      0.8389
     ],
     [
      0.0235,
      0.5431,
      0.8393
     ],
     [
      -0.0813,
      0.5604,
      0.8242
     ],
     [
      -0.1812,
      0.5802,
      0.7941
     ],
     [
      -0.2741,
      0.6013,
      0.7505
     ],
     [
      -0.3616,
      0.6221,
      0.6944
     ],
     [
      -0.4442,
      0.6403,
      0.6267
     ],
     [
      -0.5188,
      0.652,
      0.5529
     ],
     [
      -0.5872,
      0.655,
      0.4755
     ],
     [
      -0.6512,
      0.6479,
      0.3952
     ],
     [
      -0.7108,
      0.631,
      0.3107
     ],
     [
      -0.7639,
      0.6065,
      0.2203
     ],
     [
      -0.8065,
      0.5783,
      0.1232
     ],
     [
      -0.8339,
      0.5515,
      0.0207
     ],
     [
      -0.8429,
      0.5314,
      -0.084
     ],
     [
      -0.8323,
      0.522,
      -0.1864
     ],
     [
      -0.8031,
      0.5245,
      -0.2826
     ],
     [
      -0.7584,
      0.5368,
      -0.3697
     ],
     [
      -0.7022,
      0.554,
      -0.4471
     ],
     [
      -0.6392,
      0.5698,
      -0.5166
     ],
     [
      -0.5714,
      0.5779,
      -0.5827
     ],
     [
      -0.4937,
      0.5745,
      -0.6528
     ],
     [
      -0.4125,
      0.555,
      -0.7223
     ],
     [
      -0.3249,
      0.5193,
      -0.7904
     ],
     [
      -0.2274,
      0.4708,
      -0.8524
     ],
     [
      -0.1188,
      0.4164,
      -0.9014
     ],
     [
      -0.0009,
      0.3656,
      -0.9308
     ],
     [
      0.1218,
      0.3287,
      -0.9365
     ],
     [
      0.2439,
      0.3138,
      -0.9176
     ],
     [
      0.3601,
      0.3247,
      -0.8746
     ],
     [
      0.4648,
      0.3602,
      -0.8088
     ],
     [
      0.5528,
      0.4141,
      -0.7231
     ],
     [
      0.6272,
      0.4784,
      -0.6147
     ],
     [
      0.6801,
      0.5413,
      -0.4944
     ],
     [
      0.7139,
      0.5941,
      -0.3707
     ],
     [
      0.7345,
      0.6311,
      -0.2495
     ],
     [
      0.7479,
      0.6503,
      -0.1333
     ],
     [
      0.7577,
      0.6523,
      -0.021
     ],
     [
      0.7635,
      0.6396,
      0.0894
     ],
     [
      0.762,
      0.6164,
      0.1986
     ],
     [
      0.7494,
      0.5876,
      0.3052
     ],
     [
      0.7235,
      0.5583,
      0.406
     ],
     [
      0.6842,
      0.533,
      0.4978
     ],
     [
      0.6331,
      0.5143,
      0.5785
     ],
     [
      0.5721,
      0.5032,
      0.6477
     ]
    ],
    "outward": [
     [
      0.8148,
      0,
      -0.5798
     ],
     [
      0.8716,
      0,
      -0.4902
     ],
     [
      0.9199,
      0,
      -0.3921
     ],
     [
      0.9606,
      0,
      -0.2778
     ],
     [
      0.9881,
      0,
      -0.154
     ],
     [
      0.9996,
      0,
      -0.0279
     ],
     [
      0.9952,
      0,
      0.0982
     ],
     [
      0.9749,
      0,
      0.2225
     ],
     [
      0.9393,
      0,
      0.3431
     ],
     [
      0.887,
      0,
      0.4618
     ],
     [
      0.8158,
      0,
      0.5783
     ],
     [
      0.7292,
      0,
      0.6843
     ],
     [
      0.6293,
      0,
      0.7771
     ],
     [
      0.5188,
      0,
      0.8549
     ],
     [
      0.4005,
      0,
      0.9163
     ],
     [
      0.2771,
      0,
      0.9608
     ],
     [
      0.151,
      0,
      0.9885
     ],
     [
      0.0248,
      0,
      0.9997
     ],
     [
      -0.0991,
      0,
      0.9951
     ],
     [
      -0.2186,
      0,
      0.9758
     ],
     [
      -0.3319,
      0,
      0.9433
     ],
     [
      -0.4382,
      0,
      0.8989
     ],
     [
      -0.5371,
      0,
      0.8435
     ],
     [
      -0.6286,
      0,
      0.7777
     ],
     [
      -0.714,
      0,
      0.7002
     ],
     [
      -0.7976,
      0,
      0.6032
     ],
     [
      -0.8684,
      0,
      0.4959
     ],
     [
      -0.9249,
      0,
      0.3802
     ],
     [
      -0.9662,
      0,
      0.2577
     ],
     [
      -0.9914,
      0,
      0.1306
     ],
     [
      -1,
      0,
      0.001
     ],
     [
      -0.9917,
      0,
      -0.1289
     ],
     [
      -0.9664,
      0,
      -0.2569
     ],
     [
      -0.9247,
      0,
      -0.3808
     ],
     [
      -0.867,
      0,
      -0.4982
     ],
     [
      -0.7945,
      0,
      -0.6073
     ],
     [
      -0.6999,
      0,
      -0.7142
     ],
     [
      -0.588,
      0,
      -0.8088
     ],
     [
      -0.4608,
      0,
      -0.8875
     ],
     [
      -0.3216,
      0,
      -0.9469
     ],
     [
      -0.1754,
      0,
      -0.9845
     ],
     [
      -0.0277,
      0,
      -0.9996
     ],
     [
      0.1163,
      0,
      -0.9932
     ],
     [
      0.2522,
      0,
      -0.9677
     ],
     [
      0.3772,
      0,
      -0.9261
     ],
     [
      0.4894,
      0,
      -0.872
     ],
     [
      0.5884,
      0,
      -0.8086
     ],
     [
      0.6746,
      0,
      -0.7382
     ],
     [
      0.7495,
      0,
      -0.662
     ]
    ]
   },
   "variants": [
    {
     "label": {
      "en": "Forehand",
      "de": "Vorhand"
     },
     "demo": {
      "kind": "recorded",
      "hand": "R",
      "speed": 0.615,
      "source": "Michael's own clips (15 Dec 2026: front, side and wrist close-up), cleaned by the body solver; wrist does his 'lazy 8' (estimated angles)",
      "data": {
       "sR": [
        [
         0.1771,
         1.467,
         -0.0292
        ],
        [
         0.1761,
         1.4676,
         -0.0302
        ],
        [
         0.1753,
         1.4689,
         -0.0302
        ],
        [
         0.1747,
         1.471,
         -0.0293
        ],
        [
         0.1744,
         1.4739,
         -0.0273
        ],
        [
         0.1742,
         1.4775,
         -0.0242
        ],
        [
         0.174,
         1.4818,
         -0.0201
        ],
        [
         0.1739,
         1.4865,
         -0.0151
        ],
        [
         0.1737,
         1.4914,
         -0.0092
        ],
        [
         0.1734,
         1.4962,
         -0.0028
        ],
        [
         0.1728,
         1.5006,
         0.0038
        ],
        [
         0.1722,
         1.5043,
         0.0102
        ],
        [
         0.1714,
         1.5073,
         0.0163
        ],
        [
         0.1706,
         1.5095,
         0.0219
        ],
        [
         0.1699,
         1.5111,
         0.0269
        ],
        [
         0.1692,
         1.512,
         0.0315
        ],
        [
         0.1686,
         1.5126,
         0.0359
        ],
        [
         0.168,
         1.5128,
         0.04
        ],
        [
         0.1673,
         1.513,
         0.0441
        ],
        [
         0.1664,
         1.513,
         0.0484
        ],
        [
         0.1653,
         1.513,
         0.0528
        ],
        [
         0.1639,
         1.5129,
         0.0572
        ],
        [
         0.1624,
         1.5126,
         0.0616
        ],
        [
         0.1608,
         1.512,
         0.0658
        ],
        [
         0.1594,
         1.5111,
         0.0694
        ],
        [
         0.1583,
         1.5098,
         0.0723
        ],
        [
         0.1578,
         1.508,
         0.0741
        ],
        [
         0.1579,
         1.5058,
         0.0748
        ],
        [
         0.1588,
         1.5033,
         0.0743
        ],
        [
         0.1604,
         1.5005,
         0.0728
        ],
        [
         0.1625,
         1.4977,
         0.0704
        ],
        [
         0.1651,
         1.495,
         0.0671
        ],
        [
         0.1679,
         1.4924,
         0.0632
        ],
        [
         0.1708,
         1.4901,
         0.0588
        ],
        [
         0.1736,
         1.4881,
         0.0538
        ],
        [
         0.1763,
         1.4865,
         0.0485
        ],
        [
         0.1788,
         1.485,
         0.0428
        ],
        [
         0.1809,
         1.4837,
         0.0367
        ],
        [
         0.1827,
         1.4825,
         0.0302
        ],
        [
         0.184,
         1.4813,
         0.0234
        ],
        [
         0.1849,
         1.4799,
         0.0163
        ],
        [
         0.1852,
         1.4783,
         0.0091
        ],
        [
         0.1851,
         1.4766,
         0.002
        ],
        [
         0.1845,
         1.4747,
         -0.0047
        ],
        [
         0.1836,
         1.4728,
         -0.0108
        ],
        [
         0.1824,
         1.4709,
         -0.0163
        ],
        [
         0.181,
         1.4693,
         -0.0208
        ],
        [
         0.1797,
         1.468,
         -0.0245
        ],
        [
         0.1783,
         1.4672,
         -0.0273
        ]
       ],
       "eR": [
        [
         0.4311,
         1.599,
         0.1449
        ],
        [
         0.4269,
         1.5901,
         0.1551
        ],
        [
         0.4222,
         1.5832,
         0.1652
        ],
        [
         0.4172,
         1.5791,
         0.1751
        ],
        [
         0.4119,
         1.5782,
         0.1847
        ],
        [
         0.4062,
         1.5809,
         0.1941
        ],
        [
         0.4002,
         1.5873,
         0.2034
        ],
        [
         0.3936,
         1.597,
         0.2124
        ],
        [
         0.3865,
         1.6094,
         0.2211
        ],
        [
         0.3786,
         1.6235,
         0.2293
        ],
        [
         0.3701,
         1.6384,
         0.2368
        ],
        [
         0.3609,
         1.6533,
         0.2435
        ],
        [
         0.3511,
         1.6675,
         0.2493
        ],
        [
         0.3409,
         1.6807,
         0.2541
        ],
        [
         0.3301,
         1.693,
         0.2581
        ],
        [
         0.3189,
         1.7045,
         0.2612
        ],
        [
         0.3071,
         1.7155,
         0.2636
        ],
        [
         0.2947,
         1.7262,
         0.265
        ],
        [
         0.2818,
         1.7367,
         0.2656
        ],
        [
         0.2685,
         1.747,
         0.2653
        ],
        [
         0.2553,
         1.757,
         0.2639
        ],
        [
         0.2429,
         1.7662,
         0.2617
        ],
        [
         0.2321,
         1.7744,
         0.2587
        ],
        [
         0.2238,
         1.7812,
         0.2551
        ],
        [
         0.2186,
         1.7862,
         0.2512
        ],
        [
         0.2172,
         1.7895,
         0.2469
        ],
        [
         0.2195,
         1.791,
         0.2424
        ],
        [
         0.2255,
         1.7908,
         0.2374
        ],
        [
         0.2348,
         1.789,
         0.2319
        ],
        [
         0.2469,
         1.7859,
         0.2255
        ],
        [
         0.2613,
         1.7817,
         0.218
        ],
        [
         0.2775,
         1.7766,
         0.2094
        ],
        [
         0.2949,
         1.7708,
         0.1996
        ],
        [
         0.3132,
         1.7642,
         0.1885
        ],
        [
         0.3317,
         1.7569,
         0.1762
        ],
        [
         0.35,
         1.749,
         0.1631
        ],
        [
         0.3676,
         1.7403,
         0.1495
        ],
        [
         0.3838,
         1.731,
         0.1363
        ],
        [
         0.3983,
         1.7211,
         0.124
        ],
        [
         0.4107,
         1.7109,
         0.1135
        ],
        [
         0.4209,
         1.7003,
         0.1054
        ],
        [
         0.4288,
         1.6895,
         0.1001
        ],
        [
         0.4346,
         1.6785,
         0.0979
        ],
        [
         0.4383,
         1.6673,
         0.0988
        ],
        [
         0.4403,
         1.6559,
         0.1023
        ],
        [
         0.4407,
         1.6442,
         0.1082
        ],
        [
         0.4398,
         1.6323,
         0.1159
        ],
        [
         0.4377,
         1.6206,
         0.1249
        ],
        [
         0.4348,
         1.6094,
         0.1347
        ]
       ],
       "wR": [
        [
         0.4716,
         1.8422,
         0.0231
        ],
        [
         0.4826,
         1.8374,
         0.0485
        ],
        [
         0.4923,
         1.8342,
         0.0772
        ],
        [
         0.5005,
         1.8328,
         0.1094
        ],
        [
         0.5068,
         1.8332,
         0.145
        ],
        [
         0.5105,
         1.8351,
         0.1831
        ],
        [
         0.5108,
         1.8383,
         0.2226
        ],
        [
         0.5068,
         1.8428,
         0.2614
        ],
        [
         0.4984,
         1.8486,
         0.2978
        ],
        [
         0.4855,
         1.856,
         0.3302
        ],
        [
         0.4684,
         1.865,
         0.3579
        ],
        [
         0.4473,
         1.8755,
         0.3805
        ],
        [
         0.4225,
         1.8874,
         0.3981
        ],
        [
         0.394,
         1.9003,
         0.4109
        ],
        [
         0.3618,
         1.9137,
         0.4191
        ],
        [
         0.3262,
         1.9269,
         0.4229
        ],
        [
         0.2878,
         1.939,
         0.4226
        ],
        [
         0.248,
         1.9491,
         0.4191
        ],
        [
         0.2083,
         1.9567,
         0.4133
        ],
        [
         0.1704,
         1.9617,
         0.4064
        ],
        [
         0.1358,
         1.9642,
         0.3996
        ],
        [
         0.1055,
         1.9648,
         0.3933
        ],
        [
         0.08,
         1.9638,
         0.3877
        ],
        [
         0.0598,
         1.9614,
         0.3826
        ],
        [
         0.0447,
         1.958,
         0.3772
        ],
        [
         0.0346,
         1.9539,
         0.3705
        ],
        [
         0.0289,
         1.9494,
         0.3616
        ],
        [
         0.0271,
         1.9449,
         0.3493
        ],
        [
         0.0286,
         1.9406,
         0.3325
        ],
        [
         0.0331,
         1.9366,
         0.3105
        ],
        [
         0.0409,
         1.9329,
         0.2828
        ],
        [
         0.0523,
         1.9293,
         0.2496
        ],
        [
         0.0679,
         1.9255,
         0.212
        ],
        [
         0.088,
         1.9211,
         0.1716
        ],
        [
         0.1122,
         1.9162,
         0.1305
        ],
        [
         0.1396,
         1.9107,
         0.0908
        ],
        [
         0.1691,
         1.905,
         0.054
        ],
        [
         0.1994,
         1.8994,
         0.0212
        ],
        [
         0.2295,
         1.8944,
         -0.0069
        ],
        [
         0.259,
         1.89,
         -0.0297
        ],
        [
         0.2875,
         1.8864,
         -0.0469
        ],
        [
         0.3149,
         1.8833,
         -0.0583
        ],
        [
         0.3411,
         1.8804,
         -0.0638
        ],
        [
         0.3659,
         1.877,
         -0.0638
        ],
        [
         0.3889,
         1.8728,
         -0.0586
        ],
        [
         0.4098,
         1.8676,
         -0.049
        ],
        [
         0.4285,
         1.8615,
         -0.0356
        ],
        [
         0.4448,
         1.8549,
         -0.0189
        ],
        [
         0.4591,
         1.8482,
         0.0007
        ]
       ],
       "hR": [
        [
         0.4547,
         1.8954,
         -0.0342
        ],
        [
         0.4661,
         1.9022,
         0.0047
        ],
        [
         0.4775,
         1.9071,
         0.0478
        ],
        [
         0.4885,
         1.9104,
         0.0941
        ],
        [
         0.4985,
         1.9127,
         0.1423
        ],
        [
         0.5067,
         1.9146,
         0.1915
        ],
        [
         0.5118,
         1.9164,
         0.2398
        ],
        [
         0.5131,
         1.9189,
         0.2851
        ],
        [
         0.51,
         1.9228,
         0.3252
        ],
        [
         0.5026,
         1.9287,
         0.3587
        ],
        [
         0.4911,
         1.9368,
         0.3848
        ],
        [
         0.4759,
         1.9465,
         0.4039
        ],
        [
         0.4568,
         1.9573,
         0.4166
        ],
        [
         0.4335,
         1.9686,
         0.4241
        ],
        [
         0.4056,
         1.9801,
         0.4274
        ],
        [
         0.3727,
         1.9918,
         0.4274
        ],
        [
         0.3355,
         2.0032,
         0.4248
        ],
        [
         0.2949,
         2.0139,
         0.4205
        ],
        [
         0.2526,
         2.0233,
         0.4158
        ],
        [
         0.2102,
         2.0309,
         0.412
        ],
        [
         0.169,
         2.0362,
         0.4106
        ],
        [
         0.1299,
         2.0386,
         0.4121
        ],
        [
         0.0938,
         2.0373,
         0.4162
        ],
        [
         0.0615,
         2.0314,
         0.4214
        ],
        [
         0.0342,
         2.021,
         0.4254
        ],
        [
         0.0131,
         2.0075,
         0.4259
        ],
        [
         -0.0017,
         1.9932,
         0.4212
        ],
        [
         -0.0106,
         1.9805,
         0.4102
        ],
        [
         -0.015,
         1.9711,
         0.3923
        ],
        [
         -0.0158,
         1.9657,
         0.3667
        ],
        [
         -0.0132,
         1.9639,
         0.3329
        ],
        [
         -0.0063,
         1.9651,
         0.2906
        ],
        [
         0.0063,
         1.9677,
         0.2406
        ],
        [
         0.026,
         1.9701,
         0.1845
        ],
        [
         0.0536,
         1.9703,
         0.1252
        ],
        [
         0.0882,
         1.9668,
         0.0662
        ],
        [
         0.128,
         1.9586,
         0.0112
        ],
        [
         0.1701,
         1.946,
         -0.0369
        ],
        [
         0.2117,
         1.9304,
         -0.0761
        ],
        [
         0.2506,
         1.914,
         -0.1056
        ],
        [
         0.2856,
         1.8989,
         -0.1259
        ],
        [
         0.3166,
         1.8863,
         -0.1382
        ],
        [
         0.3438,
         1.8771,
         -0.1437
        ],
        [
         0.3674,
         1.8712,
         -0.1435
        ],
        [
         0.3876,
         1.8686,
         -0.1385
        ],
        [
         0.4047,
         1.8691,
         -0.1289
        ],
        [
         0.4191,
         1.8728,
         -0.1143
        ],
        [
         0.4317,
         1.8792,
         -0.094
        ],
        [
         0.4433,
         1.8872,
         -0.0674
        ]
       ],
       "sL": [
        [
         -0.1915,
         1.4421,
         0.0595
        ],
        [
         -0.1915,
         1.4417,
         0.0624
        ],
        [
         -0.1917,
         1.4408,
         0.0641
        ],
        [
         -0.1921,
         1.4394,
         0.0646
        ],
        [
         -0.1927,
         1.4375,
         0.0639
        ],
        [
         -0.1935,
         1.4353,
         0.0619
        ],
        [
         -0.1945,
         1.4329,
         0.0585
        ],
        [
         -0.1956,
         1.4306,
         0.0539
        ],
        [
         -0.1966,
         1.4285,
         0.0482
        ],
        [
         -0.1976,
         1.4268,
         0.0417
        ],
        [
         -0.1984,
         1.4257,
         0.0347
        ],
        [
         -0.1991,
         1.4252,
         0.0275
        ],
        [
         -0.1996,
         1.4252,
         0.0205
        ],
        [
         -0.1999,
         1.4256,
         0.0136
        ],
        [
         -0.2,
         1.4262,
         0.0071
        ],
        [
         -0.1998,
         1.4268,
         0.0008
        ],
        [
         -0.1994,
         1.4274,
         -0.0054
        ],
        [
         -0.1988,
         1.4278,
         -0.0116
        ],
        [
         -0.1979,
         1.428,
         -0.0179
        ],
        [
         -0.1968,
         1.428,
         -0.0244
        ],
        [
         -0.1954,
         1.4278,
         -0.0311
        ],
        [
         -0.1939,
         1.4274,
         -0.0378
        ],
        [
         -0.1922,
         1.4269,
         -0.0446
        ],
        [
         -0.1905,
         1.4265,
         -0.0509
        ],
        [
         -0.1888,
         1.4262,
         -0.0567
        ],
        [
         -0.1874,
         1.4259,
         -0.0615
        ],
        [
         -0.1861,
         1.4259,
         -0.0651
        ],
        [
         -0.1853,
         1.426,
         -0.0674
        ],
        [
         -0.1848,
         1.4262,
         -0.0683
        ],
        [
         -0.1847,
         1.4265,
         -0.0679
        ],
        [
         -0.1849,
         1.4269,
         -0.0663
        ],
        [
         -0.1852,
         1.4273,
         -0.0637
        ],
        [
         -0.1857,
         1.4278,
         -0.0601
        ],
        [
         -0.1863,
         1.4282,
         -0.0556
        ],
        [
         -0.187,
         1.4287,
         -0.0504
        ],
        [
         -0.1877,
         1.4291,
         -0.0445
        ],
        [
         -0.1884,
         1.4296,
         -0.0379
        ],
        [
         -0.1892,
         1.4301,
         -0.0307
        ],
        [
         -0.19,
         1.4307,
         -0.0228
        ],
        [
         -0.1908,
         1.4314,
         -0.0143
        ],
        [
         -0.1915,
         1.4323,
         -0.0055
        ],
        [
         -0.1921,
         1.4334,
         0.0037
        ],
        [
         -0.1924,
         1.4347,
         0.0128
        ],
        [
         -0.1926,
         1.4361,
         0.0217
        ],
        [
         -0.1926,
         1.4377,
         0.0302
        ],
        [
         -0.1924,
         1.4391,
         0.0379
        ],
        [
         -0.1921,
         1.4404,
         0.0447
        ],
        [
         -0.1919,
         1.4413,
         0.0506
        ],
        [
         -0.1917,
         1.4419,
         0.0556
        ]
       ],
       "eL": [
        [
         -0.3763,
         1.3769,
         0.3312
        ],
        [
         -0.3815,
         1.3753,
         0.3302
        ],
        [
         -0.3861,
         1.3707,
         0.3278
        ],
        [
         -0.3901,
         1.3635,
         0.324
        ],
        [
         -0.3935,
         1.354,
         0.3187
        ],
        [
         -0.3963,
         1.3429,
         0.312
        ],
        [
         -0.3984,
         1.3308,
         0.3039
        ],
        [
         -0.3996,
         1.3181,
         0.2946
        ],
        [
         -0.4,
         1.3055,
         0.2843
        ],
        [
         -0.3992,
         1.2932,
         0.2734
        ],
        [
         -0.3972,
         1.2813,
         0.2624
        ],
        [
         -0.3935,
         1.2697,
         0.2517
        ],
        [
         -0.388,
         1.2585,
         0.2416
        ],
        [
         -0.3802,
         1.2473,
         0.2325
        ],
        [
         -0.3699,
         1.2361,
         0.2244
        ],
        [
         -0.3565,
         1.225,
         0.2174
        ],
        [
         -0.3401,
         1.2143,
         0.2115
        ],
        [
         -0.3206,
         1.2046,
         0.2065
        ],
        [
         -0.2984,
         1.1963,
         0.2022
        ],
        [
         -0.2745,
         1.1903,
         0.1985
        ],
        [
         -0.25,
         1.1868,
         0.1951
        ],
        [
         -0.2262,
         1.186,
         0.1922
        ],
        [
         -0.2044,
         1.1878,
         0.1897
        ],
        [
         -0.1857,
         1.1915,
         0.1878
        ],
        [
         -0.1709,
         1.1966,
         0.1867
        ],
        [
         -0.1603,
         1.2025,
         0.1866
        ],
        [
         -0.1539,
         1.2084,
         0.1877
        ],
        [
         -0.1517,
         1.2139,
         0.1898
        ],
        [
         -0.1533,
         1.2189,
         0.1929
        ],
        [
         -0.1582,
         1.223,
         0.1968
        ],
        [
         -0.166,
         1.2264,
         0.2014
        ],
        [
         -0.176,
         1.2293,
         0.2064
        ],
        [
         -0.1877,
         1.2321,
         0.2118
        ],
        [
         -0.2007,
         1.235,
         0.2177
        ],
        [
         -0.2145,
         1.2386,
         0.2241
        ],
        [
         -0.2287,
         1.2432,
         0.2311
        ],
        [
         -0.2431,
         1.2492,
         0.239
        ],
        [
         -0.2573,
         1.2568,
         0.2478
        ],
        [
         -0.2713,
         1.2661,
         0.2574
        ],
        [
         -0.2849,
         1.2769,
         0.2677
        ],
        [
         -0.2978,
         1.2892,
         0.2782
        ],
        [
         -0.3099,
         1.3025,
         0.2887
        ],
        [
         -0.3212,
         1.3163,
         0.2986
        ],
        [
         -0.3315,
         1.3299,
         0.3075
        ],
        [
         -0.3409,
         1.3429,
         0.3152
        ],
        [
         -0.3494,
         1.3544,
         0.3214
        ],
        [
         -0.3572,
         1.364,
         0.3261
        ],
        [
         -0.3642,
         1.3711,
         0.3292
        ],
        [
         -0.3705,
         1.3755,
         0.3309
        ]
       ],
       "wL": [
        [
         -0.1425,
         1.5217,
         0.3348
        ],
        [
         -0.1479,
         1.5203,
         0.3352
        ],
        [
         -0.153,
         1.5165,
         0.3354
        ],
        [
         -0.1579,
         1.5103,
         0.3355
        ],
        [
         -0.1625,
         1.5022,
         0.3354
        ],
        [
         -0.1667,
         1.4926,
         0.3349
        ],
        [
         -0.1705,
         1.4818,
         0.3339
        ],
        [
         -0.1737,
         1.4703,
         0.3322
        ],
        [
         -0.1759,
         1.4584,
         0.3298
        ],
        [
         -0.177,
         1.4461,
         0.3267
        ],
        [
         -0.1764,
         1.4336,
         0.3232
        ],
        [
         -0.1739,
         1.4207,
         0.3194
        ],
        [
         -0.1689,
         1.4073,
         0.3156
        ],
        [
         -0.1611,
         1.3933,
         0.3118
        ],
        [
         -0.1502,
         1.3786,
         0.3083
        ],
        [
         -0.1358,
         1.3637,
         0.305
        ],
        [
         -0.118,
         1.3489,
         0.302
        ],
        [
         -0.0969,
         1.3349,
         0.2992
        ],
        [
         -0.0732,
         1.3228,
         0.2965
        ],
        [
         -0.0478,
         1.3133,
         0.2938
        ],
        [
         -0.0222,
         1.3072,
         0.2911
        ],
        [
         0.0023,
         1.305,
         0.2884
        ],
        [
         0.0242,
         1.3065,
         0.2859
        ],
        [
         0.0425,
         1.3113,
         0.2837
        ],
        [
         0.0564,
         1.3187,
         0.282
        ],
        [
         0.0655,
         1.328,
         0.281
        ],
        [
         0.0699,
         1.3382,
         0.2808
        ],
        [
         0.0698,
         1.3487,
         0.2813
        ],
        [
         0.0659,
         1.3589,
         0.2823
        ],
        [
         0.0586,
         1.3682,
         0.2837
        ],
        [
         0.0486,
         1.3765,
         0.2853
        ],
        [
         0.0368,
         1.3838,
         0.2868
        ],
        [
         0.0238,
         1.3903,
         0.2884
        ],
        [
         0.0101,
         1.3962,
         0.2899
        ],
        [
         -0.0038,
         1.402,
         0.2915
        ],
        [
         -0.0175,
         1.4079,
         0.2935
        ],
        [
         -0.0307,
         1.4143,
         0.296
        ],
        [
         -0.0433,
         1.4216,
         0.2992
        ],
        [
         -0.0552,
         1.4298,
         0.3029
        ],
        [
         -0.0663,
         1.4391,
         0.3073
        ],
        [
         -0.0768,
         1.4494,
         0.312
        ],
        [
         -0.0865,
         1.4603,
         0.3167
        ],
        [
         -0.0954,
         1.4717,
         0.3211
        ],
        [
         -0.1036,
         1.4829,
         0.3251
        ],
        [
         -0.1112,
         1.4935,
         0.3283
        ],
        [
         -0.1183,
         1.503,
         0.3308
        ],
        [
         -0.1248,
         1.511,
         0.3325
        ],
        [
         -0.131,
         1.5169,
         0.3336
        ],
        [
         -0.1369,
         1.5206,
         0.3343
        ]
       ],
       "hL": [
        [
         -0.067,
         1.5433,
         0.3501
        ],
        [
         -0.0722,
         1.5411,
         0.3506
        ],
        [
         -0.0772,
         1.5367,
         0.351
        ],
        [
         -0.0821,
         1.5304,
         0.3513
        ],
        [
         -0.0867,
         1.5223,
         0.3514
        ],
        [
         -0.091,
         1.5129,
         0.351
        ],
        [
         -0.0949,
         1.5024,
         0.3502
        ],
        [
         -0.0982,
         1.4912,
         0.3487
        ],
        [
         -0.1007,
         1.4797,
         0.3465
        ],
        [
         -0.1019,
         1.468,
         0.3437
        ],
        [
         -0.1017,
         1.4562,
         0.3405
        ],
        [
         -0.0995,
         1.4444,
         0.337
        ],
        [
         -0.0951,
         1.4324,
         0.3335
        ],
        [
         -0.088,
         1.4201,
         0.3301
        ],
        [
         -0.078,
         1.4077,
         0.3269
        ],
        [
         -0.0648,
         1.3952,
         0.324
        ],
        [
         -0.0483,
         1.3832,
         0.3213
        ],
        [
         -0.0289,
         1.3722,
         0.3189
        ],
        [
         -0.007,
         1.363,
         0.3166
        ],
        [
         0.0164,
         1.3564,
         0.3143
        ],
        [
         0.0401,
         1.3529,
         0.312
        ],
        [
         0.0627,
         1.3529,
         0.3098
        ],
        [
         0.083,
         1.3562,
         0.3078
        ],
        [
         0.0998,
         1.3623,
         0.3062
        ],
        [
         0.1126,
         1.3707,
         0.3051
        ],
        [
         0.121,
         1.3805,
         0.3047
        ],
        [
         0.1249,
         1.391,
         0.305
        ],
        [
         0.1247,
         1.4015,
         0.3059
        ],
        [
         0.1207,
         1.4115,
         0.3073
        ],
        [
         0.1136,
         1.4206,
         0.3088
        ],
        [
         0.1039,
         1.4286,
         0.3103
        ],
        [
         0.0925,
         1.4357,
         0.3116
        ],
        [
         0.0799,
         1.4419,
         0.3126
        ],
        [
         0.0667,
         1.4476,
         0.3134
        ],
        [
         0.0535,
         1.453,
         0.3142
        ],
        [
         0.0407,
         1.4584,
         0.3152
        ],
        [
         0.0284,
         1.4642,
         0.3166
        ],
        [
         0.017,
         1.4704,
         0.3187
        ],
        [
         0.0065,
         1.4773,
         0.3215
        ],
        [
         -0.0031,
         1.4848,
         0.3249
        ],
        [
         -0.0118,
         1.4928,
         0.3288
        ],
        [
         -0.0197,
         1.5012,
         0.3329
        ],
        [
         -0.0268,
         1.5097,
         0.3369
        ],
        [
         -0.0334,
         1.518,
         0.3405
        ],
        [
         -0.0396,
         1.5256,
         0.3435
        ],
        [
         -0.0454,
         1.5323,
         0.3458
        ],
        [
         -0.051,
         1.5377,
         0.3475
        ],
        [
         -0.0564,
         1.5415,
         0.3487
        ],
        [
         -0.0618,
         1.5434,
         0.3495
        ]
       ]
      },
      "wrist": {
       "edge": [
        [
         0.5024,
         0.4992,
         0.706
        ],
        [
         0.4244,
         0.5006,
         0.7545
        ],
        [
         0.3382,
         0.5062,
         0.7933
        ],
        [
         0.238,
         0.5159,
         0.8229
        ],
        [
         0.1307,
         0.5284,
         0.8389
        ],
        [
         0.0235,
         0.5431,
         0.8393
        ],
        [
         -0.0813,
         0.5604,
         0.8242
        ],
        [
         -0.1812,
         0.5802,
         0.7941
        ],
        [
         -0.2741,
         0.6013,
         0.7505
        ],
        [
         -0.3616,
         0.6221,
         0.6944
        ],
        [
         -0.4442,
         0.6403,
         0.6267
        ],
        [
         -0.5188,
         0.652,
         0.5529
        ],
        [
         -0.5872,
         0.655,
         0.4755
        ],
        [
         -0.6512,
         0.6479,
         0.3952
        ],
        [
         -0.7108,
         0.631,
         0.3107
        ],
        [
         -0.7639,
         0.6065,
         0.2203
        ],
        [
         -0.8065,
         0.5783,
         0.1232
        ],
        [
         -0.8339,
         0.5515,
         0.0207
        ],
        [
         -0.8429,
         0.5314,
         -0.084
        ],
        [
         -0.8323,
         0.522,
         -0.1864
        ],
        [
         -0.8031,
         0.5245,
         -0.2826
        ],
        [
         -0.7584,
         0.5368,
         -0.3697
        ],
        [
         -0.7022,
         0.554,
         -0.4471
        ],
        [
         -0.6392,
         0.5698,
         -0.5166
        ],
        [
         -0.5714,
         0.5779,
         -0.5827
        ],
        [
         -0.4937,
         0.5745,
         -0.6528
        ],
        [
         -0.4125,
         0.555,
         -0.7223
        ],
        [
         -0.3249,
         0.5193,
         -0.7904
        ],
        [
         -0.2274,
         0.4708,
         -0.8524
        ],
        [
         -0.1188,
         0.4164,
         -0.9014
        ],
        [
         -0.0009,
         0.3656,
         -0.9308
        ],
        [
         0.1218,
         0.3287,
         -0.9365
        ],
        [
         0.2439,
         0.3138,
         -0.9176
        ],
        [
         0.3601,
         0.3247,
         -0.8746
        ],
        [
         0.4648,
         0.3602,
         -0.8088
        ],
        [
         0.5528,
         0.4141,
         -0.7231
        ],
        [
         0.6272,
         0.4784,
         -0.6147
        ],
        [
         0.6801,
         0.5413,
         -0.4944
        ],
        [
         0.7139,
         0.5941,
         -0.3707
        ],
        [
         0.7345,
         0.6311,
         -0.2495
        ],
        [
         0.7479,
         0.6503,
         -0.1333
        ],
        [
         0.7577,
         0.6523,
         -0.021
        ],
        [
         0.7635,
         0.6396,
         0.0894
        ],
        [
         0.762,
         0.6164,
         0.1986
        ],
        [
         0.7494,
         0.5876,
         0.3052
        ],
        [
         0.7235,
         0.5583,
         0.406
        ],
        [
         0.6842,
         0.533,
         0.4978
        ],
        [
         0.6331,
         0.5143,
         0.5785
        ],
        [
         0.5721,
         0.5032,
         0.6477
        ]
       ],
       "outward": [
        [
         0.8148,
         0,
         -0.5798
        ],
        [
         0.8716,
         0,
         -0.4902
        ],
        [
         0.9199,
         0,
         -0.3921
        ],
        [
         0.9606,
         0,
         -0.2778
        ],
        [
         0.9881,
         0,
         -0.154
        ],
        [
         0.9996,
         0,
         -0.0279
        ],
        [
         0.9952,
         0,
         0.0982
        ],
        [
         0.9749,
         0,
         0.2225
        ],
        [
         0.9393,
         0,
         0.3431
        ],
        [
         0.887,
         0,
         0.4618
        ],
        [
         0.8158,
         0,
         0.5783
        ],
        [
         0.7292,
         0,
         0.6843
        ],
        [
         0.6293,
         0,
         0.7771
        ],
        [
         0.5188,
         0,
         0.8549
        ],
        [
         0.4005,
         0,
         0.9163
        ],
        [
         0.2771,
         0,
         0.9608
        ],
        [
         0.151,
         0,
         0.9885
        ],
        [
         0.0248,
         0,
         0.9997
        ],
        [
         -0.0991,
         0,
         0.9951
        ],
        [
         -0.2186,
         0,
         0.9758
        ],
        [
         -0.3319,
         0,
         0.9433
        ],
        [
         -0.4382,
         0,
         0.8989
        ],
        [
         -0.5371,
         0,
         0.8435
        ],
        [
         -0.6286,
         0,
         0.7777
        ],
        [
         -0.714,
         0,
         0.7002
        ],
        [
         -0.7976,
         0,
         0.6032
        ],
        [
         -0.8684,
         0,
         0.4959
        ],
        [
         -0.9249,
         0,
         0.3802
        ],
        [
         -0.9662,
         0,
         0.2577
        ],
        [
         -0.9914,
         0,
         0.1306
        ],
        [
         -1,
         0,
         0.001
        ],
        [
         -0.9917,
         0,
         -0.1289
        ],
        [
         -0.9664,
         0,
         -0.2569
        ],
        [
         -0.9247,
         0,
         -0.3808
        ],
        [
         -0.867,
         0,
         -0.4982
        ],
        [
         -0.7945,
         0,
         -0.6073
        ],
        [
         -0.6999,
         0,
         -0.7142
        ],
        [
         -0.588,
         0,
         -0.8088
        ],
        [
         -0.4608,
         0,
         -0.8875
        ],
        [
         -0.3216,
         0,
         -0.9469
        ],
        [
         -0.1754,
         0,
         -0.9845
        ],
        [
         -0.0277,
         0,
         -0.9996
        ],
        [
         0.1163,
         0,
         -0.9932
        ],
        [
         0.2522,
         0,
         -0.9677
        ],
        [
         0.3772,
         0,
         -0.9261
        ],
        [
         0.4894,
         0,
         -0.872
        ],
        [
         0.5884,
         0,
         -0.8086
        ],
        [
         0.6746,
         0,
         -0.7382
        ],
        [
         0.7495,
         0,
         -0.662
        ]
       ]
      }
     }
    },
    {
     "label": {
      "en": "Backhand",
      "de": "Rückhand"
     },
     "demo": {
      "kind": "recorded",
      "hand": "R",
      "speed": 0.528,
      "source": "Michael's own clips (15 Dec 2026: front, side and wrist close-up), cleaned by the body solver; wrist does his 'lazy 8' (estimated angles)",
      "data": {
       "sR": [
        [
         0.1958,
         1.4603,
         -0.0109
        ],
        [
         0.1957,
         1.4645,
         -0.004
        ],
        [
         0.1954,
         1.4692,
         0.0029
        ],
        [
         0.1949,
         1.4741,
         0.0097
        ],
        [
         0.1943,
         1.479,
         0.0163
        ],
        [
         0.1935,
         1.4838,
         0.0228
        ],
        [
         0.1928,
         1.4882,
         0.0293
        ],
        [
         0.1921,
         1.4921,
         0.0359
        ],
        [
         0.1916,
         1.4954,
         0.0427
        ],
        [
         0.1912,
         1.4981,
         0.0496
        ],
        [
         0.1909,
         1.5002,
         0.0568
        ],
        [
         0.1906,
         1.5018,
         0.0641
        ],
        [
         0.1902,
         1.5028,
         0.0713
        ],
        [
         0.1894,
         1.5036,
         0.0782
        ],
        [
         0.1881,
         1.5041,
         0.0847
        ],
        [
         0.1863,
         1.5045,
         0.0904
        ],
        [
         0.184,
         1.5051,
         0.0954
        ],
        [
         0.1814,
         1.5058,
         0.0994
        ],
        [
         0.1788,
         1.5068,
         0.1026
        ],
        [
         0.1761,
         1.5082,
         0.105
        ],
        [
         0.1737,
         1.5097,
         0.1067
        ],
        [
         0.1716,
         1.5115,
         0.1079
        ],
        [
         0.17,
         1.5134,
         0.1087
        ],
        [
         0.1688,
         1.5152,
         0.1092
        ],
        [
         0.1681,
         1.5169,
         0.1096
        ],
        [
         0.168,
         1.5183,
         0.1099
        ],
        [
         0.1684,
         1.5192,
         0.1102
        ],
        [
         0.1694,
         1.5196,
         0.1104
        ],
        [
         0.1711,
         1.5194,
         0.1104
        ],
        [
         0.1733,
         1.5185,
         0.11
        ],
        [
         0.1762,
         1.517,
         0.1092
        ],
        [
         0.1796,
         1.515,
         0.1077
        ],
        [
         0.1835,
         1.5127,
         0.1052
        ],
        [
         0.1878,
         1.5102,
         0.1018
        ],
        [
         0.1923,
         1.5077,
         0.0972
        ],
        [
         0.1969,
         1.5052,
         0.0915
        ],
        [
         0.2014,
         1.503,
         0.0846
        ],
        [
         0.2056,
         1.5008,
         0.0766
        ],
        [
         0.2094,
         1.4988,
         0.0676
        ],
        [
         0.2127,
         1.4968,
         0.0576
        ],
        [
         0.2152,
         1.4947,
         0.047
        ],
        [
         0.2168,
         1.4923,
         0.0357
        ],
        [
         0.2176,
         1.4896,
         0.0242
        ],
        [
         0.2174,
         1.4865,
         0.0127
        ],
        [
         0.2162,
         1.483,
         0.0015
        ],
        [
         0.2143,
         1.479,
         -0.009
        ],
        [
         0.2117,
         1.4748,
         -0.0184
        ],
        [
         0.2088,
         1.4704,
         -0.0264
        ],
        [
         0.2057,
         1.4661,
         -0.0327
        ],
        [
         0.2028,
         1.462,
         -0.037
        ],
        [
         0.2002,
         1.4583,
         -0.0393
        ],
        [
         0.1982,
         1.4554,
         -0.0396
        ],
        [
         0.1968,
         1.4535,
         -0.038
        ],
        [
         0.196,
         1.4526,
         -0.0347
        ],
        [
         0.1957,
         1.4528,
         -0.03
        ],
        [
         0.1956,
         1.4543,
         -0.0242
        ],
        [
         0.1957,
         1.4568,
         -0.0178
        ]
       ],
       "eR": [
        [
         0.4127,
         1.6424,
         0.168
        ],
        [
         0.414,
         1.6627,
         0.1549
        ],
        [
         0.4099,
         1.6865,
         0.1406
        ],
        [
         0.4001,
         1.7122,
         0.1256
        ],
        [
         0.3846,
         1.7381,
         0.1105
        ],
        [
         0.3644,
         1.7623,
         0.0967
        ],
        [
         0.3408,
         1.7835,
         0.0853
        ],
        [
         0.3156,
         1.8007,
         0.0775
        ],
        [
         0.2902,
         1.814,
         0.0741
        ],
        [
         0.2658,
         1.8237,
         0.0754
        ],
        [
         0.2427,
         1.8303,
         0.0813
        ],
        [
         0.221,
         1.8343,
         0.0915
        ],
        [
         0.2001,
         1.8359,
         0.1057
        ],
        [
         0.1795,
         1.8354,
         0.123
        ],
        [
         0.1586,
         1.8327,
         0.1428
        ],
        [
         0.1369,
         1.8276,
         0.1641
        ],
        [
         0.1146,
         1.82,
         0.186
        ],
        [
         0.0919,
         1.8101,
         0.2073
        ],
        [
         0.0695,
         1.7982,
         0.2267
        ],
        [
         0.048,
         1.785,
         0.2435
        ],
        [
         0.0284,
         1.7715,
         0.257
        ],
        [
         0.0113,
         1.7588,
         0.2671
        ],
        [
         -0.0029,
         1.7477,
         0.2743
        ],
        [
         -0.0139,
         1.7388,
         0.2791
        ],
        [
         -0.0216,
         1.7324,
         0.2822
        ],
        [
         -0.0261,
         1.7284,
         0.2843
        ],
        [
         -0.0273,
         1.7265,
         0.2862
        ],
        [
         -0.0252,
         1.7264,
         0.2881
        ],
        [
         -0.0199,
         1.7276,
         0.2904
        ],
        [
         -0.0115,
         1.7296,
         0.2931
        ],
        [
         -0.0001,
         1.732,
         0.2961
        ],
        [
         0.0138,
         1.7342,
         0.2993
        ],
        [
         0.0299,
         1.7359,
         0.3022
        ],
        [
         0.0473,
         1.7369,
         0.3045
        ],
        [
         0.0652,
         1.7368,
         0.306
        ],
        [
         0.0828,
         1.7356,
         0.3063
        ],
        [
         0.0994,
         1.7334,
         0.3053
        ],
        [
         0.1144,
         1.7302,
         0.3031
        ],
        [
         0.1275,
         1.7261,
         0.2996
        ],
        [
         0.1389,
         1.7213,
         0.2951
        ],
        [
         0.1489,
         1.7157,
         0.2898
        ],
        [
         0.158,
         1.7094,
         0.284
        ],
        [
         0.1668,
         1.7023,
         0.278
        ],
        [
         0.1762,
         1.6944,
         0.2721
        ],
        [
         0.1868,
         1.6858,
         0.2665
        ],
        [
         0.1994,
         1.6763,
         0.2613
        ],
        [
         0.2144,
         1.6661,
         0.2565
        ],
        [
         0.2321,
         1.6554,
         0.2519
        ],
        [
         0.2523,
         1.6443,
         0.2471
        ],
        [
         0.2744,
         1.6334,
         0.2417
        ],
        [
         0.2977,
         1.6233,
         0.2355
        ],
        [
         0.3211,
         1.6149,
         0.2282
        ],
        [
         0.3434,
         1.6091,
         0.2199
        ],
        [
         0.3638,
         1.6068,
         0.2109
        ],
        [
         0.3815,
         1.6085,
         0.2012
        ],
        [
         0.3959,
         1.615,
         0.191
        ],
        [
         0.4064,
         1.6263,
         0.1799
        ]
       ],
       "wR": [
        [
         0.2739,
         1.8735,
         0.1137
        ],
        [
         0.263,
         1.8835,
         0.0911
        ],
        [
         0.2479,
         1.8963,
         0.0674
        ],
        [
         0.2287,
         1.9109,
         0.043
        ],
        [
         0.2061,
         1.926,
         0.0187
        ],
        [
         0.1807,
         1.9406,
         -0.004
        ],
        [
         0.1539,
         1.9535,
         -0.0234
        ],
        [
         0.127,
         1.9642,
         -0.0381
        ],
        [
         0.1011,
         1.9729,
         -0.0468
        ],
        [
         0.0766,
         1.9799,
         -0.0489
        ],
        [
         0.0536,
         1.9855,
         -0.0443
        ],
        [
         0.0316,
         1.99,
         -0.0329
        ],
        [
         0.0098,
         1.9934,
         -0.0152
        ],
        [
         -0.0124,
         1.9957,
         0.0085
        ],
        [
         -0.0354,
         1.9967,
         0.0374
        ],
        [
         -0.0595,
         1.9958,
         0.0708
        ],
        [
         -0.0844,
         1.9929,
         0.1079
        ],
        [
         -0.1093,
         1.9877,
         0.1473
        ],
        [
         -0.133,
         1.9802,
         0.1878
        ],
        [
         -0.1541,
         1.9708,
         0.2279
        ],
        [
         -0.1714,
         1.9603,
         0.2665
        ],
        [
         -0.1839,
         1.9493,
         0.3023
        ],
        [
         -0.1914,
         1.9387,
         0.3345
        ],
        [
         -0.194,
         1.9291,
         0.3627
        ],
        [
         -0.1922,
         1.9211,
         0.3868
        ],
        [
         -0.1867,
         1.9148,
         0.4071
        ],
        [
         -0.1783,
         1.9103,
         0.4241
        ],
        [
         -0.1675,
         1.9074,
         0.4385
        ],
        [
         -0.1546,
         1.9057,
         0.4508
        ],
        [
         -0.1401,
         1.9049,
         0.4615
        ],
        [
         -0.1239,
         1.9044,
         0.471
        ],
        [
         -0.1063,
         1.9038,
         0.4793
        ],
        [
         -0.0876,
         1.9028,
         0.4865
        ],
        [
         -0.0681,
         1.9013,
         0.4924
        ],
        [
         -0.0484,
         1.8992,
         0.4966
        ],
        [
         -0.0289,
         1.8968,
         0.4991
        ],
        [
         -0.01,
         1.8945,
         0.4995
        ],
        [
         0.0079,
         1.8927,
         0.4978
        ],
        [
         0.0248,
         1.8919,
         0.4936
        ],
        [
         0.0408,
         1.8923,
         0.4868
        ],
        [
         0.0561,
         1.8943,
         0.4773
        ],
        [
         0.0712,
         1.8975,
         0.4649
        ],
        [
         0.0866,
         1.9017,
         0.4495
        ],
        [
         0.1026,
         1.9062,
         0.4313
        ],
        [
         0.1194,
         1.9101,
         0.4106
        ],
        [
         0.1373,
         1.9124,
         0.3879
        ],
        [
         0.1561,
         1.9125,
         0.3639
        ],
        [
         0.1758,
         1.91,
         0.3393
        ],
        [
         0.1959,
         1.9048,
         0.3147
        ],
        [
         0.2158,
         1.8976,
         0.2904
        ],
        [
         0.2346,
         1.8891,
         0.2666
        ],
        [
         0.2513,
         1.8805,
         0.2433
        ],
        [
         0.265,
         1.8727,
         0.2207
        ],
        [
         0.2752,
         1.8668,
         0.1988
        ],
        [
         0.2812,
         1.8635,
         0.1774
        ],
        [
         0.2831,
         1.8634,
         0.1564
        ],
        [
         0.2806,
         1.8667,
         0.1353
        ]
       ],
       "hR": [
        [
         0.2219,
         1.9309,
         0.0937
        ],
        [
         0.2071,
         1.931,
         0.0591
        ],
        [
         0.1912,
         1.9325,
         0.024
        ],
        [
         0.1745,
         1.9355,
         -0.0104
        ],
        [
         0.1568,
         1.9397,
         -0.0428
        ],
        [
         0.138,
         1.9448,
         -0.0715
        ],
        [
         0.1183,
         1.9503,
         -0.0949
        ],
        [
         0.0978,
         1.9559,
         -0.1121
        ],
        [
         0.077,
         1.9618,
         -0.1223
        ],
        [
         0.056,
         1.9686,
         -0.1254
        ],
        [
         0.0349,
         1.9768,
         -0.1216
        ],
        [
         0.0132,
         1.9869,
         -0.1107
        ],
        [
         -0.0095,
         1.9989,
         -0.0926
        ],
        [
         -0.0337,
         2.0123,
         -0.0668
        ],
        [
         -0.0594,
         2.0263,
         -0.033
        ],
        [
         -0.0863,
         2.0389,
         0.0089
        ],
        [
         -0.1134,
         2.0482,
         0.0578
        ],
        [
         -0.1395,
         2.0527,
         0.1117
        ],
        [
         -0.1631,
         2.0516,
         0.1678
        ],
        [
         -0.1831,
         2.0452,
         0.2232
        ],
        [
         -0.1986,
         2.0349,
         0.2755
        ],
        [
         -0.2095,
         2.0222,
         0.323
        ],
        [
         -0.2156,
         2.0088,
         0.3645
        ],
        [
         -0.2176,
         1.9961,
         0.3996
        ],
        [
         -0.2162,
         1.9853,
         0.428
        ],
        [
         -0.2123,
         1.9771,
         0.4503
        ],
        [
         -0.2067,
         1.9715,
         0.4671
        ],
        [
         -0.1999,
         1.9681,
         0.4793
        ],
        [
         -0.1922,
         1.9659,
         0.4878
        ],
        [
         -0.1838,
         1.9638,
         0.4933
        ],
        [
         -0.1742,
         1.9609,
         0.4968
        ],
        [
         -0.1633,
         1.9564,
         0.4989
        ],
        [
         -0.1506,
         1.9503,
         0.5001
        ],
        [
         -0.1361,
         1.9427,
         0.5005
        ],
        [
         -0.12,
         1.9346,
         0.5005
        ],
        [
         -0.103,
         1.9268,
         0.4998
        ],
        [
         -0.0857,
         1.9202,
         0.4987
        ],
        [
         -0.0687,
         1.9155,
         0.497
        ],
        [
         -0.0523,
         1.9133,
         0.4948
        ],
        [
         -0.0361,
         1.9138,
         0.4921
        ],
        [
         -0.0197,
         1.9171,
         0.4886
        ],
        [
         -0.0021,
         1.9231,
         0.4839
        ],
        [
         0.0175,
         1.9313,
         0.4771
        ],
        [
         0.04,
         1.9406,
         0.4673
        ],
        [
         0.0651,
         1.9498,
         0.4539
        ],
        [
         0.0923,
         1.9574,
         0.4364
        ],
        [
         0.1203,
         1.9622,
         0.4154
        ],
        [
         0.1479,
         1.9638,
         0.3915
        ],
        [
         0.174,
         1.9624,
         0.3657
        ],
        [
         0.1976,
         1.9589,
         0.3386
        ],
        [
         0.2179,
         1.954,
         0.3104
        ],
        [
         0.234,
         1.9487,
         0.2814
        ],
        [
         0.245,
         1.9436,
         0.2518
        ],
        [
         0.2504,
         1.9393,
         0.2217
        ],
        [
         0.25,
         1.9359,
         0.1911
        ],
        [
         0.2445,
         1.9334,
         0.1597
        ],
        [
         0.2347,
         1.9317,
         0.1273
        ]
       ],
       "sL": [
        [
         -0.1803,
         1.4518,
         0.0427
        ],
        [
         -0.1818,
         1.4495,
         0.0373
        ],
        [
         -0.1829,
         1.4469,
         0.0317
        ],
        [
         -0.1835,
         1.4441,
         0.0261
        ],
        [
         -0.1838,
         1.4412,
         0.0205
        ],
        [
         -0.1837,
         1.4385,
         0.0149
        ],
        [
         -0.183,
         1.4358,
         0.009
        ],
        [
         -0.1818,
         1.4334,
         0.0028
        ],
        [
         -0.1801,
         1.4312,
         -0.0037
        ],
        [
         -0.1776,
         1.4292,
         -0.0107
        ],
        [
         -0.1745,
         1.4276,
         -0.0181
        ],
        [
         -0.1707,
         1.4261,
         -0.0258
        ],
        [
         -0.1666,
         1.4248,
         -0.0337
        ],
        [
         -0.1623,
         1.4235,
         -0.0415
        ],
        [
         -0.1581,
         1.4222,
         -0.049
        ],
        [
         -0.1542,
         1.4207,
         -0.056
        ],
        [
         -0.1508,
         1.419,
         -0.0624
        ],
        [
         -0.148,
         1.4171,
         -0.068
        ],
        [
         -0.1456,
         1.415,
         -0.0728
        ],
        [
         -0.1435,
         1.4128,
         -0.077
        ],
        [
         -0.1417,
         1.4105,
         -0.0806
        ],
        [
         -0.1399,
         1.4083,
         -0.0837
        ],
        [
         -0.138,
         1.4064,
         -0.0865
        ],
        [
         -0.1361,
         1.4048,
         -0.089
        ],
        [
         -0.1339,
         1.4038,
         -0.0913
        ],
        [
         -0.1316,
         1.4033,
         -0.0936
        ],
        [
         -0.1293,
         1.4036,
         -0.0957
        ],
        [
         -0.1271,
         1.4047,
         -0.0977
        ],
        [
         -0.125,
         1.4065,
         -0.0993
        ],
        [
         -0.1234,
         1.4089,
         -0.1006
        ],
        [
         -0.1223,
         1.4119,
         -0.1012
        ],
        [
         -0.122,
         1.4152,
         -0.1009
        ],
        [
         -0.1225,
         1.4186,
         -0.0996
        ],
        [
         -0.1238,
         1.4218,
         -0.097
        ],
        [
         -0.126,
         1.4248,
         -0.0932
        ],
        [
         -0.1289,
         1.4272,
         -0.088
        ],
        [
         -0.1324,
         1.4292,
         -0.0814
        ],
        [
         -0.1364,
         1.4306,
         -0.0734
        ],
        [
         -0.1405,
         1.4316,
         -0.0643
        ],
        [
         -0.1448,
         1.4322,
         -0.054
        ],
        [
         -0.1488,
         1.4325,
         -0.0428
        ],
        [
         -0.1525,
         1.4328,
         -0.0308
        ],
        [
         -0.1558,
         1.4331,
         -0.0183
        ],
        [
         -0.1585,
         1.4338,
         -0.0056
        ],
        [
         -0.1606,
         1.4348,
         0.0069
        ],
        [
         -0.1622,
         1.4363,
         0.0189
        ],
        [
         -0.1634,
         1.4383,
         0.0299
        ],
        [
         -0.1643,
         1.4408,
         0.0396
        ],
        [
         -0.165,
         1.4436,
         0.0476
        ],
        [
         -0.1659,
         1.4465,
         0.0539
        ],
        [
         -0.167,
         1.4493,
         0.0581
        ],
        [
         -0.1684,
         1.4518,
         0.0603
        ],
        [
         -0.1701,
         1.4537,
         0.0607
        ],
        [
         -0.1721,
         1.4549,
         0.0593
        ],
        [
         -0.1743,
         1.4553,
         0.0565
        ],
        [
         -0.1765,
         1.4548,
         0.0526
        ],
        [
         -0.1785,
         1.4536,
         0.0479
        ]
       ],
       "eL": [
        [
         -0.4384,
         1.5635,
         0.2248
        ],
        [
         -0.4402,
         1.5612,
         0.2189
        ],
        [
         -0.4425,
         1.5546,
         0.214
        ],
        [
         -0.4449,
         1.5441,
         0.2102
        ],
        [
         -0.447,
         1.5301,
         0.2078
        ],
        [
         -0.4481,
         1.5132,
         0.2064
        ],
        [
         -0.4476,
         1.494,
         0.2061
        ],
        [
         -0.445,
         1.4731,
         0.2063
        ],
        [
         -0.4398,
         1.451,
         0.2069
        ],
        [
         -0.432,
         1.4283,
         0.2073
        ],
        [
         -0.4214,
         1.4055,
         0.2072
        ],
        [
         -0.4083,
         1.383,
         0.2064
        ],
        [
         -0.3934,
         1.3612,
         0.2045
        ],
        [
         -0.3774,
         1.3405,
         0.2015
        ],
        [
         -0.3613,
         1.3211,
         0.1974
        ],
        [
         -0.3461,
         1.3035,
         0.1923
        ],
        [
         -0.3326,
         1.2877,
         0.1865
        ],
        [
         -0.3216,
         1.2739,
         0.1802
        ],
        [
         -0.3133,
         1.2623,
         0.1737
        ],
        [
         -0.3077,
         1.2528,
         0.1673
        ],
        [
         -0.3045,
         1.2455,
         0.1612
        ],
        [
         -0.3033,
         1.2402,
         0.1556
        ],
        [
         -0.3033,
         1.237,
         0.1506
        ],
        [
         -0.3039,
         1.2356,
         0.1465
        ],
        [
         -0.3043,
         1.2357,
         0.1431
        ],
        [
         -0.3039,
         1.237,
         0.1407
        ],
        [
         -0.3025,
         1.2391,
         0.1392
        ],
        [
         -0.2998,
         1.2417,
         0.1387
        ],
        [
         -0.2958,
         1.2444,
         0.139
        ],
        [
         -0.2909,
         1.2468,
         0.14
        ],
        [
         -0.2854,
         1.2488,
         0.1418
        ],
        [
         -0.28,
         1.25,
         0.144
        ],
        [
         -0.2752,
         1.2503,
         0.1466
        ],
        [
         -0.2718,
         1.2499,
         0.1495
        ],
        [
         -0.2706,
         1.2488,
         0.1524
        ],
        [
         -0.2721,
         1.2473,
         0.1556
        ],
        [
         -0.2768,
         1.2459,
         0.159
        ],
        [
         -0.2849,
         1.2451,
         0.1626
        ],
        [
         -0.2961,
         1.2455,
         0.1668
        ],
        [
         -0.3101,
         1.2479,
         0.1717
        ],
        [
         -0.3262,
         1.2526,
         0.1773
        ],
        [
         -0.3434,
         1.2603,
         0.1838
        ],
        [
         -0.361,
         1.2711,
         0.1912
        ],
        [
         -0.3779,
         1.2853,
         0.1995
        ],
        [
         -0.3935,
         1.3027,
         0.2083
        ],
        [
         -0.4071,
         1.3231,
         0.2175
        ],
        [
         -0.4184,
         1.3462,
         0.2266
        ],
        [
         -0.4273,
         1.3715,
         0.235
        ],
        [
         -0.4339,
         1.3984,
         0.2423
        ],
        [
         -0.4381,
         1.426,
         0.248
        ],
        [
         -0.4404,
         1.4535,
         0.2516
        ],
        [
         -0.441,
         1.4798,
         0.2529
        ],
        [
         -0.4405,
         1.5039,
         0.2519
        ],
        [
         -0.4395,
         1.5247,
         0.2488
        ],
        [
         -0.4383,
         1.5415,
         0.2439
        ],
        [
         -0.4375,
         1.5536,
         0.2379
        ],
        [
         -0.4375,
         1.561,
         0.2313
        ]
       ],
       "wL": [
        [
         -0.358,
         1.8046,
         0.3297
        ],
        [
         -0.3542,
         1.7997,
         0.3256
        ],
        [
         -0.3488,
         1.7894,
         0.3223
        ],
        [
         -0.3416,
         1.7743,
         0.3196
        ],
        [
         -0.3325,
         1.7547,
         0.3176
        ],
        [
         -0.3216,
         1.7314,
         0.316
        ],
        [
         -0.3093,
         1.7054,
         0.3147
        ],
        [
         -0.2958,
         1.6777,
         0.3136
        ],
        [
         -0.2814,
         1.6494,
         0.3126
        ],
        [
         -0.2665,
         1.6216,
         0.3116
        ],
        [
         -0.2512,
         1.5953,
         0.3104
        ],
        [
         -0.2359,
         1.571,
         0.3091
        ],
        [
         -0.2212,
         1.5493,
         0.3075
        ],
        [
         -0.2078,
         1.5303,
         0.3056
        ],
        [
         -0.1963,
         1.514,
         0.3033
        ],
        [
         -0.1875,
         1.5003,
         0.3008
        ],
        [
         -0.1818,
         1.4889,
         0.2979
        ],
        [
         -0.1793,
         1.4794,
         0.295
        ],
        [
         -0.1797,
         1.4715,
         0.292
        ],
        [
         -0.1825,
         1.4652,
         0.2892
        ],
        [
         -0.1869,
         1.4601,
         0.2867
        ],
        [
         -0.192,
         1.4562,
         0.2845
        ],
        [
         -0.1968,
         1.4534,
         0.2828
        ],
        [
         -0.2006,
         1.4517,
         0.2817
        ],
        [
         -0.2028,
         1.4509,
         0.2811
        ],
        [
         -0.203,
         1.4508,
         0.2811
        ],
        [
         -0.2012,
         1.4514,
         0.2818
        ],
        [
         -0.1976,
         1.4524,
         0.2829
        ],
        [
         -0.1926,
         1.4536,
         0.2846
        ],
        [
         -0.1868,
         1.455,
         0.2866
        ],
        [
         -0.181,
         1.4563,
         0.2888
        ],
        [
         -0.1757,
         1.4576,
         0.2912
        ],
        [
         -0.1718,
         1.4586,
         0.2935
        ],
        [
         -0.1698,
         1.4593,
         0.2957
        ],
        [
         -0.1704,
         1.4598,
         0.2976
        ],
        [
         -0.1739,
         1.4603,
         0.2992
        ],
        [
         -0.1805,
         1.461,
         0.3006
        ],
        [
         -0.1901,
         1.4625,
         0.3019
        ],
        [
         -0.2024,
         1.4652,
         0.3033
        ],
        [
         -0.2167,
         1.4696,
         0.3048
        ],
        [
         -0.2325,
         1.4764,
         0.3068
        ],
        [
         -0.2489,
         1.486,
         0.3093
        ],
        [
         -0.2652,
         1.4986,
         0.3125
        ],
        [
         -0.2806,
         1.5144,
         0.3164
        ],
        [
         -0.2948,
         1.5333,
         0.321
        ],
        [
         -0.3076,
         1.5553,
         0.3261
        ],
        [
         -0.3188,
         1.5801,
         0.3314
        ],
        [
         -0.3285,
         1.6071,
         0.3367
        ],
        [
         -0.3369,
         1.6358,
         0.3415
        ],
        [
         -0.3439,
         1.6653,
         0.3454
        ],
        [
         -0.3496,
         1.6946,
         0.348
        ],
        [
         -0.3542,
         1.7224,
         0.3491
        ],
        [
         -0.3576,
         1.7476,
         0.3486
        ],
        [
         -0.3599,
         1.7691,
         0.3465
        ],
        [
         -0.3611,
         1.7861,
         0.3431
        ],
        [
         -0.3612,
         1.7978,
         0.3388
        ],
        [
         -0.3602,
         1.804,
         0.3342
        ]
       ],
       "hL": [
        [
         -0.3177,
         1.8703,
         0.3511
        ],
        [
         -0.3087,
         1.8611,
         0.3493
        ],
        [
         -0.2979,
         1.8455,
         0.3479
        ],
        [
         -0.2854,
         1.8243,
         0.3468
        ],
        [
         -0.2716,
         1.7983,
         0.3458
        ],
        [
         -0.2569,
         1.7687,
         0.3446
        ],
        [
         -0.2415,
         1.737,
         0.3432
        ],
        [
         -0.2258,
         1.7046,
         0.3416
        ],
        [
         -0.21,
         1.673,
         0.3398
        ],
        [
         -0.1941,
         1.6433,
         0.3379
        ],
        [
         -0.1783,
         1.6164,
         0.3359
        ],
        [
         -0.1631,
         1.5931,
         0.3338
        ],
        [
         -0.1489,
         1.5736,
         0.3317
        ],
        [
         -0.1366,
         1.5579,
         0.3294
        ],
        [
         -0.1268,
         1.5456,
         0.327
        ],
        [
         -0.1202,
         1.5364,
         0.3244
        ],
        [
         -0.1171,
         1.5294,
         0.3218
        ],
        [
         -0.1174,
         1.5239,
         0.3192
        ],
        [
         -0.1207,
         1.5195,
         0.3167
        ],
        [
         -0.126,
         1.5158,
         0.3144
        ],
        [
         -0.1323,
         1.5125,
         0.3125
        ],
        [
         -0.1388,
         1.5097,
         0.3109
        ],
        [
         -0.1443,
         1.5073,
         0.3097
        ],
        [
         -0.1481,
         1.5054,
         0.3091
        ],
        [
         -0.1497,
         1.5038,
         0.3089
        ],
        [
         -0.1488,
         1.5026,
         0.3091
        ],
        [
         -0.1457,
         1.5016,
         0.3098
        ],
        [
         -0.1405,
         1.5009,
         0.3109
        ],
        [
         -0.134,
         1.5004,
         0.3123
        ],
        [
         -0.1268,
         1.5001,
         0.3141
        ],
        [
         -0.1197,
         1.5001,
         0.316
        ],
        [
         -0.1136,
         1.5002,
         0.3182
        ],
        [
         -0.1091,
         1.5004,
         0.3204
        ],
        [
         -0.107,
         1.5008,
         0.3226
        ],
        [
         -0.1077,
         1.5014,
         0.3247
        ],
        [
         -0.1116,
         1.5024,
         0.3265
        ],
        [
         -0.119,
         1.504,
         0.3283
        ],
        [
         -0.1295,
         1.5066,
         0.3299
        ],
        [
         -0.143,
         1.5108,
         0.3315
        ],
        [
         -0.1589,
         1.5171,
         0.3331
        ],
        [
         -0.1764,
         1.5259,
         0.335
        ],
        [
         -0.1947,
         1.5379,
         0.3371
        ],
        [
         -0.2132,
         1.5531,
         0.3396
        ],
        [
         -0.2313,
         1.5717,
         0.3424
        ],
        [
         -0.2484,
         1.5937,
         0.3455
        ],
        [
         -0.2644,
         1.6187,
         0.3489
        ],
        [
         -0.279,
         1.6462,
         0.3523
        ],
        [
         -0.2921,
         1.6758,
         0.3557
        ],
        [
         -0.3036,
         1.7065,
         0.3586
        ],
        [
         -0.3134,
         1.7376,
         0.361
        ],
        [
         -0.3212,
         1.7679,
         0.3626
        ],
        [
         -0.327,
         1.7963,
         0.3631
        ],
        [
         -0.3308,
         1.8217,
         0.3626
        ],
        [
         -0.3324,
         1.8429,
         0.361
        ],
        [
         -0.3319,
         1.8589,
         0.3588
        ],
        [
         -0.3293,
         1.8691,
         0.3561
        ],
        [
         -0.3245,
         1.873,
         0.3535
        ]
       ]
      },
      "wrist": {
       "edge": [
        [
         0.3111,
         0.7364,
         -0.6007
        ],
        [
         0.2224,
         0.7682,
         -0.6004
        ],
        [
         0.1413,
         0.7887,
         -0.5983
        ],
        [
         0.0661,
         0.7986,
         -0.5982
        ],
        [
         -0.0061,
         0.7989,
         -0.6014
        ],
        [
         -0.0783,
         0.791,
         -0.6068
        ],
        [
         -0.1524,
         0.7765,
         -0.6114
        ],
        [
         -0.2291,
         0.7569,
         -0.6121
        ],
        [
         -0.3074,
         0.7338,
         -0.6059
        ],
        [
         -0.3858,
         0.7084,
         -0.5911
        ],
        [
         -0.4628,
         0.6814,
         -0.567
        ],
        [
         -0.5367,
         0.6532,
         -0.5341
        ],
        [
         -0.6065,
         0.6238,
         -0.4929
        ],
        [
         -0.6715,
         0.5932,
         -0.4441
        ],
        [
         -0.7308,
         0.5618,
         -0.3878
        ],
        [
         -0.7832,
         0.5308,
         -0.3238
        ],
        [
         -0.8273,
         0.5022,
         -0.2517
        ],
        [
         -0.8608,
         0.479,
         -0.1718
        ],
        [
         -0.8816,
         0.4643,
         -0.0849
        ],
        [
         -0.8871,
         0.4615,
         0.0086
        ],
        [
         -0.8748,
         0.4727,
         0.1062
        ],
        [
         -0.844,
         0.4978,
         0.1996
        ],
        [
         -0.795,
         0.5356,
         0.2847
        ],
        [
         -0.7296,
         0.5829,
         0.3577
        ],
        [
         -0.6514,
         0.6348,
         0.4156
        ],
        [
         -0.5654,
         0.6863,
         0.4575
        ],
        [
         -0.4759,
         0.733,
         0.4861
        ],
        [
         -0.3877,
         0.7715,
         0.5045
        ],
        [
         -0.3059,
         0.7997,
         0.5167
        ],
        [
         -0.2318,
         0.8173,
         0.5275
        ],
        [
         -0.164,
         0.825,
         0.5408
        ],
        [
         -0.0994,
         0.824,
         0.5578
        ],
        [
         -0.035,
         0.8162,
         0.5768
        ],
        [
         0.0316,
         0.8035,
         0.5944
        ],
        [
         0.1009,
         0.7885,
         0.6067
        ],
        [
         0.1723,
         0.7735,
         0.61
        ],
        [
         0.2438,
         0.7603,
         0.6021
        ],
        [
         0.3133,
         0.7498,
         0.5827
        ],
        [
         0.3793,
         0.7417,
         0.5532
        ],
        [
         0.4411,
         0.7343,
         0.5159
        ],
        [
         0.4994,
         0.7255,
         0.4735
        ],
        [
         0.5558,
         0.7128,
         0.4277
        ],
        [
         0.6128,
         0.6944,
         0.3772
        ],
        [
         0.6719,
         0.6694,
         0.3171
        ],
        [
         0.7293,
         0.6368,
         0.2501
        ],
        [
         0.7821,
         0.5981,
         0.175
        ],
        [
         0.826,
         0.5562,
         0.0914
        ],
        [
         0.8567,
         0.5158,
         0.0004
        ],
        [
         0.8708,
         0.4824,
         -0.0953
        ],
        [
         0.8662,
         0.4613,
         -0.192
        ],
        [
         0.8426,
         0.4563,
         -0.2858
        ],
        [
         0.8005,
         0.4693,
         -0.3727
        ],
        [
         0.7413,
         0.4992,
         -0.4486
        ],
        [
         0.6676,
         0.5424,
         -0.51
        ],
        [
         0.5831,
         0.5934,
         -0.5548
        ],
        [
         0.4931,
         0.6461,
         -0.5826
        ],
        [
         0.4028,
         0.6949,
         -0.5957
        ]
       ],
       "outward": [
        [
         0.888,
         0,
         0.4598
        ],
        [
         0.9377,
         0,
         0.3474
        ],
        [
         0.9732,
         0,
         0.2299
        ],
        [
         0.9939,
         0,
         0.1099
        ],
        [
         0.9999,
         0,
         -0.0101
        ],
        [
         0.9918,
         0,
         -0.128
        ],
        [
         0.9703,
         0,
         -0.2419
        ],
        [
         0.9366,
         0,
         -0.3505
        ],
        [
         0.8918,
         0,
         -0.4524
        ],
        [
         0.8374,
         0,
         -0.5466
        ],
        [
         0.7747,
         0,
         -0.6323
        ],
        [
         0.7054,
         0,
         -0.7088
        ],
        [
         0.6307,
         0,
         -0.776
        ],
        [
         0.5516,
         0,
         -0.8341
        ],
        [
         0.4687,
         0,
         -0.8833
        ],
        [
         0.382,
         0,
         -0.9242
        ],
        [
         0.2911,
         0,
         -0.9567
        ],
        [
         0.1957,
         0,
         -0.9807
        ],
        [
         0.0958,
         0,
         -0.9954
        ],
        [
         -0.0097,
         0,
         -1
        ],
        [
         -0.1205,
         0,
         -0.9927
        ],
        [
         -0.2302,
         0,
         -0.9732
        ],
        [
         -0.3372,
         0,
         -0.9414
        ],
        [
         -0.4402,
         0,
         -0.8979
        ],
        [
         -0.5379,
         0,
         -0.843
        ],
        [
         -0.629,
         0,
         -0.7774
        ],
        [
         -0.7145,
         0,
         -0.6996
        ],
        [
         -0.7929,
         0,
         -0.6093
        ],
        [
         -0.8605,
         0,
         -0.5095
        ],
        [
         -0.9155,
         0,
         -0.4023
        ],
        [
         -0.957,
         0,
         -0.2901
        ],
        [
         -0.9845,
         0,
         -0.1755
        ],
        [
         -0.9982,
         0,
         -0.0606
        ],
        [
         -0.9986,
         0,
         0.053
        ],
        [
         -0.9864,
         0,
         0.1641
        ],
        [
         -0.9624,
         0,
         0.2718
        ],
        [
         -0.9269,
         0,
         0.3753
        ],
        [
         -0.8808,
         0,
         0.4736
        ],
        [
         -0.8248,
         0,
         0.5655
        ],
        [
         -0.7601,
         0,
         0.6499
        ],
        [
         -0.688,
         0,
         0.7257
        ],
        [
         -0.6098,
         0,
         0.7926
        ],
        [
         -0.5242,
         0,
         0.8516
        ],
        [
         -0.4268,
         0,
         0.9043
        ],
        [
         -0.3244,
         0,
         0.9459
        ],
        [
         -0.2184,
         0,
         0.9759
        ],
        [
         -0.1099,
         0,
         0.9939
        ],
        [
         -0.0005,
         0,
         1
        ],
        [
         0.1087,
         0,
         0.9941
        ],
        [
         0.2164,
         0,
         0.9763
        ],
        [
         0.3212,
         0,
         0.947
        ],
        [
         0.422,
         0,
         0.9066
        ],
        [
         0.5177,
         0,
         0.8556
        ],
        [
         0.6071,
         0,
         0.7946
        ],
        [
         0.6893,
         0,
         0.7245
        ],
        [
         0.7633,
         0,
         0.646
        ],
        [
         0.8284,
         0,
         0.5601
        ]
       ]
      }
     }
    }
   ]
  }
 },
 {
  "no": 39,
  "id": "windrad",
  "code": "R2",
  "level": 1,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "spread",
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Two-hand overhead circle",
   "de": "Windrad"
  },
  "aka": [
   "Windrad (Visar B)"
  ],
  "desc": {
   "en": "The same circle with both hands side by side.",
   "de": "Derselbe Kreis mit beiden Händen nebeneinander."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [],
  "formal": "G·M ○H cone, hands together",
  "hold": "M",
  "rule": "cone",
  "state": "g1",
  "source": "sourced",
  "from": {
   "id": "propeller",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=Wz4A9fopnHI",
    "title": "Visar B, Classic 2: Windrad"
   }
  ]
 },
 {
  "no": 40,
  "id": "lasso",
  "code": "R3",
  "level": 1,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "spread",
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Lasso",
   "de": "Lasso"
  },
  "aka": [
   "Lasso (Visar B)"
  ],
  "desc": {
   "en": "The towel rolled into a rope. Longer reach forward.",
   "de": "Das Tuch zu einem Seil gerollt. Mehr Reichweite nach vorn."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [],
  "formal": "R·C ○H cone",
  "hold": "C",
  "rule": "cone",
  "state": "g1",
  "source": "sourced",
  "from": {
   "id": "propeller",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=OQRDv77WmME",
    "title": "Visar B, Classic 3: Lasso"
   }
  ]
 },
 {
  "no": 41,
  "id": "helicopter-variants",
  "code": "R4",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Helicopter variations",
   "de": "Helikopter-Varianten"
  },
  "aka": [
   "The Helicopter: variations, W helicopter (Aufguss.it)",
   "Helicopter variants (app)"
  ],
  "desc": {
   "en": "The hand alternates between a circle overhead and a circle in front of the body.",
   "de": "Die Hand wechselt zwischen einem Kreis über Kopf und einem Kreis vor dem Körper."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [
   "Color guard 45° plane",
   "Poi planes"
  ],
  "formal": "G·M ○H ↔ ○F",
  "hold": "M",
  "rule": "cone",
  "state": "g1",
  "source": "sourced",
  "from": {
   "id": "propeller",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=VvHrrlI4CEo",
    "title": "Aufguss.it 5: The Helicopter: variations"
   }
  ]
 },
 {
  "no": 42,
  "id": "circles",
  "code": "R5",
  "level": 1,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Upright circle",
   "de": "Aufrechter Kreis"
  },
  "aka": [
   "Lesson 1.1 (no name) (Bogdan)",
   "Circles (app)",
   "Kreise (app (DE))"
  ],
  "desc": {
   "en": "The helicopter turned upright, low to high. Bogdan uses it in a doorway to pull in cool air. It is also the wind-up for Visar B's throw.",
   "de": "Der Helikopter aufrecht, von unten nach oben. Bogdan nutzt ihn in der Tür, um kühle Luft hereinzuholen. Bei Visar B auch der Anlauf für den Wurf."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [
   "Nunchaku wheel",
   "Poi wall plane",
   "Arm circles"
  ],
  "formal": "G·M ○S cone",
  "hold": "M",
  "rule": "cone",
  "state": "g1",
  "source": "sourced",
  "from": {
   "id": "propeller",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=7CmumaLiBh4",
    "title": "Bogdan Albu, lesson 1.1"
   },
   {
    "url": "https://www.youtube.com/watch?v=AFK72PbLQPU",
    "title": "Visar B, Show 29: Handtuch geworfen (towel thrown)"
   }
  ],
  "demo": {
   "kind": "rotate",
   "plane": "wall",
   "speed": 1.2
  }
 },
 {
  "no": 43,
  "id": "dirty-copter",
  "code": "R6",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Dirty copter",
   "de": "Dirty Copter"
  },
  "aka": [
   "Dirty copter (app)"
  ],
  "desc": {
   "en": "No source found.",
   "de": "Keine Quelle gefunden."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, gathered.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, gerafft."
  },
  "related": [],
  "formal": "?",
  "hold": "M",
  "rule": "cone",
  "state": "g1",
  "source": "none",
  "from": {
   "id": "propeller",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=9PxUf3MQp_g",
    "title": "The Dirty copter (+ tier list)"
   }
  ]
 },
 {
  "no": 44,
  "id": "wheel",
  "code": "R7",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Wheel",
   "de": "Rad"
  },
  "aka": [
   "Wheel (Aufguss.it)",
   "ホイール (Japan)",
   "Towel turning (Canada)"
  ],
  "desc": {
   "en": "An upright circle in front of the chest; the hands swap at the same spot every turn. Let go a moment before the other hand grabs. Build speed until the towel stands in its plane.",
   "de": "Ein aufrechter Kreis vor der Brust; die Hände wechseln bei jeder Drehung an derselben Stelle. Einen Moment loslassen, bevor die andere Hand greift. Tempo aufbauen, bis das Tuch in seiner Ebene steht."
  },
  "use": {
   "en": "Handover. Held as: one hand, at the end.",
   "de": "Handwechsel. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "O·C ○F handover",
  "hold": "C",
  "rule": "handover",
  "state": "c1",
  "source": "sourced",
  "from": {
   "id": "circles",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=F818K3-yWz4",
    "title": "AUFGUSS Now #16"
   },
   {
    "url": "https://www.youtube.com/watch?v=jGcCsha3t4U",
    "title": "Great Canadian Aufguss Society: Towel turning"
   },
   {
    "url": "https://www.youtube.com/watch?v=hVyT9fQ6C18",
    "title": "Aufguss.it 14: The Wheel"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "plane": "F",
   "gripRow": 0,
   "turns": 2,
   "swap": true,
   "speed": 0.65,
   "keys": [
    [
     0,
     [
      0.12,
      1.25,
      0.38
     ],
     [
      0.1,
      1.25,
      0.35
     ]
    ],
    [
     0.0625,
     [
      0.085,
      1.335,
      0.38
     ],
     [
      0.065,
      1.335,
      0.35
     ]
    ],
    [
     0.125,
     [
      0,
      1.37,
      0.38
     ],
     [
      -0.02,
      1.37,
      0.35
     ]
    ],
    [
     0.1875,
     [
      -0.085,
      1.335,
      0.38
     ],
     [
      -0.105,
      1.335,
      0.35
     ]
    ],
    [
     0.25,
     [
      -0.12,
      1.25,
      0.38
     ],
     [
      -0.14,
      1.25,
      0.35
     ]
    ],
    [
     0.3125,
     [
      -0.085,
      1.165,
      0.38
     ],
     [
      -0.105,
      1.165,
      0.35
     ]
    ],
    [
     0.375,
     [
      0,
      1.13,
      0.38
     ],
     [
      -0.02,
      1.13,
      0.35
     ]
    ],
    [
     0.4375,
     [
      0.085,
      1.165,
      0.38
     ],
     [
      0.065,
      1.165,
      0.35
     ]
    ],
    [
     0.5,
     [
      0.12,
      1.25,
      0.38
     ],
     [
      0.1,
      1.25,
      0.35
     ]
    ],
    [
     0.5625,
     [
      0.085,
      1.335,
      0.38
     ],
     [
      0.065,
      1.335,
      0.35
     ]
    ],
    [
     0.625,
     [
      0,
      1.37,
      0.38
     ],
     [
      -0.02,
      1.37,
      0.35
     ]
    ],
    [
     0.6875,
     [
      -0.085,
      1.335,
      0.38
     ],
     [
      -0.105,
      1.335,
      0.35
     ]
    ],
    [
     0.75,
     [
      -0.12,
      1.25,
      0.38
     ],
     [
      -0.14,
      1.25,
      0.35
     ]
    ],
    [
     0.8125,
     [
      -0.085,
      1.165,
      0.38
     ],
     [
      -0.105,
      1.165,
      0.35
     ]
    ],
    [
     0.875,
     [
      0,
      1.13,
      0.38
     ],
     [
      -0.02,
      1.13,
      0.35
     ]
    ],
    [
     0.9375,
     [
      0.085,
      1.165,
      0.38
     ],
     [
      0.065,
      1.165,
      0.35
     ]
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked.",
   "body": {
    "eR": [
     [
      0.1077,
      -0.2871,
      0.135
     ],
     [
      0.1109,
      -0.2801,
      0.1464
     ],
     [
      0.1115,
      -0.2727,
      0.1593
     ],
     [
      0.1091,
      -0.2657,
      0.1724
     ],
     [
      0.1034,
      -0.2601,
      0.1841
     ],
     [
      0.0946,
      -0.2569,
      0.1931
     ],
     [
      0.0835,
      -0.2568,
      0.1982
     ],
     [
      0.0712,
      -0.2601,
      0.1988
     ],
     [
      0.0596,
      -0.2657,
      0.1951
     ],
     [
      0.0501,
      -0.2729,
      0.1878
     ],
     [
      0.0434,
      -0.2804,
      0.1781
     ],
     [
      0.0393,
      -0.2876,
      0.1673
     ],
     [
      0.0378,
      -0.2938,
      0.1564
     ],
     [
      0.0387,
      -0.299,
      0.146
     ],
     [
      0.0413,
      -0.303,
      0.1367
     ],
     [
      0.0461,
      -0.3059,
      0.1285
     ],
     [
      0.0527,
      -0.3077,
      0.1215
     ],
     [
      0.0608,
      -0.3085,
      0.1156
     ],
     [
      0.07,
      -0.3081,
      0.1113
     ],
     [
      0.0795,
      -0.3067,
      0.1087
     ],
     [
      0.0888,
      -0.3042,
      0.1086
     ],
     [
      0.097,
      -0.3006,
      0.1117
     ],
     [
      0.1039,
      -0.2957,
      0.1182
     ],
     [
      0.1092,
      -0.2897,
      0.128
     ],
     [
      0.1138,
      -0.2823,
      0.1399
     ],
     [
      0.1192,
      -0.2737,
      0.1521
     ],
     [
      0.1248,
      -0.2647,
      0.1631
     ],
     [
      0.1301,
      -0.2565,
      0.1717
     ],
     [
      0.1346,
      -0.2506,
      0.1769
     ],
     [
      0.138,
      -0.2479,
      0.1781
     ],
     [
      0.1401,
      -0.2489,
      0.1751
     ],
     [
      0.1412,
      -0.2528,
      0.1685
     ],
     [
      0.1417,
      -0.2585,
      0.1592
     ],
     [
      0.1415,
      -0.2649,
      0.1484
     ],
     [
      0.14,
      -0.2713,
      0.1379
     ],
     [
      0.137,
      -0.2774,
      0.1285
     ],
     [
      0.1322,
      -0.2831,
      0.1208
     ],
     [
      0.126,
      -0.2883,
      0.1151
     ],
     [
      0.1192,
      -0.2927,
      0.111
     ],
     [
      0.1126,
      -0.2963,
      0.1085
     ],
     [
      0.1069,
      -0.2988,
      0.1073
     ],
     [
      0.1028,
      -0.3002,
      0.1074
     ],
     [
      0.1006,
      -0.3004,
      0.109
     ],
     [
      0.1001,
      -0.2993,
      0.1124
     ],
     [
      0.1012,
      -0.2968,
      0.1178
     ],
     [
      0.1038,
      -0.2928,
      0.1254
     ]
    ],
    "eL": [
     [
      -0.113,
      -0.2846,
      0.1358
     ],
     [
      -0.113,
      -0.2788,
      0.1473
     ],
     [
      -0.1189,
      -0.2715,
      0.1562
     ],
     [
      -0.1308,
      -0.2631,
      0.1608
     ],
     [
      -0.1484,
      -0.2545,
      0.1595
     ],
     [
      -0.1688,
      -0.2467,
      0.1511
     ],
     [
      -0.1887,
      -0.2411,
      0.1361
     ],
     [
      -0.2048,
      -0.2382,
      0.1164
     ],
     [
      -0.2157,
      -0.2378,
      0.0956
     ],
     [
      -0.2214,
      -0.2394,
      0.0768
     ],
     [
      -0.2227,
      -0.2426,
      0.0614
     ],
     [
      -0.2208,
      -0.2469,
      0.0502
     ],
     [
      -0.2165,
      -0.252,
      0.0428
     ],
     [
      -0.2105,
      -0.2577,
      0.0388
     ],
     [
      -0.2032,
      -0.2636,
      0.0378
     ],
     [
      -0.1949,
      -0.2695,
      0.0397
     ],
     [
      -0.1856,
      -0.2753,
      0.0444
     ],
     [
      -0.1753,
      -0.2807,
      0.0519
     ],
     [
      -0.1639,
      -0.2856,
      0.0618
     ],
     [
      -0.1517,
      -0.2894,
      0.0737
     ],
     [
      -0.1394,
      -0.2919,
      0.0871
     ],
     [
      -0.1282,
      -0.2925,
      0.1012
     ],
     [
      -0.1193,
      -0.2909,
      0.1156
     ],
     [
      -0.1139,
      -0.2872,
      0.1295
     ],
     [
      -0.1117,
      -0.2817,
      0.1428
     ],
     [
      -0.1117,
      -0.2751,
      0.1551
     ],
     [
      -0.1146,
      -0.2681,
      0.165
     ],
     [
      -0.1211,
      -0.2614,
      0.1709
     ],
     [
      -0.1303,
      -0.2563,
      0.1719
     ],
     [
      -0.1407,
      -0.2539,
      0.1673
     ],
     [
      -0.1505,
      -0.2545,
      0.1575
     ],
     [
      -0.1585,
      -0.2576,
      0.144
     ],
     [
      -0.1638,
      -0.2623,
      0.1287
     ],
     [
      -0.1663,
      -0.2677,
      0.1136
     ],
     [
      -0.1661,
      -0.2732,
      0.1001
     ],
     [
      -0.1637,
      -0.2782,
      0.0895
     ],
     [
      -0.1598,
      -0.2828,
      0.0822
     ],
     [
      -0.1549,
      -0.2866,
      0.078
     ],
     [
      -0.1494,
      -0.2898,
      0.0769
     ],
     [
      -0.1438,
      -0.2923,
      0.0782
     ],
     [
      -0.1383,
      -0.294,
      0.0815
     ],
     [
      -0.1332,
      -0.2949,
      0.0867
     ],
     [
      -0.1285,
      -0.2949,
      0.0935
     ],
     [
      -0.1241,
      -0.294,
      0.1021
     ],
     [
      -0.1201,
      -0.292,
      0.1121
     ],
     [
      -0.1163,
      -0.2889,
      0.1235
     ]
    ],
    "hL": [
     [
      0.05,
      1.2444,
      0.3199
     ],
     [
      0.0493,
      1.2748,
      0.32
     ],
     [
      0.0391,
      1.3033,
      0.3222
     ],
     [
      0.02,
      1.3274,
      0.3264
     ],
     [
      -0.0069,
      1.3455,
      0.3322
     ],
     [
      -0.0396,
      1.3563,
      0.3392
     ],
     [
      -0.0757,
      1.3591,
      0.3469
     ],
     [
      -0.1128,
      1.3534,
      0.3545
     ],
     [
      -0.1481,
      1.3398,
      0.3615
     ],
     [
      -0.1788,
      1.3192,
      0.3673
     ],
     [
      -0.2024,
      1.2928,
      0.3715
     ],
     [
      -0.2174,
      1.2629,
      0.3737
     ],
     [
      -0.2223,
      1.2318,
      0.3736
     ],
     [
      -0.2167,
      1.2015,
      0.3714
     ],
     [
      -0.2011,
      1.1745,
      0.3671
     ],
     [
      -0.1766,
      1.153,
      0.361
     ],
     [
      -0.1451,
      1.1383,
      0.3536
     ],
     [
      -0.1092,
      1.1314,
      0.3454
     ],
     [
      -0.0718,
      1.133,
      0.3369
     ],
     [
      -0.0355,
      1.1429,
      0.3289
     ],
     [
      -0.0031,
      1.1602,
      0.3218
     ],
     [
      0.0229,
      1.1839,
      0.3164
     ],
     [
      0.041,
      1.2121,
      0.313
     ],
     [
      0.0501,
      1.2427,
      0.3118
     ],
     [
      0.0516,
      1.2734,
      0.313
     ],
     [
      0.0478,
      1.302,
      0.3165
     ],
     [
      0.0391,
      1.3265,
      0.322
     ],
     [
      0.0255,
      1.3448,
      0.3293
     ],
     [
      0.0082,
      1.356,
      0.3379
     ],
     [
      -0.0116,
      1.3592,
      0.3471
     ],
     [
      -0.0327,
      1.3539,
      0.3563
     ],
     [
      -0.0535,
      1.3408,
      0.3648
     ],
     [
      -0.0722,
      1.3206,
      0.3721
     ],
     [
      -0.0874,
      1.2948,
      0.3776
     ],
     [
      -0.098,
      1.2653,
      0.3811
     ],
     [
      -0.1029,
      1.2345,
      0.3821
     ],
     [
      -0.1016,
      1.2046,
      0.3809
     ],
     [
      -0.0945,
      1.1778,
      0.3774
     ],
     [
      -0.082,
      1.1563,
      0.3719
     ],
     [
      -0.065,
      1.1416,
      0.3648
     ],
     [
      -0.0451,
      1.1346,
      0.3568
     ],
     [
      -0.024,
      1.136,
      0.3482
     ],
     [
      -0.0031,
      1.1456,
      0.3399
     ],
     [
      0.0159,
      1.1626,
      0.3325
     ],
     [
      0.0316,
      1.1861,
      0.3264
     ],
     [
      0.0432,
      1.214,
      0.3221
     ]
    ],
    "lean": [
     0.266,
     0.229,
     0.175,
     0.108,
     0.033,
     -0.044,
     -0.118,
     -0.183,
     -0.235,
     -0.269,
     -0.284,
     -0.277,
     -0.25,
     -0.204,
     -0.143,
     -0.072,
     0.005,
     0.082,
     0.152,
     0.211,
     0.255,
     0.279,
     0.283,
     0.266,
     0.229,
     0.175,
     0.108,
     0.033,
     -0.044,
     -0.118,
     -0.183,
     -0.235,
     -0.269,
     -0.284,
     -0.277,
     -0.25,
     -0.204,
     -0.143,
     -0.072,
     0.005,
     0.082,
     0.152,
     0.211,
     0.255,
     0.279,
     0.283
    ],
    "source": "body solver (ChatGPT), authored whole-body IK from the app hand keys"
   }
  }
 },
 {
  "no": 45,
  "id": "eight",
  "code": "R8",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 1,
  "phase": [
   "distribute",
   "peak"
  ],
  "status": "described",
  "name": {
   "en": "One-hand eight",
   "de": "Einhand-Acht"
  },
  "aka": [
   "Acht (Visar B)",
   "Figure eight (app)"
  ],
  "desc": {
   "en": "A figure eight in front of the body. The wrist turns the towel through each crossing. Visar B rates it 5 of 5 in difficulty; the app had it at level 1.",
   "de": "Eine Acht vor dem Körper. Das Handgelenk dreht das Tuch durch jede Kreuzung. Visar B gibt Schwierigkeit 5 von 5."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, at the end.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, am Ende."
  },
  "related": [
   "Nunchaku figure eight",
   "Poi weave",
   "Ribbon figure eight"
  ],
  "formal": "H·C ∞F reverse",
  "hold": "C",
  "rule": "reverse",
  "state": "c1",
  "source": "sourced",
  "from": {
   "id": "circles",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=8LsmeGkWcTM",
    "title": "Visar B, Event 15: Acht (eight)"
   },
   {
    "url": "https://www.youtube.com/watch?v=aH5VBpaSJsk",
    "title": "Achter-Technik einfach erklärt"
   }
  ],
  "demo": {
   "kind": "eight",
   "speed": 1
  }
 },
 {
  "no": 46,
  "id": "brezel",
  "code": "R9",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Pretzel",
   "de": "Brezel"
  },
  "aka": [
   "Brezel (Visar B)"
  ],
  "desc": {
   "en": "A tight twisting eight beside the head; the wrist turns the towel over itself.",
   "de": "Eine enge, verdrehte Acht neben dem Kopf; das Handgelenk dreht das Tuch über sich selbst."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, at the end.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "H·C ∞ beside the head, reverse",
  "hold": "C",
  "rule": "reverse",
  "state": "c1",
  "source": "sourced",
  "from": {
   "id": "eight",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=C5PRnJlNZjU",
    "title": "Visar B, Event 14: Brezel (pretzel)"
   }
  ]
 },
 {
  "no": 47,
  "id": "schleife",
  "code": "R10",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Bow",
   "de": "Schleife"
  },
  "aka": [
   "Schleife (Visar B)"
  ],
  "desc": {
   "en": "A lying eight at waist to shoulder height. Description only.",
   "de": "Eine liegende Acht auf Hüft- bis Schulterhöhe. Nur aus der Beschreibung."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, at the end.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "H·C ∞H/D reverse",
  "hold": "C",
  "rule": "reverse",
  "state": "c1",
  "source": "name",
  "from": {
   "id": "eight",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=2Pu1cQiV1LA",
    "title": "Visar B, Event 19: Schleife (bow/loop)"
   }
  ]
 },
 {
  "no": 48,
  "id": "raute",
  "code": "R11",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Diamond",
   "de": "Raute"
  },
  "aka": [
   "Raute (Visar B)",
   "Diamond (app)"
  ],
  "desc": {
   "en": "Loops overhead and to the side in a tilted plane. The diamond shape itself is not resolved.",
   "de": "Schleifen über Kopf und zur Seite in einer gekippten Ebene. Die Rautenform selbst ist nicht geklärt."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, at the end.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "H·C ○ tilted",
  "hold": "C",
  "rule": "cone",
  "state": "c1",
  "source": "name",
  "from": {
   "id": "circles",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=QwxICN5xE5A",
    "title": "Visar B, Event 13: Raute (diamond)"
   }
  ]
 },
 {
  "no": 49,
  "id": "schildkroete",
  "code": "R12",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Turtle",
   "de": "Schildkröte"
  },
  "aka": [
   "Schildkröte (Visar B)"
  ],
  "desc": {
   "en": "Big loops around the body: behind the back, over the shoulder, out to the front. The torso leans to let it pass.",
   "de": "Große Schleifen um den Körper: hinter dem Rücken, über die Schulter, nach vorn. Der Rumpf neigt sich, damit das Tuch vorbeikommt."
  },
  "use": {
   "en": "Body turn or wrap. Held as: one hand, at the end.",
   "de": "Körperdrehung oder Wickel. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "H·C ○ wrap",
  "hold": "C",
  "rule": "body",
  "state": "c1",
  "source": "sourced",
  "from": {
   "id": "circles",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=40oNF97X4lc",
    "title": "Visar B, Show 25: Schildkröte (turtle)"
   }
  ]
 },
 {
  "no": 50,
  "id": "around-the-moon",
  "code": "R13",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "All around the sun",
   "de": "Rund um die Sonne"
  },
  "aka": [
   "All around the sun (Aufguss.it (Czech version, Kačka Šmídová))",
   "Kolem slunce (CZ)",
   "Around the moon / sun (app)"
  ],
  "desc": {
   "en": "A circle around the head with the hand change exactly behind it. A Danish version changes hands elsewhere. Not a throw, as the app had it.",
   "de": "Ein Kreis um den Kopf mit Handwechsel genau dahinter (tschechische Version, Kačka Šmídová). Eine dänische Version wechselt woanders. Kein Wurf."
  },
  "use": {
   "en": "Handover. Held as: one hand, at the end.",
   "de": "Handwechsel. Griff: Eine Hand, am Ende."
  },
  "related": [
   "Color guard flip toss"
  ],
  "formal": "O·C ○ wrap, handover behind the head",
  "hold": "C",
  "rule": "handover",
  "state": "c1",
  "source": "sourced",
  "from": {
   "id": "schildkroete",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=2U2ZuxoQZic",
    "title": "Aufguss.it 52: All around the sun (Czech version)"
   },
   {
    "url": "https://www.youtube.com/watch?v=HN63qiPv45o",
    "title": "Show Aufguss: advanced towel waving techniques"
   }
  ]
 },
 {
  "no": 51,
  "id": "pizza",
  "code": "R14",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Pizza, gripped",
   "de": "Pizza, gegriffen"
  },
  "aka": [
   "Pizza (Bogdan, Aufguss.it, Canada)",
   "ピザ (Japan)"
  ],
  "desc": {
   "en": "Bogdan's first one-hand lesson; AUFGUSS Now calls it the basics of the basics. Throw the short edge to the inside and lift; the towel forms the pizza by itself. Hand up, the towel turns above; the hand enters from its back, the towel turns below; pull up. Holding the very end makes it ugly. Checked on the slow motion of AUFGUSS Now 7: the hand keeps its grip, one turn is high above the head and the next is low in front of the body.",
   "de": "Bogdans erste Einhand-Lektion; in Japan „die Basis der Basis“. Die kurze Kante nach innen werfen und anheben; das Tuch formt die Pizza von selbst. Hand hoch, das Tuch dreht oben; die Hand geht mit dem Handrücken hinein, das Tuch dreht unten; hochziehen. Ganz am Ende gegriffen wird sie unsauber. In der Zeitlupe von AUFGUSS Now 7 geprüft: Die Hand behält den Griff, eine Drehung läuft hoch über dem Kopf, die nächste tief vor dem Körper."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, quarter hold.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○○H over-under",
  "hold": "Q",
  "rule": "over-under",
  "state": "q1",
  "source": "sourced",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=u8_AlnP02bw",
    "title": "Bogdan Albu, lesson 7"
   },
   {
    "url": "https://www.youtube.com/watch?v=5D6s4F5S5gM",
    "title": "AUFGUSS Now #7"
   },
   {
    "url": "https://www.youtube.com/watch?v=vsEpoz5hSRA",
    "title": "Great Canadian Aufguss Society: Pizza"
   },
   {
    "url": "https://www.youtube.com/watch?v=bturAlyvaq8",
    "title": "Aufguss.it 12: Pizza"
   },
   {
    "url": "https://www.youtube.com/watch?v=Go2RFJUoV_w",
    "title": "Aufguss.it 18: 1 hand 2 hands"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "mirror": true,
   "turns": 2,
   "speed": 0.6,
   "source": "AUFGUSS Now 7. Hand heights read from stills; height and tempo settled by Michael comparing bear and video (13 Dec 2026). Not tracked.",
   "keys": [
    [
     0,
     [
      0.46,
      2.01,
      0.3
     ],
     null
    ],
    [
     0.0625,
     [
      0.413,
      1.976,
      0.413
     ],
     null
    ],
    [
     0.125,
     [
      0.3,
      1.878,
      0.46
     ],
     null
    ],
    [
     0.1875,
     [
      0.187,
      1.732,
      0.413
     ],
     null
    ],
    [
     0.25,
     [
      0.14,
      1.56,
      0.3
     ],
     null
    ],
    [
     0.3125,
     [
      0.187,
      1.388,
      0.187
     ],
     null
    ],
    [
     0.375,
     [
      0.3,
      1.242,
      0.14
     ],
     null
    ],
    [
     0.4375,
     [
      0.413,
      1.144,
      0.187
     ],
     null
    ],
    [
     0.5,
     [
      0.46,
      1.11,
      0.3
     ],
     null
    ],
    [
     0.5625,
     [
      0.413,
      1.144,
      0.413
     ],
     null
    ],
    [
     0.625,
     [
      0.3,
      1.242,
      0.46
     ],
     null
    ],
    [
     0.6875,
     [
      0.187,
      1.388,
      0.413
     ],
     null
    ],
    [
     0.75,
     [
      0.14,
      1.56,
      0.3
     ],
     null
    ],
    [
     0.8125,
     [
      0.187,
      1.732,
      0.187
     ],
     null
    ],
    [
     0.875,
     [
      0.3,
      1.878,
      0.14
     ],
     null
    ],
    [
     0.9375,
     [
      0.413,
      1.976,
      0.187
     ],
     null
    ]
   ],
   "body": {
    "eR": [
     [
      0.2011,
      0.2373,
      0.1245
     ],
     [
      0.1937,
      0.2401,
      0.1305
     ],
     [
      0.1796,
      0.2407,
      0.1484
     ],
     [
      0.1677,
      0.2373,
      0.1667
     ],
     [
      0.1629,
      0.2301,
      0.1809
     ],
     [
      0.1665,
      0.22,
      0.19
     ],
     [
      0.1772,
      0.2074,
      0.1944
     ],
     [
      0.1922,
      0.193,
      0.195
     ],
     [
      0.2096,
      0.1756,
      0.1935
     ],
     [
      0.2285,
      0.1518,
      0.1922
     ],
     [
      0.2482,
      0.116,
      0.1927
     ],
     [
      0.2659,
      0.0635,
      0.1936
     ],
     [
      0.2773,
      -0.0071,
      0.1878
     ],
     [
      0.279,
      -0.09,
      0.162
     ],
     [
      0.2727,
      -0.1622,
      0.1074
     ],
     [
      0.2682,
      -0.197,
      0.0385
     ],
     [
      0.2684,
      -0.1996,
      -0.0184
     ],
     [
      0.2712,
      -0.1894,
      -0.0527
     ],
     [
      0.2738,
      -0.1805,
      -0.0686
     ],
     [
      0.2751,
      -0.1766,
      -0.0732
     ],
     [
      0.2751,
      -0.1773,
      -0.0716
     ],
     [
      0.2739,
      -0.1808,
      -0.0671
     ],
     [
      0.272,
      -0.1853,
      -0.0625
     ],
     [
      0.2699,
      -0.1891,
      -0.0601
     ],
     [
      0.2677,
      -0.1916,
      -0.062
     ],
     [
      0.2654,
      -0.1939,
      -0.0646
     ],
     [
      0.2632,
      -0.2017,
      -0.0477
     ],
     [
      0.2595,
      -0.2114,
      -0.0148
     ],
     [
      0.2536,
      -0.2181,
      0.0176
     ],
     [
      0.2464,
      -0.2222,
      0.0461
     ],
     [
      0.2387,
      -0.2242,
      0.0706
     ],
     [
      0.2312,
      -0.2245,
      0.0916
     ],
     [
      0.2248,
      -0.2229,
      0.1096
     ],
     [
      0.2198,
      -0.219,
      0.1263
     ],
     [
      0.2177,
      -0.21,
      0.1439
     ],
     [
      0.2212,
      -0.1906,
      0.1641
     ],
     [
      0.2329,
      -0.1527,
      0.1862
     ],
     [
      0.2533,
      -0.0866,
      0.2014
     ],
     [
      0.2748,
      0.0006,
      0.1915
     ],
     [
      0.2835,
      0.0702,
      0.1641
     ],
     [
      0.2823,
      0.111,
      0.1422
     ],
     [
      0.2782,
      0.1347,
      0.1292
     ],
     [
      0.2731,
      0.1496,
      0.1237
     ],
     [
      0.2668,
      0.161,
      0.1228
     ],
     [
      0.2593,
      0.1721,
      0.1239
     ],
     [
      0.2504,
      0.1839,
      0.1253
     ],
     [
      0.2398,
      0.1967,
      0.1267
     ],
     [
      0.2277,
      0.2099,
      0.1277
     ],
     [
      0.2155,
      0.2223,
      0.1279
     ],
     [
      0.206,
      0.2318,
      0.1266
     ]
    ],
    "eL": [
     [
      -0.2104,
      -0.2591,
      -0.0291
     ],
     [
      -0.2128,
      -0.2577,
      -0.0232
     ],
     [
      -0.2151,
      -0.2562,
      -0.0185
     ],
     [
      -0.2171,
      -0.2547,
      -0.0151
     ],
     [
      -0.2188,
      -0.2533,
      -0.013
     ],
     [
      -0.22,
      -0.2523,
      -0.0122
     ],
     [
      -0.2205,
      -0.2519,
      -0.0125
     ],
     [
      -0.2201,
      -0.2522,
      -0.0134
     ],
     [
      -0.2186,
      -0.2534,
      -0.0146
     ],
     [
      -0.2158,
      -0.2558,
      -0.0156
     ],
     [
      -0.2116,
      -0.2592,
      -0.0163
     ],
     [
      -0.2063,
      -0.2634,
      -0.0163
     ],
     [
      -0.2001,
      -0.2682,
      -0.0159
     ],
     [
      -0.1934,
      -0.2731,
      -0.0152
     ],
     [
      -0.1867,
      -0.2778,
      -0.0144
     ],
     [
      -0.1805,
      -0.2819,
      -0.0141
     ],
     [
      -0.1754,
      -0.2851,
      -0.0144
     ],
     [
      -0.1718,
      -0.2872,
      -0.0159
     ],
     [
      -0.1701,
      -0.288,
      -0.0186
     ],
     [
      -0.1705,
      -0.2874,
      -0.0228
     ],
     [
      -0.1731,
      -0.2854,
      -0.0286
     ],
     [
      -0.1777,
      -0.2817,
      -0.0358
     ],
     [
      -0.184,
      -0.2764,
      -0.0444
     ],
     [
      -0.1916,
      -0.2694,
      -0.054
     ],
     [
      -0.2,
      -0.2609,
      -0.0645
     ],
     [
      -0.2085,
      -0.2512,
      -0.0751
     ],
     [
      -0.2168,
      -0.2407,
      -0.0853
     ],
     [
      -0.2243,
      -0.2303,
      -0.0942
     ],
     [
      -0.2308,
      -0.2208,
      -0.101
     ],
     [
      -0.2359,
      -0.2134,
      -0.105
     ],
     [
      -0.2396,
      -0.2086,
      -0.1064
     ],
     [
      -0.2419,
      -0.2061,
      -0.106
     ],
     [
      -0.2428,
      -0.2055,
      -0.1051
     ],
     [
      -0.2424,
      -0.2063,
      -0.1043
     ],
     [
      -0.2409,
      -0.2082,
      -0.1041
     ],
     [
      -0.2383,
      -0.2109,
      -0.1046
     ],
     [
      -0.2347,
      -0.2145,
      -0.1054
     ],
     [
      -0.2303,
      -0.2189,
      -0.1062
     ],
     [
      -0.2253,
      -0.2239,
      -0.1063
     ],
     [
      -0.22,
      -0.2296,
      -0.1053
     ],
     [
      -0.2148,
      -0.2356,
      -0.1028
     ],
     [
      -0.2101,
      -0.2416,
      -0.0987
     ],
     [
      -0.2062,
      -0.2471,
      -0.0929
     ],
     [
      -0.2034,
      -0.2519,
      -0.086
     ],
     [
      -0.2019,
      -0.2557,
      -0.0781
     ],
     [
      -0.2015,
      -0.2584,
      -0.0696
     ],
     [
      -0.2021,
      -0.2601,
      -0.0609
     ],
     [
      -0.2036,
      -0.2609,
      -0.0522
     ],
     [
      -0.2056,
      -0.2609,
      -0.0438
     ],
     [
      -0.2079,
      -0.2602,
      -0.036
     ]
    ],
    "hL": [
     [
      -0.3713,
      0.9398,
      0.2199
     ],
     [
      -0.3764,
      0.937,
      0.2212
     ],
     [
      -0.3793,
      0.9355,
      0.2226
     ],
     [
      -0.3796,
      0.9353,
      0.2245
     ],
     [
      -0.377,
      0.9365,
      0.2269
     ],
     [
      -0.3714,
      0.939,
      0.23
     ],
     [
      -0.3627,
      0.9427,
      0.2338
     ],
     [
      -0.3512,
      0.9477,
      0.2385
     ],
     [
      -0.3372,
      0.9538,
      0.2442
     ],
     [
      -0.3212,
      0.9608,
      0.2507
     ],
     [
      -0.3039,
      0.9687,
      0.2581
     ],
     [
      -0.2859,
      0.9772,
      0.2659
     ],
     [
      -0.2682,
      0.9863,
      0.2739
     ],
     [
      -0.2513,
      0.9957,
      0.2815
     ],
     [
      -0.2361,
      1.0053,
      0.2883
     ],
     [
      -0.223,
      1.0148,
      0.2939
     ],
     [
      -0.2125,
      1.0243,
      0.298
     ],
     [
      -0.2048,
      1.0335,
      0.3001
     ],
     [
      -0.1999,
      1.0422,
      0.3002
     ],
     [
      -0.1979,
      1.0505,
      0.298
     ],
     [
      -0.1985,
      1.0582,
      0.2935
     ],
     [
      -0.2015,
      1.0651,
      0.2869
     ],
     [
      -0.2066,
      1.0713,
      0.2781
     ],
     [
      -0.2134,
      1.0766,
      0.2677
     ],
     [
      -0.2216,
      1.081,
      0.2558
     ],
     [
      -0.2306,
      1.0843,
      0.2432
     ],
     [
      -0.2401,
      1.0866,
      0.2303
     ],
     [
      -0.2496,
      1.0877,
      0.2182
     ],
     [
      -0.2586,
      1.0875,
      0.2081
     ],
     [
      -0.2666,
      1.086,
      0.2008
     ],
     [
      -0.2733,
      1.0833,
      0.1966
     ],
     [
      -0.2784,
      1.0795,
      0.1945
     ],
     [
      -0.2821,
      1.0748,
      0.1933
     ],
     [
      -0.2845,
      1.0693,
      0.1922
     ],
     [
      -0.2859,
      1.0632,
      0.1907
     ],
     [
      -0.2868,
      1.0565,
      0.1887
     ],
     [
      -0.2873,
      1.0492,
      0.1867
     ],
     [
      -0.2878,
      1.0413,
      0.1849
     ],
     [
      -0.2886,
      1.033,
      0.184
     ],
     [
      -0.2902,
      1.0243,
      0.1844
     ],
     [
      -0.293,
      1.0152,
      0.1864
     ],
     [
      -0.2971,
      1.0059,
      0.1897
     ],
     [
      -0.3029,
      0.9966,
      0.194
     ],
     [
      -0.31,
      0.9873,
      0.1987
     ],
     [
      -0.3184,
      0.9784,
      0.2034
     ],
     [
      -0.3276,
      0.97,
      0.2077
     ],
     [
      -0.3373,
      0.9622,
      0.2114
     ],
     [
      -0.347,
      0.9551,
      0.2144
     ],
     [
      -0.3561,
      0.9489,
      0.2167
     ],
     [
      -0.3644,
      0.9438,
      0.2185
     ]
    ],
    "lean": [
     0.374,
     0.402,
     0.419,
     0.423,
     0.413,
     0.389,
     0.351,
     0.3,
     0.238,
     0.166,
     0.087,
     0.006,
     -0.077,
     -0.156,
     -0.229,
     -0.293,
     -0.345,
     -0.385,
     -0.411,
     -0.422,
     -0.42,
     -0.405,
     -0.378,
     -0.343,
     -0.301,
     -0.255,
     -0.208,
     -0.162,
     -0.12,
     -0.083,
     -0.052,
     -0.029,
     -0.012,
     -0.003,
     0.002,
     0.002,
     0,
     -0.002,
     -0.002,
     0.002,
     0.011,
     0.026,
     0.049,
     0.078,
     0.115,
     0.156,
     0.202,
     0.249,
     0.295,
     0.338
    ],
    "source": "body solver (ChatGPT), authored whole-body IK from the app hand keys"
   }
  }
 },
 {
  "no": 52,
  "id": "pizza-rev",
  "code": "R15",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Reverse pizza",
   "de": "Umgekehrte Pizza"
  },
  "aka": [
   "逆ピザ (reverse pizza) (Japan)"
  ],
  "desc": {
   "en": "Named as the base of the first throw in AUFGUSS Now 21. Its own lesson (#10) is not read yet.",
   "de": "In Japan die Basis für den ersten Wurf. Die eigene Lektion ist noch nicht gelesen."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, quarter hold.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○○H over-under, other sense",
  "hold": "Q",
  "rule": "over-under",
  "state": "q1",
  "source": "name",
  "from": {
   "id": "pizza",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=hUHqmJTJ4Bg",
    "title": "AUFGUSS Now #21"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "mirror": true,
   "turns": 2,
   "angleSign": -1,
   "speed": 0.6,
   "keys": [
    [
     0,
     [
      0.46,
      2.01,
      0.3
     ],
     null
    ],
    [
     0.0625,
     [
      0.413,
      1.976,
      0.187
     ],
     null
    ],
    [
     0.125,
     [
      0.3,
      1.878,
      0.14
     ],
     null
    ],
    [
     0.1875,
     [
      0.187,
      1.732,
      0.187
     ],
     null
    ],
    [
     0.25,
     [
      0.14,
      1.56,
      0.3
     ],
     null
    ],
    [
     0.3125,
     [
      0.187,
      1.388,
      0.413
     ],
     null
    ],
    [
     0.375,
     [
      0.3,
      1.242,
      0.46
     ],
     null
    ],
    [
     0.4375,
     [
      0.413,
      1.144,
      0.413
     ],
     null
    ],
    [
     0.5,
     [
      0.46,
      1.11,
      0.3
     ],
     null
    ],
    [
     0.5625,
     [
      0.413,
      1.144,
      0.187
     ],
     null
    ],
    [
     0.625,
     [
      0.3,
      1.242,
      0.14
     ],
     null
    ],
    [
     0.6875,
     [
      0.187,
      1.388,
      0.187
     ],
     null
    ],
    [
     0.75,
     [
      0.14,
      1.56,
      0.3
     ],
     null
    ],
    [
     0.8125,
     [
      0.187,
      1.732,
      0.413
     ],
     null
    ],
    [
     0.875,
     [
      0.3,
      1.878,
      0.46
     ],
     null
    ],
    [
     0.9375,
     [
      0.413,
      1.976,
      0.413
     ],
     null
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 53,
  "id": "double-spin",
  "code": "R16",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Double spin",
   "de": "Doppeldrehung"
  },
  "aka": [
   "Lesson 10 and 15 (no name) (Bogdan)",
   "double eight ? (Bogdan's word, probably this)"
  ],
  "desc": {
   "en": "Spin once, twice; the hand ends twisted, which is correct. Always work the short edge; the long edge follows. First spin beside you, second over or behind the head.",
   "de": "Einmal drehen, zweimal; die Hand endet verdreht, das ist richtig. Immer mit der kurzen Kante arbeiten, die lange folgt. Erste Drehung neben dir, zweite über oder hinter dem Kopf."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, quarter hold.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○○ any zone, over-under",
  "hold": "Q",
  "rule": "over-under",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=R0DhSE33zbk",
    "title": "Bogdan Albu, lesson 10"
   },
   {
    "url": "https://www.youtube.com/watch?v=YJf_xiTEy9c",
    "title": "Bogdan Albu, lesson 15"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "mirror": true,
   "turns": 2,
   "speed": 0.6,
   "keys": [
    [
     0,
     [
      0.56,
      1.15,
      0.3
     ],
     null
    ],
    [
     0.0625,
     [
      0.508,
      1.182,
      0.399
     ],
     null
    ],
    [
     0.125,
     [
      0.376,
      1.274,
      0.44
     ],
     null
    ],
    [
     0.1875,
     [
      0.228,
      1.412,
      0.399
     ],
     null
    ],
    [
     0.25,
     [
      0.13,
      1.575,
      0.3
     ],
     null
    ],
    [
     0.3125,
     [
      0.114,
      1.738,
      0.201
     ],
     null
    ],
    [
     0.375,
     [
      0.164,
      1.876,
      0.16
     ],
     null
    ],
    [
     0.4375,
     [
      0.23,
      1.968,
      0.201
     ],
     null
    ],
    [
     0.5,
     [
      0.26,
      2,
      0.3
     ],
     null
    ],
    [
     0.5625,
     [
      0.23,
      1.968,
      0.399
     ],
     null
    ],
    [
     0.625,
     [
      0.164,
      1.876,
      0.44
     ],
     null
    ],
    [
     0.6875,
     [
      0.114,
      1.738,
      0.399
     ],
     null
    ],
    [
     0.75,
     [
      0.13,
      1.575,
      0.3
     ],
     null
    ],
    [
     0.8125,
     [
      0.228,
      1.412,
      0.201
     ],
     null
    ],
    [
     0.875,
     [
      0.376,
      1.274,
      0.16
     ],
     null
    ],
    [
     0.9375,
     [
      0.508,
      1.182,
      0.201
     ],
     null
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 54,
  "id": "in-back",
  "code": "R17",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "In, back, in, back",
   "de": "Rein, zurück, rein, zurück"
  },
  "aka": [
   "Lesson 11 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Throw the short edge in, turn, throw it in again. Push the edge one way while the hand goes the other. The towel keeps rotating by itself when the hand stops.",
   "de": "Die kurze Kante hineinwerfen, drehen, wieder hinein. Die Kante in eine Richtung schieben, während die Hand in die andere geht. Das Tuch dreht von selbst weiter, wenn die Hand stoppt."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, quarter hold.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ∞ reverse",
  "hold": "Q",
  "rule": "reverse",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=apgEfC4CJ0g",
    "title": "Bogdan Albu, lesson 11"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "mirror": true,
   "turns": 1,
   "swing": 6.2832,
   "speed": 0.5,
   "keys": [
    [
     0,
     [
      0.44,
      1.35,
      0.36
     ],
     null
    ],
    [
     0.0417,
     [
      0.292,
      1.39,
      0.5
     ],
     null
    ],
    [
     0.0833,
     [
      0.16,
      1.419,
      0.36
     ],
     null
    ],
    [
     0.125,
     [
      0.263,
      1.43,
      0.225
     ],
     null
    ],
    [
     0.1667,
     [
      0.393,
      1.419,
      0.256
     ],
     null
    ],
    [
     0.2083,
     [
      0.437,
      1.39,
      0.33
     ],
     null
    ],
    [
     0.25,
     [
      0.44,
      1.35,
      0.36
     ],
     null
    ],
    [
     0.2917,
     [
      0.437,
      1.31,
      0.33
     ],
     null
    ],
    [
     0.3333,
     [
      0.393,
      1.281,
      0.256
     ],
     null
    ],
    [
     0.375,
     [
      0.263,
      1.27,
      0.225
     ],
     null
    ],
    [
     0.4167,
     [
      0.16,
      1.281,
      0.36
     ],
     null
    ],
    [
     0.4583,
     [
      0.292,
      1.31,
      0.5
     ],
     null
    ],
    [
     0.5,
     [
      0.44,
      1.35,
      0.36
     ],
     null
    ],
    [
     0.5417,
     [
      0.292,
      1.39,
      0.22
     ],
     null
    ],
    [
     0.5833,
     [
      0.16,
      1.419,
      0.36
     ],
     null
    ],
    [
     0.625,
     [
      0.263,
      1.43,
      0.495
     ],
     null
    ],
    [
     0.6667,
     [
      0.393,
      1.419,
      0.464
     ],
     null
    ],
    [
     0.7083,
     [
      0.437,
      1.39,
      0.39
     ],
     null
    ],
    [
     0.75,
     [
      0.44,
      1.35,
      0.36
     ],
     null
    ],
    [
     0.7917,
     [
      0.437,
      1.31,
      0.39
     ],
     null
    ],
    [
     0.8333,
     [
      0.393,
      1.281,
      0.464
     ],
     null
    ],
    [
     0.875,
     [
      0.263,
      1.27,
      0.495
     ],
     null
    ],
    [
     0.9167,
     [
      0.16,
      1.281,
      0.36
     ],
     null
    ],
    [
     0.9583,
     [
      0.292,
      1.31,
      0.22
     ],
     null
    ]
   ],
   "source": "Authored from the teachers' descriptions (notes of 13 Dec 2026). Meant to be recognisable, not exact. Not tracked."
  }
 },
 {
  "no": 55,
  "id": "fold-in",
  "code": "R18",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Folding the towel into itself",
   "de": "Das Tuch in sich falten"
  },
  "aka": [
   "Lesson 19 and 26 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "An extra spin tangles the towel on the hand. Untangle by turning back, or by letting go and catching again.",
   "de": "Eine zusätzliche Drehung verheddert das Tuch an der Hand. Lösen durch Zurückdrehen oder durch Loslassen und neu Fangen."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, quarter hold.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q reverse, tangle and untangle",
  "hold": "Q",
  "rule": "reverse",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "in-back",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=tgLsYGSsH7U",
    "title": "Bogdan Albu, lesson 19"
   },
   {
    "url": "https://www.youtube.com/watch?v=WDJqNi7zYRc",
    "title": "Bogdan Albu, lesson 26"
   }
  ]
 },
 {
  "no": 56,
  "id": "super-eight",
  "code": "R19",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 3,
  "heat": 2,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Super 8",
   "de": "Super-Acht"
  },
  "aka": [
   "Super 8 (Aufguss.it)",
   "スーパー8 (Japan)",
   "Super eight (app)",
   "Hungarian 8 ? (Canada)"
  ],
  "desc": {
   "en": "Two turns on one side, and on the second turn carry the towel across the body; mirror. Learn it with the towel rolled, then open. The carry across is the hard part.",
   "de": "Zwei Drehungen auf einer Seite, und bei der zweiten das Tuch vor dem Körper hinübertragen; spiegeln. Erst mit gerolltem Tuch lernen, dann offen. Das Hinübertragen ist der schwere Teil."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, quarter hold.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, Viertelgriff."
  },
  "related": [
   "Poi split-time figure eight",
   "Double nunchaku"
  ],
  "formal": "O·Q ∞S over-under, carried across",
  "hold": "Q",
  "rule": "over-under",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "double-spin",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=aEvYlvmNIjA",
    "title": "AUFGUSS Now #11"
   },
   {
    "url": "https://www.youtube.com/watch?v=MdU5UZeHAGc",
    "title": "Kechichi: Super 8 in 5 minutes"
   },
   {
    "url": "https://www.youtube.com/watch?v=s5ISGmDGMFE",
    "title": "Great Canadian Aufguss Society: Hungarian 8"
   },
   {
    "url": "https://www.youtube.com/watch?v=Un7K5BZAVz8",
    "title": "Aufguss.it 9 – Super 8"
   }
  ],
  "demo": {
   "kind": "keys",
   "grip": "quarter",
   "plane": "W",
   "turns": 4,
   "weave": {
    "yaw": 0.6,
    "width": 0.09
   },
   "speed": 0.35,
   "source": "AUFGUSS Now 11. Hand height and sides read from stills; crossing and tempo settled by Michael comparing bear and video (13 Dec 2026). Not tracked.",
   "keys": [
    [
     0,
     [
      0,
      1.3,
      0.52
     ],
     null
    ],
    [
     0.0208,
     [
      0.07,
      1.2,
      0.489
     ],
     null
    ],
    [
     0.0417,
     [
      0.161,
      1.127,
      0.412
     ],
     null
    ],
    [
     0.0625,
     [
      0.266,
      1.1,
      0.32
     ],
     null
    ],
    [
     0.0833,
     [
      0.354,
      1.127,
      0.237
     ],
     null
    ],
    [
     0.1042,
     [
      0.398,
      1.2,
      0.177
     ],
     null
    ],
    [
     0.125,
     [
      0.413,
      1.3,
      0.155
     ],
     null
    ],
    [
     0.1458,
     [
      0.398,
      1.4,
      0.177
     ],
     null
    ],
    [
     0.1667,
     [
      0.356,
      1.473,
      0.237
     ],
     null
    ],
    [
     0.1875,
     [
      0.3,
      1.5,
      0.32
     ],
     null
    ],
    [
     0.2083,
     [
      0.244,
      1.473,
      0.403
     ],
     null
    ],
    [
     0.2292,
     [
      0.202,
      1.4,
      0.463
     ],
     null
    ],
    [
     0.25,
     [
      0.187,
      1.3,
      0.485
     ],
     null
    ],
    [
     0.2708,
     [
      0.202,
      1.2,
      0.463
     ],
     null
    ],
    [
     0.2917,
     [
      0.244,
      1.127,
      0.403
     ],
     null
    ],
    [
     0.3125,
     [
      0.3,
      1.1,
      0.32
     ],
     null
    ],
    [
     0.3333,
     [
      0.356,
      1.127,
      0.237
     ],
     null
    ],
    [
     0.3542,
     [
      0.398,
      1.2,
      0.177
     ],
     null
    ],
    [
     0.375,
     [
      0.413,
      1.3,
      0.155
     ],
     null
    ],
    [
     0.3958,
     [
      0.398,
      1.4,
      0.177
     ],
     null
    ],
    [
     0.4167,
     [
      0.354,
      1.473,
      0.237
     ],
     null
    ],
    [
     0.4375,
     [
      0.266,
      1.5,
      0.32
     ],
     null
    ],
    [
     0.4583,
     [
      0.161,
      1.473,
      0.412
     ],
     null
    ],
    [
     0.4792,
     [
      0.07,
      1.4,
      0.489
     ],
     null
    ],
    [
     0.5,
     [
      0,
      1.3,
      0.52
     ],
     null
    ],
    [
     0.5208,
     [
      -0.07,
      1.2,
      0.489
     ],
     null
    ],
    [
     0.5417,
     [
      -0.161,
      1.127,
      0.412
     ],
     null
    ],
    [
     0.5625,
     [
      -0.266,
      1.1,
      0.32
     ],
     null
    ],
    [
     0.5833,
     [
      -0.354,
      1.127,
      0.237
     ],
     null
    ],
    [
     0.6042,
     [
      -0.398,
      1.2,
      0.177
     ],
     null
    ],
    [
     0.625,
     [
      -0.413,
      1.3,
      0.155
     ],
     null
    ],
    [
     0.6458,
     [
      -0.398,
      1.4,
      0.177
     ],
     null
    ],
    [
     0.6667,
     [
      -0.356,
      1.473,
      0.237
     ],
     null
    ],
    [
     0.6875,
     [
      -0.3,
      1.5,
      0.32
     ],
     null
    ],
    [
     0.7083,
     [
      -0.244,
      1.473,
      0.403
     ],
     null
    ],
    [
     0.7292,
     [
      -0.202,
      1.4,
      0.463
     ],
     null
    ],
    [
     0.75,
     [
      -0.187,
      1.3,
      0.485
     ],
     null
    ],
    [
     0.7708,
     [
      -0.202,
      1.2,
      0.463
     ],
     null
    ],
    [
     0.7917,
     [
      -0.244,
      1.127,
      0.403
     ],
     null
    ],
    [
     0.8125,
     [
      -0.3,
      1.1,
      0.32
     ],
     null
    ],
    [
     0.8333,
     [
      -0.356,
      1.127,
      0.237
     ],
     null
    ],
    [
     0.8542,
     [
      -0.398,
      1.2,
      0.177
     ],
     null
    ],
    [
     0.875,
     [
      -0.413,
      1.3,
      0.155
     ],
     null
    ],
    [
     0.8958,
     [
      -0.398,
      1.4,
      0.177
     ],
     null
    ],
    [
     0.9167,
     [
      -0.354,
      1.473,
      0.237
     ],
     null
    ],
    [
     0.9375,
     [
      -0.266,
      1.5,
      0.32
     ],
     null
    ],
    [
     0.9583,
     [
      -0.161,
      1.473,
      0.412
     ],
     null
    ],
    [
     0.9792,
     [
      -0.07,
      1.4,
      0.489
     ],
     null
    ]
   ],
   "body": {
    "eR": [
     [
      0.0743,
      -0.2279,
      0.234
     ],
     [
      0.0906,
      -0.2481,
      0.2061
     ],
     [
      0.1123,
      -0.2656,
      0.1705
     ],
     [
      0.1406,
      -0.2762,
      0.1271
     ],
     [
      0.1727,
      -0.2763,
      0.0779
     ],
     [
      0.2038,
      -0.2646,
      0.026
     ],
     [
      0.2282,
      -0.244,
      -0.0242
     ],
     [
      0.2413,
      -0.2228,
      -0.0659
     ],
     [
      0.2435,
      -0.2098,
      -0.0946
     ],
     [
      0.2399,
      -0.2044,
      -0.1137
     ],
     [
      0.2342,
      -0.2057,
      -0.1228
     ],
     [
      0.2322,
      -0.2127,
      -0.1144
     ],
     [
      0.2414,
      -0.2173,
      -0.0822
     ],
     [
      0.2629,
      -0.2058,
      -0.0276
     ],
     [
      0.2829,
      -0.1746,
      0.0411
     ],
     [
      0.2835,
      -0.1389,
      0.112
     ],
     [
      0.2608,
      -0.121,
      0.172
     ],
     [
      0.222,
      -0.1285,
      0.2155
     ],
     [
      0.1754,
      -0.1538,
      0.2404
     ],
     [
      0.1305,
      -0.1842,
      0.2475
     ],
     [
      0.0965,
      -0.2112,
      0.2415
     ],
     [
      0.0775,
      -0.2332,
      0.2277
     ],
     [
      0.0716,
      -0.2525,
      0.2082
     ],
     [
      0.0759,
      -0.2705,
      0.1825
     ],
     [
      0.0895,
      -0.2857,
      0.1503
     ],
     [
      0.1106,
      -0.296,
      0.1113
     ],
     [
      0.1368,
      -0.2986,
      0.066
     ],
     [
      0.1651,
      -0.291,
      0.0163
     ],
     [
      0.1917,
      -0.2725,
      -0.0349
     ],
     [
      0.2121,
      -0.2454,
      -0.0837
     ],
     [
      0.2225,
      -0.218,
      -0.1233
     ],
     [
      0.2241,
      -0.202,
      -0.1455
     ],
     [
      0.2245,
      -0.2001,
      -0.1475
     ],
     [
      0.2317,
      -0.2046,
      -0.129
     ],
     [
      0.2501,
      -0.2021,
      -0.094
     ],
     [
      0.2745,
      -0.185,
      -0.0514
     ],
     [
      0.2953,
      -0.1581,
      -0.0029
     ],
     [
      0.3023,
      -0.1321,
      0.0584
     ],
     [
      0.285,
      -0.1213,
      0.1275
     ],
     [
      0.2456,
      -0.1326,
      0.1852
     ],
     [
      0.1974,
      -0.1578,
      0.2199
     ],
     [
      0.1532,
      -0.1849,
      0.2336
     ],
     [
      0.1198,
      -0.2083,
      0.2334
     ],
     [
      0.0967,
      -0.2286,
      0.225
     ],
     [
      0.0788,
      -0.2488,
      0.21
     ],
     [
      0.0609,
      -0.2684,
      0.191
     ],
     [
      0.0385,
      -0.2856,
      0.1707
     ],
     [
      0.0093,
      -0.2991,
      0.1506
     ],
     [
      -0.0257,
      -0.3075,
      0.1305
     ],
     [
      -0.061,
      -0.3102,
      0.1107
     ],
     [
      -0.0896,
      -0.3093,
      0.0923
     ],
     [
      -0.1068,
      -0.308,
      0.0771
     ],
     [
      -0.1184,
      -0.3061,
      0.0672
     ],
     [
      -0.1316,
      -0.3012,
      0.0647
     ],
     [
      -0.1464,
      -0.2925,
      0.0725
     ],
     [
      -0.1598,
      -0.2786,
      0.0953
     ],
     [
      -0.1658,
      -0.2551,
      0.1401
     ],
     [
      -0.1532,
      -0.2154,
      0.2059
     ],
     [
      -0.1131,
      -0.1639,
      0.2694
     ],
     [
      -0.0555,
      -0.1276,
      0.3047
     ],
     [
      0.0014,
      -0.1227,
      0.3117
     ],
     [
      0.0482,
      -0.1409,
      0.3001
     ],
     [
      0.0827,
      -0.1684,
      0.2775
     ],
     [
      0.1057,
      -0.1945,
      0.2514
     ],
     [
      0.1188,
      -0.2145,
      0.2283
     ],
     [
      0.1221,
      -0.2298,
      0.2109
     ],
     [
      0.1148,
      -0.2447,
      0.198
     ],
     [
      0.0974,
      -0.2602,
      0.1872
     ],
     [
      0.072,
      -0.276,
      0.1757
     ],
     [
      0.0414,
      -0.2907,
      0.1612
     ],
     [
      0.0078,
      -0.3024,
      0.1439
     ],
     [
      -0.0267,
      -0.3096,
      0.1252
     ],
     [
      -0.0613,
      -0.3115,
      0.107
     ],
     [
      -0.0949,
      -0.308,
      0.0915
     ],
     [
      -0.1267,
      -0.2993,
      0.0811
     ],
     [
      -0.1562,
      -0.2859,
      0.0782
     ],
     [
      -0.1818,
      -0.2679,
      0.086
     ],
     [
      -0.2014,
      -0.2446,
      0.1088
     ],
     [
      -0.2091,
      -0.215,
      0.1493
     ],
     [
      -0.1949,
      -0.1814,
      0.2034
     ],
     [
      -0.1541,
      -0.1501,
      0.2568
     ],
     [
      -0.0964,
      -0.1335,
      0.2917
     ],
     [
      -0.0379,
      -0.1388,
      0.3025
     ],
     [
      0.0089,
      -0.1589,
      0.2948
     ],
     [
      0.0401,
      -0.1837,
      0.2773
     ],
     [
      0.0594,
      -0.207,
      0.2566
     ]
    ],
    "eL": [
     [
      -0.1921,
      -0.2694,
      -0.0522
     ],
     [
      -0.1968,
      -0.267,
      -0.0466
     ],
     [
      -0.201,
      -0.2649,
      -0.0405
     ],
     [
      -0.2049,
      -0.2629,
      -0.034
     ],
     [
      -0.2083,
      -0.2609,
      -0.0276
     ],
     [
      -0.2116,
      -0.2588,
      -0.0215
     ],
     [
      -0.2148,
      -0.2566,
      -0.0161
     ],
     [
      -0.218,
      -0.2541,
      -0.0117
     ],
     [
      -0.2215,
      -0.2512,
      -0.0084
     ],
     [
      -0.2252,
      -0.248,
      -0.0062
     ],
     [
      -0.2291,
      -0.2444,
      -0.0052
     ],
     [
      -0.2332,
      -0.2405,
      -0.0052
     ],
     [
      -0.2373,
      -0.2364,
      -0.0057
     ],
     [
      -0.2412,
      -0.2323,
      -0.0065
     ],
     [
      -0.2449,
      -0.2285,
      -0.0072
     ],
     [
      -0.2481,
      -0.225,
      -0.0077
     ],
     [
      -0.2507,
      -0.222,
      -0.0079
     ],
     [
      -0.2529,
      -0.2196,
      -0.0076
     ],
     [
      -0.2545,
      -0.2177,
      -0.0071
     ],
     [
      -0.2557,
      -0.2163,
      -0.0063
     ],
     [
      -0.2565,
      -0.2154,
      -0.0055
     ],
     [
      -0.2569,
      -0.2149,
      -0.0048
     ],
     [
      -0.2571,
      -0.2147,
      -0.0043
     ],
     [
      -0.257,
      -0.2148,
      -0.0042
     ],
     [
      -0.2569,
      -0.215,
      -0.0047
     ],
     [
      -0.2566,
      -0.2152,
      -0.006
     ],
     [
      -0.2564,
      -0.2155,
      -0.008
     ],
     [
      -0.2561,
      -0.2157,
      -0.011
     ],
     [
      -0.2558,
      -0.2158,
      -0.0147
     ],
     [
      -0.2554,
      -0.216,
      -0.0193
     ],
     [
      -0.2548,
      -0.2161,
      -0.0245
     ],
     [
      -0.254,
      -0.2164,
      -0.0302
     ],
     [
      -0.2528,
      -0.2168,
      -0.0362
     ],
     [
      -0.2513,
      -0.2175,
      -0.0422
     ],
     [
      -0.2493,
      -0.2185,
      -0.0481
     ],
     [
      -0.2469,
      -0.22,
      -0.0536
     ],
     [
      -0.2439,
      -0.2221,
      -0.0584
     ],
     [
      -0.2404,
      -0.2248,
      -0.0624
     ],
     [
      -0.2364,
      -0.2282,
      -0.0654
     ],
     [
      -0.2317,
      -0.2323,
      -0.0674
     ],
     [
      -0.2265,
      -0.2372,
      -0.0682
     ],
     [
      -0.2207,
      -0.2426,
      -0.0681
     ],
     [
      -0.2144,
      -0.2486,
      -0.067
     ],
     [
      -0.2074,
      -0.2548,
      -0.0652
     ],
     [
      -0.2012,
      -0.2591,
      -0.0677
     ],
     [
      -0.1948,
      -0.2634,
      -0.07
     ],
     [
      -0.1881,
      -0.2676,
      -0.0722
     ],
     [
      -0.1815,
      -0.2715,
      -0.0746
     ],
     [
      -0.1749,
      -0.2751,
      -0.0773
     ],
     [
      -0.1685,
      -0.2781,
      -0.0805
     ],
     [
      -0.1624,
      -0.2807,
      -0.0842
     ],
     [
      -0.1565,
      -0.2826,
      -0.0885
     ],
     [
      -0.151,
      -0.2841,
      -0.0934
     ],
     [
      -0.1459,
      -0.2849,
      -0.0988
     ],
     [
      -0.1411,
      -0.2853,
      -0.1045
     ],
     [
      -0.1366,
      -0.2853,
      -0.1104
     ],
     [
      -0.1326,
      -0.2849,
      -0.1161
     ],
     [
      -0.1288,
      -0.2844,
      -0.1215
     ],
     [
      -0.1254,
      -0.2838,
      -0.1264
     ],
     [
      -0.1224,
      -0.2832,
      -0.1305
     ],
     [
      -0.1197,
      -0.2829,
      -0.1336
     ],
     [
      -0.1175,
      -0.2828,
      -0.1357
     ],
     [
      -0.1156,
      -0.2831,
      -0.1367
     ],
     [
      -0.1142,
      -0.2838,
      -0.1366
     ],
     [
      -0.1132,
      -0.2848,
      -0.1353
     ],
     [
      -0.1128,
      -0.286,
      -0.133
     ],
     [
      -0.1128,
      -0.2875,
      -0.1299
     ],
     [
      -0.1133,
      -0.289,
      -0.126
     ],
     [
      -0.1143,
      -0.2904,
      -0.1217
     ],
     [
      -0.1159,
      -0.2917,
      -0.1171
     ],
     [
      -0.1179,
      -0.2927,
      -0.1126
     ],
     [
      -0.1204,
      -0.2932,
      -0.1083
     ],
     [
      -0.1235,
      -0.2934,
      -0.1044
     ],
     [
      -0.127,
      -0.2931,
      -0.101
     ],
     [
      -0.1309,
      -0.2923,
      -0.0982
     ],
     [
      -0.1353,
      -0.2911,
      -0.0958
     ],
     [
      -0.1401,
      -0.2894,
      -0.0939
     ],
     [
      -0.1453,
      -0.2875,
      -0.0921
     ],
     [
      -0.1506,
      -0.2853,
      -0.0903
     ],
     [
      -0.1562,
      -0.2829,
      -0.0883
     ],
     [
      -0.1619,
      -0.2805,
      -0.0857
     ],
     [
      -0.1675,
      -0.2782,
      -0.0825
     ],
     [
      -0.173,
      -0.276,
      -0.0783
     ],
     [
      -0.1783,
      -0.274,
      -0.0732
     ],
     [
      -0.1833,
      -0.2722,
      -0.0671
     ],
     [
      -0.1879,
      -0.2707,
      -0.0601
     ]
    ],
    "hL": [
     [
      -0.325,
      0.967,
      0.2313
     ],
     [
      -0.3346,
      0.9621,
      0.2312
     ],
     [
      -0.3442,
      0.9571,
      0.2313
     ],
     [
      -0.3538,
      0.9523,
      0.2316
     ],
     [
      -0.3632,
      0.948,
      0.2318
     ],
     [
      -0.3725,
      0.9444,
      0.2318
     ],
     [
      -0.3816,
      0.9417,
      0.2315
     ],
     [
      -0.3903,
      0.9402,
      0.2309
     ],
     [
      -0.3988,
      0.94,
      0.23
     ],
     [
      -0.4068,
      0.941,
      0.2287
     ],
     [
      -0.4143,
      0.9432,
      0.2274
     ],
     [
      -0.4212,
      0.9465,
      0.2261
     ],
     [
      -0.4274,
      0.9507,
      0.2251
     ],
     [
      -0.4329,
      0.9554,
      0.2247
     ],
     [
      -0.4376,
      0.9604,
      0.225
     ],
     [
      -0.4413,
      0.9654,
      0.2261
     ],
     [
      -0.444,
      0.9702,
      0.2278
     ],
     [
      -0.4459,
      0.9745,
      0.2302
     ],
     [
      -0.4469,
      0.9782,
      0.2328
     ],
     [
      -0.447,
      0.9812,
      0.2355
     ],
     [
      -0.4464,
      0.9835,
      0.2382
     ],
     [
      -0.445,
      0.9852,
      0.2406
     ],
     [
      -0.443,
      0.9865,
      0.2427
     ],
     [
      -0.4402,
      0.9875,
      0.2444
     ],
     [
      -0.4368,
      0.9884,
      0.2457
     ],
     [
      -0.4325,
      0.9895,
      0.2465
     ],
     [
      -0.4275,
      0.991,
      0.247
     ],
     [
      -0.4217,
      0.9931,
      0.2471
     ],
     [
      -0.415,
      0.9961,
      0.2469
     ],
     [
      -0.4075,
      0.9999,
      0.2466
     ],
     [
      -0.3992,
      1.0047,
      0.2462
     ],
     [
      -0.3902,
      1.0103,
      0.2457
     ],
     [
      -0.3806,
      1.0167,
      0.2452
     ],
     [
      -0.3704,
      1.0237,
      0.2447
     ],
     [
      -0.3598,
      1.031,
      0.2442
     ],
     [
      -0.3488,
      1.0384,
      0.2439
     ],
     [
      -0.3376,
      1.0455,
      0.2439
     ],
     [
      -0.3262,
      1.052,
      0.2443
     ],
     [
      -0.3148,
      1.0577,
      0.2451
     ],
     [
      -0.3034,
      1.0624,
      0.2465
     ],
     [
      -0.2921,
      1.066,
      0.2485
     ],
     [
      -0.281,
      1.0684,
      0.2511
     ],
     [
      -0.2702,
      1.0697,
      0.2542
     ],
     [
      -0.2597,
      1.07,
      0.2578
     ],
     [
      -0.2544,
      1.0675,
      0.2562
     ],
     [
      -0.2494,
      1.0645,
      0.2548
     ],
     [
      -0.245,
      1.0611,
      0.2533
     ],
     [
      -0.241,
      1.0576,
      0.2517
     ],
     [
      -0.2375,
      1.0543,
      0.2497
     ],
     [
      -0.2345,
      1.0514,
      0.2473
     ],
     [
      -0.232,
      1.049,
      0.2443
     ],
     [
      -0.23,
      1.0472,
      0.2407
     ],
     [
      -0.2285,
      1.0461,
      0.2366
     ],
     [
      -0.2275,
      1.0455,
      0.2319
     ],
     [
      -0.227,
      1.0454,
      0.2269
     ],
     [
      -0.227,
      1.0455,
      0.2217
     ],
     [
      -0.2274,
      1.0457,
      0.2164
     ],
     [
      -0.2282,
      1.0457,
      0.2112
     ],
     [
      -0.2294,
      1.0454,
      0.2064
     ],
     [
      -0.231,
      1.0444,
      0.2021
     ],
     [
      -0.2328,
      1.0426,
      0.1984
     ],
     [
      -0.2348,
      1.04,
      0.1954
     ],
     [
      -0.2369,
      1.0364,
      0.1933
     ],
     [
      -0.2392,
      1.0319,
      0.192
     ],
     [
      -0.2416,
      1.0266,
      0.1915
     ],
     [
      -0.2442,
      1.0206,
      0.1918
     ],
     [
      -0.2468,
      1.0142,
      0.1927
     ],
     [
      -0.2496,
      1.0076,
      0.1941
     ],
     [
      -0.2525,
      1.001,
      0.1958
     ],
     [
      -0.2556,
      0.9948,
      0.1978
     ],
     [
      -0.2588,
      0.989,
      0.1998
     ],
     [
      -0.2621,
      0.9841,
      0.2017
     ],
     [
      -0.2655,
      0.98,
      0.2033
     ],
     [
      -0.2691,
      0.9769,
      0.2047
     ],
     [
      -0.2728,
      0.9747,
      0.2058
     ],
     [
      -0.2766,
      0.9735,
      0.2067
     ],
     [
      -0.2805,
      0.973,
      0.2074
     ],
     [
      -0.2845,
      0.9731,
      0.208
     ],
     [
      -0.2887,
      0.9736,
      0.2087
     ],
     [
      -0.2929,
      0.9741,
      0.2097
     ],
     [
      -0.2972,
      0.9746,
      0.211
     ],
     [
      -0.3016,
      0.9748,
      0.2128
     ],
     [
      -0.3061,
      0.9744,
      0.2152
     ],
     [
      -0.3108,
      0.9735,
      0.2183
     ],
     [
      -0.3154,
      0.9719,
      0.2221
     ],
     [
      -0.3202,
      0.9697,
      0.2264
     ]
    ],
    "lean": [
     0.132,
     0.185,
     0.236,
     0.286,
     0.335,
     0.382,
     0.427,
     0.47,
     0.51,
     0.548,
     0.582,
     0.614,
     0.642,
     0.667,
     0.688,
     0.705,
     0.719,
     0.729,
     0.735,
     0.737,
     0.735,
     0.73,
     0.72,
     0.706,
     0.689,
     0.668,
     0.644,
     0.616,
     0.585,
     0.55,
     0.513,
     0.473,
     0.43,
     0.386,
     0.339,
     0.29,
     0.24,
     0.188,
     0.136,
     0.083,
     0.029,
     -0.025,
     -0.079,
     -0.132,
     -0.185,
     -0.236,
     -0.286,
     -0.335,
     -0.382,
     -0.427,
     -0.47,
     -0.51,
     -0.548,
     -0.582,
     -0.614,
     -0.642,
     -0.667,
     -0.688,
     -0.705,
     -0.719,
     -0.729,
     -0.735,
     -0.737,
     -0.735,
     -0.73,
     -0.72,
     -0.706,
     -0.689,
     -0.668,
     -0.644,
     -0.616,
     -0.585,
     -0.55,
     -0.513,
     -0.473,
     -0.43,
     -0.386,
     -0.339,
     -0.29,
     -0.24,
     -0.188,
     -0.136,
     -0.083,
     -0.029,
     0.025,
     0.079
    ],
    "source": "body solver (ChatGPT), authored whole-body IK from the app hand keys"
   }
  },
  "clip": {
   "id": "Un7K5BZAVz8",
   "start": 32.8,
   "end": 35.2,
   "credit": "Aufguss.it",
   "check": true
  }
 },
 {
  "no": 57,
  "id": "shachi",
  "code": "R20",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Shachi (orca)",
   "de": "Shachi (Orca)"
  },
  "aka": [
   "シャチ (Japan)"
  ],
  "desc": {
   "en": "Named only: Super 8 is said to unlock it.",
   "de": "Nur genannt: Die Super-Acht soll sie freischalten."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, quarter hold.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "?",
  "hold": "Q",
  "rule": "over-under",
  "state": "q1",
  "source": "name",
  "from": {
   "id": "super-eight",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=aEvYlvmNIjA",
    "title": "AUFGUSS Now #11"
   }
  ]
 },
 {
  "no": 58,
  "id": "finger-twirl",
  "code": "R21",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Twirling",
   "de": "Twirling"
  },
  "aka": [
   "トワリング (Twirling) (Japan)",
   "Lesson 27 (no name) (Bogdan)",
   "Finger twirl (app)"
  ],
  "desc": {
   "en": "The towel turns around the index finger while the fingers change sides. Only two hand shapes alternate. Three in a row for a beginner, ten for an advanced waver.",
   "de": "Das Tuch dreht um den Zeigefinger, während die Finger die Seite wechseln. Nur zwei Handformen wechseln sich ab. Drei am Stück für Einsteiger, zehn für Fortgeschrittene."
  },
  "use": {
   "en": "Fingers as the swivel. Held as: one hand, quarter hold.",
   "de": "Finger als Drehgelenk. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○ fingers",
  "hold": "Q",
  "rule": "fingers",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=ZkyMIK1DQ38",
    "title": "Bogdan Albu, lesson 27"
   },
   {
    "url": "https://www.youtube.com/watch?v=k6o3zRlHOMY",
    "title": "AUFGUSS Now #22"
   },
   {
    "url": "https://www.youtube.com/watch?v=J5-KKZZsc7M",
    "title": "Finger twirl – Aufguss waving (with slow motion)"
   }
  ]
 },
 {
  "no": 59,
  "id": "pre-wind",
  "code": "R22",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Pre-wound spin behind the back",
   "de": "Vorgespannte Drehung hinter dem Rücken"
  },
  "aka": [
   "Lesson 33 and 34 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "The hand would end badly twisted behind the back, so add a twist the other way first. Unwind afterwards with one more spin in front.",
   "de": "Die Hand würde hinter dem Rücken stark verdreht enden, also zuerst eine Drehung in die Gegenrichtung geben. Danach mit einer weiteren Drehung vorn auflösen."
  },
  "use": {
   "en": "Pre-wind. Held as: one hand, quarter hold.",
   "de": "Vorspannen. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○○ wrap, pre-wind",
  "hold": "Q",
  "rule": "pre-wind",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "double-spin",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=jRwHI4brpis",
    "title": "Bogdan Albu, lesson 33"
   },
   {
    "url": "https://www.youtube.com/watch?v=PgdZdDmWN94",
    "title": "Bogdan Albu, lesson 34"
   }
  ]
 },
 {
  "no": 60,
  "id": "hand-to-hand",
  "code": "R23",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Hand-to-hand spin with a body turn",
   "de": "Drehung von Hand zu Hand mit Körperdrehung"
  },
  "aka": [
   "Lesson 12 and 66 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Catch with the other hand while the towel keeps spinning in its plane and the body turns. The helping hand only bridges.",
   "de": "Mit der anderen Hand fangen, während das Tuch in seiner Ebene weiterdreht und der Körper sich dreht. Die helfende Hand überbrückt nur."
  },
  "use": {
   "en": "Handover. Held as: one hand, quarter hold.",
   "de": "Handwechsel. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q ○ handover + body turn",
  "hold": "Q",
  "rule": "handover",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "double-spin",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=tzdcje3MC0c",
    "title": "Bogdan Albu, lesson 12"
   },
   {
    "url": "https://www.youtube.com/watch?v=DEDT4nW3aNk",
    "title": "Bogdan Albu, lesson 66"
   }
  ]
 },
 {
  "no": 61,
  "id": "under-leg",
  "code": "R24",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Under the leg",
   "de": "Unter dem Bein"
  },
  "aka": [
   "Lesson 28 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Take the towel under a raised straight leg and catch with the other hand. An extra spin behind opens it for the next grip.",
   "de": "Das Tuch unter dem gestreckten, gehobenen Bein durchführen und mit der anderen Hand fangen. Eine Extradrehung hinten öffnet es für den nächsten Griff."
  },
  "use": {
   "en": "Handover. Held as: one hand, quarter hold.",
   "de": "Handwechsel. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q pass under the leg",
  "hold": "Q",
  "rule": "handover",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "hand-to-hand",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=KeFXD9O2C3I",
    "title": "Bogdan Albu, lesson 28"
   }
  ]
 },
 {
  "no": 62,
  "id": "finger-corner",
  "code": "R25",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Finger-guided corner",
   "de": "Ecke mit den Fingern führen"
  },
  "aka": [
   "Lesson 20 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Hold further in, and guide a corner inside or outside with the fingers.",
   "de": "Weiter innen greifen und eine Ecke mit den Fingern nach innen oder außen führen."
  },
  "use": {
   "en": "Fingers as the swivel. Held as: one hand, quarter hold.",
   "de": "Finger als Drehgelenk. Griff: Eine Hand, Viertelgriff."
  },
  "related": [],
  "formal": "O·Q + corner on the fingers",
  "hold": "Q",
  "rule": "fingers",
  "state": "q1",
  "source": "sourced",
  "from": {
   "id": "finger-twirl",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=7hGA44NiwgY",
    "title": "Bogdan Albu, lesson 20"
   }
  ]
 },
 {
  "no": 63,
  "id": "centre-spin",
  "code": "R26",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Centred spin",
   "de": "Zentrierte Drehung"
  },
  "aka": [
   "Lesson 25 (no name) (Bogdan)",
   "time-stopping spin (Bogdan's phrase)"
  ],
  "desc": {
   "en": "Caught 30 to 40% in, the towel spins around one centre. Near the short side it wobbles. Used for fast waving, and slowly to make the music seem to stop.",
   "de": "30 bis 40 % von der Kante gefangen, dreht das Tuch um einen Punkt. Nahe der kurzen Seite eiert es. Für schnelles Wedeln, und langsam, damit die Musik stillzustehen scheint."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: one hand, near the middle.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Eine Hand, nahe der Mitte."
  },
  "related": [],
  "formal": "O·T ○ in one spot",
  "hold": "T",
  "rule": "over-under",
  "state": "t1",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=H96nnpg6HZE",
    "title": "Bogdan Albu, lesson 25"
   },
   {
    "url": "https://www.youtube.com/watch?v=Q6t9j-vHizk",
    "title": "Bogdan Albu, lesson 32"
   },
   {
    "url": "https://www.youtube.com/watch?v=PgdZdDmWN94",
    "title": "Bogdan Albu, lesson 34"
   }
  ]
 },
 {
  "no": 64,
  "id": "plate",
  "code": "R27",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 1,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Pizza on the finger",
   "de": "Pizza auf dem Finger"
  },
  "aka": [
   "Jonglierteller (Visar B)",
   "Pizza (app, and the saunas Michael knows)",
   "Plate (this map)"
  ],
  "desc": {
   "en": "The open towel spins flat on a raised finger like a spinning top. Start with a normal rotation held at the edge, throw it up, and put the finger in from underneath; small circles of the finger keep it going. Some drive it with both hands in turn, two touches per turn (seen by Michael in the sauna).",
   "de": "Das offene Tuch dreht flach auf einem erhobenen Finger wie ein Kreisel. Mit einer normalen Drehung am Rand beginnen, hochwerfen und den Finger von unten hineinstecken; kleine Kreise des Fingers halten es in Gang. Manche treiben es abwechselnd mit beiden Händen an, zwei Berührungen pro Drehung."
  },
  "use": {
   "en": "Fingers as the swivel. Held as: one hand, near the middle.",
   "de": "Finger als Drehgelenk. Griff: Eine Hand, nahe der Mitte."
  },
  "related": [
   "Pizza dough tossing",
   "Spinning skirt",
   "Plate spinning"
  ],
  "formal": "O·X ○H point",
  "hold": "X",
  "rule": "fingers",
  "state": "t1",
  "source": "sourced",
  "from": {
   "id": "centre-spin",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=KVtsNNJJV5I",
    "title": "Visar B, Show 23: Jonglierteller (juggling plate)"
   }
  ],
  "demo": {
   "kind": "flatspin",
   "speed": 1.6
  }
 },
 {
  "no": 65,
  "id": "pizza-vb",
  "code": "R28",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Upright dough spin",
   "de": "Teig-Drehung aufrecht"
  },
  "aka": [
   "Pizza (Visar B)"
  ],
  "desc": {
   "en": "A folded towel spun about its own centre in an upright plane in front of the chest; one hand supports, the other flicks the edge.",
   "de": "Ein gefaltetes Tuch dreht aufrecht vor der Brust um die eigene Mitte; eine Hand stützt, die andere schnippt die Kante. Bei Visar B heißt das Pizza."
  },
  "use": {
   "en": "Handover. Held as: one hand, near the middle.",
   "de": "Handwechsel. Griff: Eine Hand, nahe der Mitte."
  },
  "related": [],
  "formal": "H·X ○F, two hands flick",
  "hold": "X",
  "rule": "handover",
  "state": "t1",
  "source": "sourced",
  "from": {
   "id": "plate",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=ha-zhNKo5wU",
    "title": "Visar B, Show 24: Pizza"
   }
  ]
 },
 {
  "no": 66,
  "id": "propeller-vb",
  "code": "R29",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Baton",
   "de": "Stab-Propeller"
  },
  "aka": [
   "Propeller (Visar B)"
  ],
  "desc": {
   "en": "The towel rolled into a baton and spun around both hands; wrists roll over and under each other.",
   "de": "Das Tuch zum Stab gerollt und um beide Hände gedreht; die Handgelenke rollen über- und untereinander. Bei Visar B heißt das Propeller."
  },
  "use": {
   "en": "Handover. Held as: one hand, near the middle.",
   "de": "Handwechsel. Griff: Eine Hand, nahe der Mitte."
  },
  "related": [],
  "formal": "R·M ○ two hands at the middle",
  "hold": "M",
  "rule": "handover",
  "state": "t1",
  "source": "sourced",
  "from": {
   "id": "pizza-vb",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=d5hFZ8SABgs",
    "title": "Visar B, Event 8: Propeller"
   }
  ]
 },
 {
  "no": 67,
  "id": "twirl",
  "code": "R30",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Twirl (pirouette)",
   "de": "Pirouette (Twirl)"
  },
  "aka": [
   "Twirl (app)",
   "Pirouette (app (DE))"
  ],
  "desc": {
   "en": "The app's entry does not say whether the body or the towel turns. Bogdan 37 and 50 cover the body turn.",
   "de": "Der App-Eintrag sagt nicht, ob sich Körper oder Tuch dreht. Die Körperdrehung zeigt Bogdan in Lektion 37 und 50."
  },
  "use": {
   "en": "Body turn or wrap. Held as: one hand, quarter hold.",
   "de": "Körperdrehung oder Wickel. Griff: Eine Hand, Viertelgriff."
  },
  "related": [
   "Ballet pirouette (spotting)",
   "Baton twirling"
  ],
  "formal": "?",
  "hold": "Q",
  "rule": "body",
  "state": "q1",
  "source": "none",
  "from": null,
  "videos": []
 },
 {
  "no": 68,
  "id": "disco",
  "code": "R31",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 2,
  "heat": 2,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Disco",
   "de": "Disco"
  },
  "aka": [
   "Disco (app)"
  ],
  "desc": {
   "en": "No source found.",
   "de": "Keine Quelle gefunden."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, at the end.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, am Ende."
  },
  "related": [
   "Disco dance"
  ],
  "formal": "?",
  "hold": "C",
  "rule": "cone",
  "state": "c1",
  "source": "none",
  "from": null,
  "videos": []
 },
 {
  "no": 69,
  "id": "curls",
  "code": "R32",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Curls",
   "de": "Curls"
  },
  "aka": [
   "Curls (app, Nordic tier list)"
  ],
  "desc": {
   "en": "A name from a tier list. The Nordic video shows one-hand curls toward the hip out of the X.",
   "de": "Ein Name aus einer Rangliste. Das nordische Video zeigt Einhand-Curls zur Hüfte aus dem X."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, at the end.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "?",
  "hold": "C",
  "rule": "reverse",
  "state": "c1",
  "source": "none",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=9PxUf3MQp_g",
    "title": "The Dirty copter (+ tier list)"
   },
   {
    "url": "https://www.youtube.com/watch?v=HN63qiPv45o",
    "title": "Show Aufguss: advanced techniques"
   }
  ]
 },
 {
  "no": 70,
  "id": "snake",
  "code": "R33",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Snake",
   "de": "Schlange"
  },
  "aka": [
   "Snake (app)",
   "Schlange (app (DE))"
  ],
  "desc": {
   "en": "No source found.",
   "de": "Keine Quelle gefunden."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: one hand, at the end.",
   "de": "Umkehr: auf- und abwickeln. Griff: Eine Hand, am Ende."
  },
  "related": [
   "Ribbon snakes"
  ],
  "formal": "?",
  "hold": "C",
  "rule": "reverse",
  "state": "c1",
  "source": "none",
  "from": null,
  "videos": []
 },
 {
  "no": 71,
  "id": "fishing",
  "code": "R34",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Fishing",
   "de": "Angeln"
  },
  "aka": [
   "Fishing (app)",
   "Angeln (app (DE))"
  ],
  "desc": {
   "en": "A name from a tier list.",
   "de": "Ein Name aus einer Rangliste."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: one hand, at the end.",
   "de": "Kegel: das Tuch als Seil. Griff: Eine Hand, am Ende."
  },
  "related": [],
  "formal": "?",
  "hold": "C",
  "rule": "cone",
  "state": "c1",
  "source": "none",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=9PxUf3MQp_g",
    "title": "The Dirty copter (+ tier list)"
   },
   {
    "url": "https://www.youtube.com/watch?v=HN63qiPv45o",
    "title": "Show Aufguss: advanced techniques"
   }
  ]
 },
 {
  "no": 72,
  "id": "heli-2",
  "code": "R35·2T",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "spread",
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Two helicopters",
   "de": "Zwei Helikopter"
  },
  "aka": [
   "Helikopter (Visar B)"
  ],
  "desc": {
   "en": "One diagonally folded towel in each hand, both circling overhead.",
   "de": "Je ein diagonal gefaltetes Tuch pro Hand, beide kreisen über Kopf. Bei Visar B heißt das Helikopter."
  },
  "use": {
   "en": "Cone: the towel as a rope. Held as: two towels.",
   "de": "Kegel: das Tuch als Seil. Griff: Zwei Tücher."
  },
  "related": [],
  "formal": "D×2·C ○H cone",
  "hold": "C",
  "rule": "cone",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "propeller",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=F7OxOAWAOsg",
    "title": "Visar B, Event 16: Helikopter"
   }
  ]
 },
 {
  "no": 73,
  "id": "acht-kreuz",
  "code": "R36·2T",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Eight-cross",
   "de": "Acht-Kreuz"
  },
  "aka": [
   "Acht-Kreuz (Visar B)"
  ],
  "desc": {
   "en": "Two towels drawing eights at the same time, arms crossing near the chest.",
   "de": "Zwei Tücher zeichnen gleichzeitig Achten, die Arme kreuzen vor der Brust."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: two towels.",
   "de": "Umkehr: auf- und abwickeln. Griff: Zwei Tücher."
  },
  "related": [],
  "formal": "D×2·C ∞F reverse, together",
  "hold": "C",
  "rule": "reverse",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "eight",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=lmSozrYvsXk",
    "title": "Visar B, Show 26: Acht-Kreuz (eight-cross)"
   }
  ]
 },
 {
  "no": 74,
  "id": "double-eight",
  "code": "R37·2T",
  "level": 2,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 2,
  "heat": 2,
  "show": 2,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Double eight (two towels)",
   "de": "Doppelte Acht (zwei Tücher)"
  },
  "aka": [
   "Doppelte Acht (Visar B)",
   "Double eight (app)"
  ],
  "desc": {
   "en": "Two towels, the eights out of phase. Not two eights in a row, as the app had it.",
   "de": "Zwei Tücher, die Achten versetzt. Nicht zwei Achten hintereinander, wie die App es hatte."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: two towels.",
   "de": "Umkehr: auf- und abwickeln. Griff: Zwei Tücher."
  },
  "related": [
   "Nunchaku continuous figure eights",
   "Poi"
  ],
  "formal": "D×2·C ∞F reverse, half a cycle apart",
  "hold": "C",
  "rule": "reverse",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "acht-kreuz",
   "op": "ALT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=pkwemqck_74",
    "title": "Visar B, Show 27: Doppelte Acht (double eight)"
   }
  ]
 },
 {
  "no": 75,
  "id": "maikaefer",
  "code": "S38·2T",
  "level": 3,
  "family": "sail",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 2,
  "heat": 2,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Cockchafer",
   "de": "Maikäfer"
  },
  "aka": [
   "Maikäfer (Visar B)",
   "Cockchafer (app)"
  ],
  "desc": {
   "en": "Two towels flapping like wings, with a knee bend on each flap.",
   "de": "Zwei Tücher schlagen wie Flügel, mit Kniebeuge bei jedem Schlag."
  },
  "use": {
   "en": "Hands together. Held as: two towels.",
   "de": "Hände gemeinsam. Griff: Zwei Tücher."
  },
  "related": [],
  "formal": "D×2·C ⌒ mirrored flaps",
  "hold": "C",
  "rule": "mirror",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "flag",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=LuS99UsRARs",
    "title": "Visar B, Show 28: Maikäfer (cockchafer)"
   }
  ]
 },
 {
  "no": 76,
  "id": "sun-moon",
  "code": "R38·2T",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "The Sun and the Moon",
   "de": "Sonne und Mond"
  },
  "aka": [
   "The Sun and the Moon (Aufguss.it (Riku Suzuki))"
  ],
  "desc": {
   "en": "Two towels taken behind the body in turn. Shown by Riku Suzuki at the Japanese championship.",
   "de": "Zwei Tücher, abwechselnd hinter den Körper geführt. Von Riku Suzuki bei der japanischen Meisterschaft gezeigt."
  },
  "use": {
   "en": "Body turn or wrap. Held as: two towels.",
   "de": "Körperdrehung oder Wickel. Griff: Zwei Tücher."
  },
  "related": [],
  "formal": "O×2·C ○ wrap, half a cycle apart",
  "hold": "C",
  "rule": "body",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "around-the-moon",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=agd4_WO0fRE",
    "title": "Aufguss.it 53: The Sun and the Moon"
   }
  ]
 },
 {
  "no": 77,
  "id": "japanese-snake",
  "code": "R39·2T",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 2,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Japan Snake",
   "de": "Japanische Schlange"
  },
  "aka": [
   "Japan Snake (Aufguss.it)",
   "Japanese snake (app)"
  ],
  "desc": {
   "en": "Two towels rolled into one cylinder, an eight with the roll, then both unroll at once.",
   "de": "Zwei Tücher zu einem Zylinder gerollt, eine Acht mit der Rolle, dann rollen beide gleichzeitig ab."
  },
  "use": {
   "en": "Reverse: wind and unwind. Held as: two towels.",
   "de": "Umkehr: auf- und abwickeln. Griff: Zwei Tücher."
  },
  "related": [
   "Ribbon snakes",
   "Water sleeves"
  ],
  "formal": "O×2 rolled ∞ → unroll → double pizza",
  "hold": "M",
  "rule": "reverse",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "eight",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=hf6EesA_Sbw",
    "title": "Aufguss.it 8: Japan Snake"
   }
  ]
 },
 {
  "no": 78,
  "id": "double-pizza",
  "code": "R40·2T",
  "level": 3,
  "family": "spin",
  "tool": "towel",
  "hands": 2,
  "towels": 2,
  "air": 2,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Double pizza",
   "de": "Doppel-Pizza"
  },
  "aka": [
   "Double Pizza (Aufguss.it)",
   "Doppel-Pizza (app (DE))"
  ],
  "desc": {
   "en": "One open towel spinning in each hand. The end of the Japan Snake.",
   "de": "In jeder Hand dreht ein offenes Tuch. Das Ende der Japanischen Schlange."
  },
  "use": {
   "en": "Over-under: two turns per cycle. Held as: two towels.",
   "de": "Drüber-drunter: zwei Drehungen pro Zyklus. Griff: Zwei Tücher."
  },
  "related": [
   "Poi butterfly",
   "Double plate spinning"
  ],
  "formal": "O×2·Q ○○ over-under",
  "hold": "Q",
  "rule": "over-under",
  "state": "two",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "DOUBLE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=hf6EesA_Sbw",
    "title": "Aufguss.it 8: Japan Snake"
   }
  ]
 },
 {
  "no": 79,
  "id": "throw-pizza",
  "code": "T1",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw from the pizza",
   "de": "Wurf aus der Pizza"
  },
  "aka": [
   "Lesson 13 (no name) (Bogdan)",
   "ピザ投げ, Pizzara throw (Japan)"
  ],
  "desc": {
   "en": "Release on the way up. Two turns bring the same point back to the hand. A slow spin wobbles. Japan: strike a pose with the arm up and catch with that hand.",
   "de": "Auf dem Weg nach oben loslassen. Nach zwei Drehungen kommt derselbe Punkt zurück in die Hand. Langsame Drehung eiert. In Japan: Pose mit erhobenem Arm, mit dieser Hand fangen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q ↑2 → Q",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "pizza",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=1m8ydQ_445w",
    "title": "Bogdan Albu, lesson 13"
   },
   {
    "url": "https://www.youtube.com/watch?v=gTryAwrchco",
    "title": "AUFGUSS Now #24"
   }
  ]
 },
 {
  "no": 80,
  "id": "throw-revpizza",
  "code": "T2",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Reverse-pizza throw",
   "de": "Wurf aus der umgekehrten Pizza"
  },
  "aka": [
   "逆ピザ投げ (Japan)"
  ],
  "desc": {
   "en": "The basic throw in Japan. Lay the towel on the finger pads and flick. It should come back in front of you. Released too early it goes behind you; practise at 45 degrees.",
   "de": "Der Grundwurf in Japan. Das Tuch auf die Fingerkuppen legen und schnippen. Es soll vor dir zurückkommen. Zu früh losgelassen fliegt es hinter dich; im 45-Grad-Winkel üben."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q ↑ → front",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "pizza-rev",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=hUHqmJTJ4Bg",
    "title": "AUFGUSS Now #21"
   }
  ]
 },
 {
  "no": 81,
  "id": "throw-other",
  "code": "T3",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw to the other hand",
   "de": "Wurf in die andere Hand"
  },
  "aka": [
   "Lesson 14 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "One turn, release on the second; it falls into the other hand at the same spot.",
   "de": "Eine Drehung, bei der zweiten loslassen; es fällt an derselben Stelle in die andere Hand."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q ↑ → Q, other hand",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=cPcWmbGW7gc",
    "title": "Bogdan Albu, lesson 14"
   }
  ]
 },
 {
  "no": 82,
  "id": "throw-2to1",
  "code": "T4",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw from two hands into one",
   "de": "Wurf aus zwei Händen in eine"
  },
  "aka": [
   "Lesson 17 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Throw one corner while the towel stays straight; catch at the quarter point. Changes the grip without a stop.",
   "de": "Eine Ecke werfen, während das Tuch gerade bleibt; am Viertelpunkt fangen. Wechselt den Griff ohne Stopp."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·CC ↑ → Q",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "shovel",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=YBf2gsu2Ayc",
    "title": "Bogdan Albu, lesson 17"
   }
  ]
 },
 {
  "no": 83,
  "id": "release-turn",
  "code": "T5",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Release behind, catch on the way up",
   "de": "Hinten loslassen, im Aufsteigen fangen"
  },
  "aka": [
   "Lesson 9 and 18 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "The first release in Bogdan's course. Give an impulse so it spins, or it flops.",
   "de": "Das erste Loslassen in Bogdans Kurs. Einen Impuls geben, damit es dreht, sonst fällt es zusammen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·CC → ↑ → CC",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "side-open",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=42ODmLUz0nA",
    "title": "Bogdan Albu, lesson 9"
   },
   {
    "url": "https://www.youtube.com/watch?v=oxbPiIwzINQ",
    "title": "Bogdan Albu, lesson 18"
   }
  ]
 },
 {
  "no": 84,
  "id": "throw-centre",
  "code": "T6",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw from the centred spin",
   "de": "Wurf aus der zentrierten Drehung"
  },
  "aka": [
   "Lesson 22 and 24 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Release on the second rotation when the short edge is up; catch at the same spot and keep the speed.",
   "de": "Bei der zweiten Drehung loslassen, wenn die kurze Kante oben ist; an derselben Stelle fangen und das Tempo halten."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·T ↑2 → T",
  "hold": "T",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "centre-spin",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=NKjBRJyMyxM",
    "title": "Bogdan Albu, lesson 22"
   },
   {
    "url": "https://www.youtube.com/watch?v=ScDYVPBSdbA",
    "title": "Bogdan Albu, lesson 24"
   }
  ]
 },
 {
  "no": 85,
  "id": "catch-two",
  "code": "T7",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Two-hand catch",
   "de": "Fangen mit zwei Händen"
  },
  "aka": [
   "Lesson 23 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Throw slower and flat, look for the corners.",
   "de": "Langsamer und flach werfen, die Ecken suchen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ flat, slow → CC",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "REGRIP"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=6X056ifCDrY",
    "title": "Bogdan Albu, lesson 23"
   }
  ]
 },
 {
  "no": 86,
  "id": "catch-twist",
  "code": "T8",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Wrist-twist catch and matched catch",
   "de": "Fangen mit Handgelenkdrehung"
  },
  "aka": [
   "Lesson 39 and 44 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Move the hand with the towel before closing. Or let it run on and take the short edge inside. Sets up the under-arm throw.",
   "de": "Die Hand kurz mit dem Tuch mitführen, dann schließen. Oder weiterlaufen lassen und die kurze Kante nach innen nehmen. Bereitet den Wurf unter dem Arm vor."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ → Q, wrist twist",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=kmrGzP8_tjo",
    "title": "Bogdan Albu, lesson 39"
   },
   {
    "url": "https://www.youtube.com/watch?v=LFw4cEOpGVc",
    "title": "Bogdan Albu, lesson 44"
   }
  ]
 },
 {
  "no": 87,
  "id": "throw-shoulder",
  "code": "T9",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Over-the-shoulder throw from behind",
   "de": "Wurf über die Schulter von hinten"
  },
  "aka": [
   "Lesson 31 and 48 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Both hands hold until release; one keeps the shape, one throws. Towel taut before the throw. From the corners, let the left hand go half a second before the right.",
   "de": "Beide Hände halten bis zum Loslassen; eine hält die Form, eine wirft. Tuch vor dem Wurf gespannt. An den Ecken gehalten: links eine halbe Sekunde vor rechts loslassen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·CC ↑ over the shoulder",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-2to1",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=B1vwqG5q_NQ",
    "title": "Bogdan Albu, lesson 31"
   },
   {
    "url": "https://www.youtube.com/watch?v=HknAYG8a4TE",
    "title": "Bogdan Albu, lesson 48"
   }
  ]
 },
 {
  "no": 88,
  "id": "throw-two",
  "code": "T10",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Two-hand throw",
   "de": "Zweihand-Wurf"
  },
  "aka": [
   "Lesson 35 and 52 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Flies flat and parallel to the body. After the catch the towel must go on at the same speed in the same direction.",
   "de": "Fliegt flach und parallel zum Körper. Nach dem Fangen läuft das Tuch im selben Tempo in dieselbe Richtung weiter."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·CC ↑ flat → other hand",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-2to1",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=mR6WOFyyh0g",
    "title": "Bogdan Albu, lesson 35"
   },
   {
    "url": "https://www.youtube.com/watch?v=ySos0jXGG-w",
    "title": "Bogdan Albu, lesson 52"
   }
  ]
 },
 {
  "no": 89,
  "id": "boomerang",
  "code": "T11",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Boomerang",
   "de": "Bumerang"
  },
  "aka": [
   "Lesson 36 and 53 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "A wrist throw behind the back, tilted slightly upward. It arcs around the body and comes back in front.",
   "de": "Ein Wurf aus dem Handgelenk hinter dem Rücken, leicht nach oben gekippt. Er fliegt im Bogen um den Körper und kommt vorn zurück."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q ↑ tilted, wrist flick → front",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=HVm5VUr1Nu0",
    "title": "Bogdan Albu, lesson 36"
   },
   {
    "url": "https://www.youtube.com/watch?v=uL4TzDcc_Bo",
    "title": "Bogdan Albu, lesson 53"
   }
  ]
 },
 {
  "no": 90,
  "id": "throw-underarm",
  "code": "T12",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Under-arm throw",
   "de": "Wurf unter dem Arm"
  },
  "aka": [
   "Lesson 40 and 41 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Works only when the towel is already moving the right way. A whip-like flick and pull back. The two-hand version is easier.",
   "de": "Geht nur, wenn das Tuch schon richtig in Bewegung ist. Ein peitschenartiges Schnippen und Zurückziehen. Die Zweihand-Version ist leichter."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q or CC ↑ under the arm",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "catch-twist",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=wPXTkilyOko",
    "title": "Bogdan Albu, lesson 40"
   },
   {
    "url": "https://www.youtube.com/watch?v=yuchGWQsu1o",
    "title": "Bogdan Albu, lesson 41"
   }
  ]
 },
 {
  "no": 91,
  "id": "throw-behind",
  "code": "T13",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Behind-the-back throw, front catch",
   "de": "Wurf hinter dem Rücken, vorn fangen"
  },
  "aka": [
   "Lesson 43 and 49 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "One rotation, throw on the second from the wrist, turn quickly, catch. Later without looking.",
   "de": "Eine Drehung, bei der zweiten aus dem Handgelenk werfen, schnell umdrehen, fangen. Später ohne Hinsehen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·Q ↑ behind → front",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "boomerang",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=pzMyQeT8f2w",
    "title": "Bogdan Albu, lesson 43"
   },
   {
    "url": "https://www.youtube.com/watch?v=ChTfybLia1g",
    "title": "Bogdan Albu, lesson 49"
   }
  ]
 },
 {
  "no": 92,
  "id": "throw-pirouette",
  "code": "T14",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw, body turn, catch",
   "de": "Wurf, Körperdrehung, Fangen"
  },
  "aka": [
   "Lesson 50 and 52 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Throw so it comes back exactly to the hand, turn, catch. Shift your weight against the turn.",
   "de": "So werfen, dass es genau zur Hand zurückkommt, drehen, fangen. Das Gewicht gegen die Drehung verlagern."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑2 + body turn",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=vYsXbn3fRUg",
    "title": "Bogdan Albu, lesson 50"
   },
   {
    "url": "https://www.youtube.com/watch?v=ySos0jXGG-w",
    "title": "Bogdan Albu, lesson 52"
   }
  ]
 },
 {
  "no": 93,
  "id": "throw-leg",
  "code": "T15",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Under-the-leg catches and throws",
   "de": "Fangen und Werfen unter dem Bein"
  },
  "aka": [
   "Lesson 51, 62 and 63 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Throw high: many turns give time to judge, and a bad one is simply caught the normal way. A small dip before the leg lift keeps the body moving.",
   "de": "Hoch werfen: viele Drehungen geben Zeit, und ein schlechter Wurf wird einfach normal gefangen. Ein kleines Absenken vor dem Beinheben hält den Körper in Bewegung."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ → under the leg",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "throw-pizza",
   "op": "TURN"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=7ifvlGY8x4I",
    "title": "Bogdan Albu, lesson 51"
   },
   {
    "url": "https://www.youtube.com/watch?v=iMGeK-chuvc",
    "title": "Bogdan Albu, lesson 62"
   },
   {
    "url": "https://www.youtube.com/watch?v=E5XtdA7gtf4",
    "title": "Bogdan Albu, lesson 63"
   }
  ]
 },
 {
  "no": 94,
  "id": "throw-plate",
  "code": "T16",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Serving-a-plate throw",
   "de": "Tablett-Wurf"
  },
  "aka": [
   "Lesson 55 (no name) (Bogdan, after a Japanese sauna master)"
  ],
  "desc": {
   "en": "The boomerang with the torso turned and the face kept forward.",
   "de": "Der Bumerang mit gedrehtem Rumpf und Blick nach vorn. Nach einem japanischen Saunameister."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ with a torso twist, face forward",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "boomerang",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=8BYcB7meJsE",
    "title": "Bogdan Albu, lesson 55"
   }
  ]
 },
 {
  "no": 95,
  "id": "throw-tangled",
  "code": "T17",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Throw from a tangled towel",
   "de": "Wurf aus dem verhedderten Tuch"
  },
  "aka": [
   "Lesson 68, 69 and 73 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "Even tangled, the towel opens in flight if it is tensed just before the release.",
   "de": "Auch verheddert öffnet sich das Tuch im Flug, wenn es direkt vor dem Loslassen gespannt wird."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "in or out, then ↑ behind the back",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "in-out",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=eHGJH1sVXlA",
    "title": "Bogdan Albu, lesson 68"
   },
   {
    "url": "https://www.youtube.com/watch?v=rwWlbOnymtA",
    "title": "Bogdan Albu, lesson 69"
   },
   {
    "url": "https://www.youtube.com/watch?v=-lAOF23-B2U",
    "title": "Bogdan Albu, lesson 73"
   }
  ]
 },
 {
  "no": 96,
  "id": "throw-six",
  "code": "T18",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Six-count spin into a throw",
   "de": "Sechser-Drehung in den Wurf"
  },
  "aka": [
   "Lesson 74 (no name) (Bogdan)"
  ],
  "desc": {
   "en": "A chain of rotations from the double eight ending in a one-hand throw. Hand about 30 cm in from the edge.",
   "de": "Eine Kette von Drehungen aus der Doppelacht, am Ende ein Einhand-Wurf. Hand etwa 30 cm von der Kante."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "∞ ×6 → ↑",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "double-spin",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=iseRhhNXreE",
    "title": "Bogdan Albu, lesson 74"
   }
  ]
 },
 {
  "no": 97,
  "id": "throw-partner",
  "code": "T19",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Partner throws",
   "de": "Partnerwürfe"
  },
  "aka": [
   "Lesson 54 and 56 to 58 (no name) (Bogdan)",
   "裏筋投げ (Urasuji throw) (Japan)"
  ],
  "desc": {
   "en": "Flat flies far, tilted comes back. Eye contact before the move, no visible preparation. The towel tells you when to let go.",
   "de": "Flach fliegt weit, gekippt kommt zurück. Blickkontakt vor der Bewegung, kein sichtbares Ausholen. Das Tuch sagt, wann man loslässt."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ flat → partner",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "boomerang",
   "op": "PLANE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=sjwMUCLzaCc",
    "title": "Bogdan Albu, lesson 54"
   },
   {
    "url": "https://www.youtube.com/watch?v=60GkoORMRsI",
    "title": "Bogdan Albu, lesson 56"
   },
   {
    "url": "https://www.youtube.com/watch?v=4tfmbu8JT7M",
    "title": "Bogdan Albu, lesson 57"
   },
   {
    "url": "https://www.youtube.com/watch?v=-9pjDMAftzg",
    "title": "Bogdan Albu, lesson 58"
   },
   {
    "url": "https://www.youtube.com/watch?v=gTryAwrchco",
    "title": "AUFGUSS Now #24"
   }
  ]
 },
 {
  "no": 98,
  "id": "throw-lucas",
  "code": "T20",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Reverse-angel throw",
   "de": "Wurf aus dem umgekehrten Engel"
  },
  "aka": [
   "逆エンジェル投げ, Lucas throw (Japan)"
  ],
  "desc": {
   "en": "Named after a visiting Aufgussmeister. Used on musical accents or as a pass.",
   "de": "Benannt nach einem Gast-Aufgussmeister. Auf Akzente der Musik oder als Pass."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ cut diagonally out of the arc",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "name",
  "from": {
   "id": "throw-partner",
   "op": "SCALE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=gTryAwrchco",
    "title": "AUFGUSS Now #24"
   }
  ]
 },
 {
  "no": 99,
  "id": "throw-athena",
  "code": "T21",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Athena",
   "de": "Athena"
  },
  "aka": [
   "アテナ (no fixed name) (Japan)"
  ],
  "desc": {
   "en": "Pushed up with the other hand at the moment of entering the pizza. Risky; used once as a highlight.",
   "de": "Im Moment des Einstiegs in die Pizza mit der anderen Hand hochgedrückt. Riskant; einmal als Höhepunkt."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ at the entry into the pizza",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "name",
  "from": {
   "id": "throw-pizza",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=gTryAwrchco",
    "title": "AUFGUSS Now #24"
   }
  ]
 },
 {
  "no": 100,
  "id": "glitch",
  "code": "T22",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 2,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "The Glitch",
   "de": "Der Glitch"
  },
  "aka": [
   "The Glitch (Bogdan (his own))"
  ],
  "desc": {
   "en": "Both hands let go on the way up of a parachute and catch again, as if never released. There is one right spot to let go.",
   "de": "Beide Hände lassen im Aufsteigen eines Fallschirms los und fangen wieder, als wäre nie losgelassen worden. Es gibt genau eine richtige Stelle zum Loslassen."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "O·CC → ↑ → CC, mid-stroke",
  "hold": "CC",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "half-glitch",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=1p45bM-uark",
    "title": "Bogdan Albu, lesson 65"
   }
  ]
 },
 {
  "no": 101,
  "id": "pickup",
  "code": "T23",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Pick-up into a wrist throw",
   "de": "Aufnehmen in den Handgelenkwurf"
  },
  "aka": [
   "Pick-up into Wrist Throw Behind the Back (Bogdan)"
  ],
  "desc": {
   "en": "Straight from the folded towel on the stove. A session opener.",
   "de": "Direkt vom gefalteten Tuch am Ofen. Ein Auftakt für die Runde."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "stove → ↑",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "boomerang",
   "op": "SEQ"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=6jZYhD3Ow9k",
    "title": "Bogdan Albu, lesson 71"
   }
  ]
 },
 {
  "no": 102,
  "id": "party",
  "code": "T24",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Gestures during the flight",
   "de": "Gesten während des Flugs"
  },
  "aka": [
   "party tricks (Bogdan)"
  ],
  "desc": {
   "en": "Check your watch, clap, or point at a guest while the towel is in the air. Lands about two times in ten, he says.",
   "de": "Auf die Uhr schauen, klatschen oder auf einen Gast zeigen, während das Tuch in der Luft ist. Klappt bei ihm etwa zwei von zehn Mal."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "↑ + gesture, no look",
  "hold": "Q",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "boomerang",
   "op": "ACCENT"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=lUPeYgNJAbA",
    "title": "Bogdan Albu, lesson 59"
   },
   {
    "url": "https://www.youtube.com/watch?v=1yMEPQDU3qA",
    "title": "Bogdan Albu, lesson 60"
   },
   {
    "url": "https://www.youtube.com/watch?v=QDAQcMuAAwY",
    "title": "Bogdan Albu, lesson 61"
   }
  ]
 },
 {
  "no": 103,
  "id": "throw-catch",
  "code": "T25",
  "level": 2,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "described",
  "name": {
   "en": "Straight-up throw from the upright circle",
   "de": "Wurf gerade nach oben"
  },
  "aka": [
   "Handtuch geworfen (Visar B)",
   "Throw and catch (app)"
  ],
  "desc": {
   "en": "Easy throws: from two hands to one, from one hand to the other. Dropping the towel costs points at championships.",
   "de": "Einfache Würfe: von zwei Händen in eine, von einer Hand in die andere. Ein fallendes Tuch kostet bei Meisterschaften Punkte."
  },
  "use": {
   "en": "Show effect early in the infusion, while it's not too hot yet.",
   "de": "Show-Effekt früh im Aufguss, solange es noch nicht zu heiß ist."
  },
  "related": [
   "Color guard tosses",
   "Ribbon échappé",
   "Frisbee",
   "Juggling"
  ],
  "formal": "H·C ○S → ↑ → C",
  "hold": "C",
  "rule": "release",
  "state": "air",
  "source": "sourced",
  "from": {
   "id": "circles",
   "op": "RELEASE"
  },
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=AFK72PbLQPU",
    "title": "Visar B, Show 29: Handtuch geworfen (towel thrown)"
   }
  ]
 },
 {
  "no": 104,
  "id": "flips",
  "code": "T26",
  "level": 3,
  "family": "flight",
  "tool": "towel",
  "hands": 1,
  "towels": 1,
  "air": 1,
  "heat": 1,
  "show": 3,
  "phase": [
   "distribute"
  ],
  "status": "named",
  "name": {
   "en": "Flips",
   "de": "Flips"
  },
  "aka": [
   "Flips (app, Nordic tier list)"
  ],
  "desc": {
   "en": "A name from a tier list.",
   "de": "Ein Name aus einer Rangliste."
  },
  "use": {
   "en": "Throw and catch. Held as: flight.",
   "de": "Werfen und Fangen. Griff: Flug."
  },
  "related": [],
  "formal": "?",
  "hold": "C",
  "rule": "release",
  "state": "air",
  "source": "none",
  "from": null,
  "videos": [
   {
    "url": "https://www.youtube.com/watch?v=9PxUf3MQp_g",
    "title": "The Dirty copter (+ tier list)"
   },
   {
    "url": "https://www.youtube.com/watch?v=HN63qiPv45o",
    "title": "Show Aufguss: advanced techniques"
   }
  ]
 }
];
