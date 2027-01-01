/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-unreal",
 "t": "Unreal Engine",
 "lead": "Build a world that looks like a movie. Then meet Unreal Engine.",
 "ic": "mountain",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "game world",
 "make": "You build a game world with {n} or more places to discover.",
 "eg": "A quiet valley where the trees glow when you come close.",
 "parts": {
  "n": "6 parts of world building",
  "i": [
   [
    "mountain",
    "Landscape",
    "The shape of the land",
    "What is the land like?",
    [
     "High mountains",
     "Flat ice",
     "Deep valleys"
    ]
   ],
   [
    "sun",
    "Lighting",
    "Light that tells a story",
    "What time is it?",
    [
     "Sunrise",
     "Night",
     "A storm"
    ]
   ],
   [
    "cloud-fog",
    "Atmosphere",
    "Fog, dust, color in the air",
    "What is in the air?",
    [
     "Blue fog",
     "Gold dust",
     "Smoke"
    ]
   ],
   [
    "landmark",
    "Focal point",
    "The place your eye goes first",
    "Where do we look first?",
    [
     "A tower",
     "A giant tree",
     "A light"
    ]
   ],
   [
    "book-open",
    "Environment story",
    "The place tells what happened",
    "What happened here?",
    [
     "People left fast",
     "A party",
     "A flood"
    ]
   ],
   [
    "git-branch",
    "Blueprint",
    "Code with boxes and lines, in Unreal",
    "What should react?",
    [
     "A door",
     "A light",
     "A bridge"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the land with one line.",
  "Draw the focal point.",
  "Draw what is close and what is far."
 ],
 "order": [
  "Build a world",
  [
   [
    "mountain",
    "Shape the land"
   ],
   [
    "landmark",
    "Place the focal point"
   ],
   [
    "route",
    "Make a path to it"
   ],
   [
    "sun",
    "Set the light"
   ],
   [
    "book-open",
    "Add small story things"
   ]
  ]
 ],
 "spot": [
  [
   "The world is pretty. Players do not know where to go.",
   [
    "Add a focal point and a path",
    "Add more rocks",
    "Make it darker"
   ]
  ],
  [
   "You want to tell us a family lived here.",
   [
    "Put toys and cups in the house",
    "Write a long text",
    "Add music only"
   ]
  ],
  [
   "Everything is bright. It is a horror story.",
   [
    "Turn down the light. Add fog",
    "Add flowers",
    "Make it bigger"
   ]
  ],
  [
   "It runs very slowly.",
   [
    "Use fewer parts",
    "Add more light",
    "Add more trees"
   ]
  ]
 ],
 "quiz": [
  [
   "A focal point is…",
   [
    "Where the eye goes first",
    "The end of the map",
    "A camera button"
   ]
  ],
  [
   "Fog can make a place feel…",
   [
    "Deep and mysterious",
    "Smaller and flat",
    "Loud"
   ]
  ],
  [
   "In Unreal, Blueprints are…",
   [
    "Code with boxes and lines",
    "Blue paper",
    "Houses"
   ]
  ],
  [
   "Environment story means…",
   [
    "The place tells us what happened",
    "A person tells us",
    "There is no story"
   ]
  ]
 ],
 "nx": [
  "new3d",
  "scene3d",
  [
   "world",
   "Shape the land",
   "Big shapes first.",
   [
    "Open <b>Assets</b>. Tap <b>Nature</b>. Add <b>Rock</b> parts. Make them huge with <b>Scale</b>.",
    "Add a <b>Pond</b> or a <b>Crater</b>.",
    "Leave space for a path."
   ]
  ],
  [
   "world",
   "Add places to discover",
   "Each one has a small story.",
   [
    "Build {n} or more places.",
    "Use parts from <b>Props</b> and <b>Structure</b>.",
    "Ask: what happened here?"
   ]
  ],
  "mood3d",
  "light3d",
  "blocks",
  "walk3d",
  "view3d"
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more places, each with a story.",
  "One focal point you can see from the start.",
  "Light and fog that fit the mood.",
  "2 things that react when you come close.",
  "2 materials you made in the Material Lab.",
  "You also watch the Unreal tutorial and write 3 new words."
 ],
 "up": [
  "mlab",
  "door",
  "objb"
 ],
 "bridge": [
  "Unreal Engine",
  [
   [
    "box",
    "Object",
    "Actor",
    "Everything in the world is one."
   ],
   [
    "list-tree",
    "Scene list",
    "Outliner",
    "A list of everything in the world."
   ],
   [
    "sliders-horizontal",
    "Inspector",
    "Details",
    "You change the settings here."
   ],
   [
    "blocks",
    "Blocks",
    "Blueprint",
    "You connect boxes to make code."
   ],
   [
    "palette",
    "Material Lab",
    "Material Editor",
    "You connect boxes to make a surface."
   ],
   [
    "sun",
    "Sun",
    "Directional Light",
    "Light from far away, like the sun."
   ]
  ]
 ],
 "upq": [
  [
   "In Unreal, Blueprints are like…",
   [
    "Blocks",
    "Trees",
    "Photos"
   ]
  ],
  [
   "A material makes a surface look like…",
   [
    "Stone, metal or wood",
    "A sound",
    "A score"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "unreal",
  "blender",
  "unity"
 ],
 "test": "Let them explore for 2 minutes. Then ask: what happened here?",
 "crit": [
  "My world has a clear mood and a focal point.",
  "The place tells a story without words."
 ]
};
