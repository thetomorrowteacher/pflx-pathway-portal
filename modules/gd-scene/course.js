/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-scene",
 "t": "Game Scene in 8 Steps",
 "lead": "Start with plain blocks. Add one thing at a time. End with a scene that feels real.",
 "ic": "layers",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "game scene",
 "make": "You build a game scene with {n} or more of the 8 steps.",
 "eg": "A mail courier flies a paper kite down a rainy market street.",
 "layers": [
  "Big simple shapes. You can test your idea fast.",
  "The flags and the kite’s tail move in the wind.",
  "Simple rules add windows, lamps and balconies. You do not place each one.",
  "The blocks turn into a person. The joints bend.",
  "Paper, stone, metal and skin now look different.",
  "It is night. Windows, signs and lamps glow.",
  "The air looks thick. Far things fade.",
  "Hundreds of drops fall. Rings show on the ground.",
  "The wet street works like a mirror."
 ],
 "parts": {
  "n": "8 steps of a game scene",
  "i": [
   [
    "wind",
    "Cloth simulation",
    "Cloth moves in the wind",
    "What will the wind move?",
    [
     "A flag",
     "A curtain",
     "A tent roof"
    ]
   ],
   [
    "grid-3x3",
    "Procedural geometry",
    "Rules make many shapes for you",
    "What do you need many of?",
    [
     "Windows",
     "Trees",
     "Rocks"
    ]
   ],
   [
    "person-standing",
    "Rigged character",
    "A body with joints that bend",
    "Who is in your scene?",
    [
     "A courier",
     "A robot",
     "A scientist"
    ]
   ],
   [
    "paintbrush",
    "PBR materials",
    "Surfaces act like real ones: shiny or rough",
    "What is your main surface?",
    [
     "Old stone",
     "Shiny metal",
     "Wood"
    ]
   ],
   [
    "lightbulb",
    "Emissive maps",
    "Some parts glow",
    "What glows?",
    [
     "Windows",
     "A sign",
     "A crystal"
    ]
   ],
   [
    "cloud-fog",
    "Volumetric fog",
    "Air that you can see",
    "What is the air like?",
    [
     "Thick blue fog",
     "Light gold dust",
     "Clear"
    ]
   ],
   [
    "cloud-rain",
    "Rain particles",
    "Many tiny drops that fall",
    "What falls or flies?",
    [
     "Rain",
     "Snow",
     "Sparks"
    ]
   ],
   [
    "droplets",
    "Planar reflections",
    "A flat floor that works like a mirror",
    "Where do we see a reflection?",
    [
     "A wet street",
     "A lake",
     "A shiny floor"
    ]
   ]
  ]
 },
 "match": 6,
 "sk": [
  "Draw your scene with boxes only.",
  "Draw who is in it.",
  "Mark what moves, what glows and what shines."
 ],
 "order": [
  "Build a scene, step by step",
  [
   [
    "box",
    "Plain blocks"
   ],
   [
    "grid-3x3",
    "Add detail"
   ],
   [
    "person-standing",
    "Add the character"
   ],
   [
    "paintbrush",
    "Add materials"
   ],
   [
    "cloud-rain",
    "Add light and weather"
   ]
  ]
 ],
 "spot": [
  [
   "Your flag is stiff like wood.",
   [
    "Use cloth and add wind",
    "Make it bigger",
    "Paint it red"
   ]
  ],
  [
   "You need 60 windows.",
   [
    "Use a rule to make copies",
    "Place each one by hand",
    "Use 2 windows"
   ]
  ],
  [
   "Metal and wood look the same.",
   [
    "Change shine and roughness",
    "Add more light only",
    "Add a sound"
   ]
  ],
  [
   "The scene runs slowly on a phone.",
   [
    "Use fewer drops and copies",
    "Add more fog and rain",
    "Make the map bigger"
   ]
  ]
 ],
 "quiz": [
  [
   "Procedural geometry means…",
   [
    "Rules make the shapes",
    "You draw every shape by hand",
    "A photo of a shape"
   ]
  ],
  [
   "A rigged character has…",
   [
    "Joints that bend",
    "Only one block",
    "No arms"
   ]
  ],
  [
   "An emissive map shows…",
   [
    "Which parts glow",
    "Where players walk",
    "How loud it is"
   ]
  ],
  [
   "Why start with plain blocks?",
   [
    "You can test your idea fast",
    "Blocks look the best",
    "It is a rule in every game"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "scene0",
   "Start with plain blocks",
   "No color yet. Just big shapes.",
   [
    "Tap <b>Cube</b>. Use <b>Scale</b> to make a flat floor.",
    "Add 4 or more big cubes around it.",
    "Is there space in the middle for your character?"
   ]
  ],
  [
   "scene1",
   "Step 1: Cloth",
   "Cloth moves. Blocks do not.",
   [
    "Open <b>Assets</b>. Tap <b>Props</b>. Add <b>Cloth</b>.",
    "On the side, find <b>Simulation</b>. Open <b>Held by</b>. Pick how it hangs.",
    "Move <b>Wind</b>. Stop when it looks right."
   ]
  ],
  [
   "scene2",
   "Step 2: Shapes from rules",
   "Make many things from one.",
   [
    "Tap a shape. On the side, open <b>Add a modifier…</b>",
    "Pick <b>Array</b> for a row. Pick <b>Scatter</b> to sprinkle copies.",
    "Change <b>Copies</b> or <b>How many</b>."
   ]
  ],
  [
   "scene3",
   "Step 3: Your character",
   "Joints make it feel alive.",
   [
    "Open <b>Assets</b>. Tap <b>Characters</b>. Add one.",
    "Open <b>Animate</b>. Find <b>Add behaviour</b>. Pick walk, wave or dance.",
    "Turn on <b>Live preview</b>."
   ]
  ],
  [
   "scene4",
   "Step 4: Materials",
   "Rough or shiny? Light shows it.",
   [
    "Tap a part. On the side, find <b>Material</b>.",
    "Move <b>Metalness</b> and <b>Roughness</b>.",
    "Try 3 parts: stone, metal and paper."
   ]
  ],
  [
   "scene5",
   "Step 5: Glow",
   "Glowing parts pull the eye.",
   [
    "Open <b>World</b>. Pick <b>neon</b>. Now it is night.",
    "Tap a window or a sign. Pick a <b>Glow colour</b>.",
    "Move <b>Glow</b> up a little. Too much looks white."
   ]
  ],
  [
   "scene6",
   "Step 6: Fog",
   "Fog makes a place feel deep.",
   [
    "Open <b>World</b>. Move <b>Fog</b> a little.",
    "Can you still see your character? Good.",
    "Far things should fade."
   ]
  ],
  [
   "scene7",
   "Step 7: Rain",
   "Many small drops. One big mood.",
   [
    "Open <b>Assets</b>. Tap <b>Props</b>. Add <b>Particle emitter</b>. Move it up high.",
    "Find <b>Look</b>. Pick <b>Liquid (fountain)</b>. Tap <b>Rotate</b>. Turn it upside down.",
    "Tap <b>Duplicate</b> to make more rain. Want snow? Pick <b>Snow</b>."
   ]
  ],
  [
   "scene8",
   "Step 8: Reflections",
   "A wet floor shines.",
   [
    "Tap your floor. Move <b>Metalness</b> up. Move <b>Roughness</b> down to 0.",
    "Open <b>World</b>. Move <b>Reflections</b> up.",
    "Your floor shows the light. Pro apps can show the whole street."
   ]
  ],
  "view3d"
 ],
 "n": [
  4,
  6,
  8
 ],
 "pro": [
  "{n} steps in one scene. You pick the place and the character.",
  "One picture of the plain blocks. One of the finished scene.",
  "3 or more materials that look different.",
  "It still runs well on a school laptop.",
  "Try one step in Unreal, Unity or Blender. Write what was different."
 ],
 "vid": "model",
 "apps": [
  "unreal",
  "blender",
  "unity"
 ],
 "test": "Show the blocks first. Then show your scene. Ask: what changed the mood the most?",
 "crit": [
  "My scene uses the steps I planned, and they fit together.",
  "Light, materials and weather give the scene one clear mood."
 ]
};
