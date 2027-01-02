/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "Game Designer",
 "id": "gd-unreal",
 "t": "Unreal Engine",
 "lead": "Build a world that looks like a movie in Unreal Engine.",
 "ic": "mountain",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "game world",
 "make": "You build a game world in Unreal Engine with {n} or more places to discover.",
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
 "own": [
  {
   "n": "Unreal Engine",
   "btn": "Get Unreal Engine",
   "url": "https://www.unrealengine.com/download",
   "need": "It needs a strong computer with a good graphics card. It does not run on a Chromebook or an iPad. No computer? Ask your host.",
   "tut": [
    "unreal"
   ],
   "map": [
    "1.9fr 1fr",
    "\"bar bar\" \"view list\" \"view look\" \"files files\"",
    {
     "bar": "Toolbar: modes, add, Play",
     "view": "Viewport",
     "list": "Outliner",
     "look": "Details",
     "files": "Content Drawer"
    }
   ]
  }
 ],
 "setup": [
  "Put the Epic Games Launcher and Unreal Engine 5 on each computer. It is a very big download.",
  "Epic recommends 32 GB of memory and a graphics card with 8 GB for Unreal Engine 5. Try one computer first.",
  "Each student needs an Epic account. Check the age rules for accounts first.",
  "Students can work in pairs if only some computers are strong enough."
 ],
 "nx": [
  [
   "",
   "Open Unreal Engine",
   "You make your world here.",
   [
    "Open the <b>Epic Games Launcher</b>. Tap <b>Launch</b>.",
    "Tap <b>Games</b>. Pick <b>Third Person</b>.",
    "Write a name with no spaces. Tap <b>Create</b>. Wait. The first time is slow."
   ]
  ],
  [
   [
    "view",
    "bar"
   ],
   "Walk around",
   "Play first. Then build.",
   [
    "Tap <b>Play</b>. Walk with W A S D. Jump with Space. Press Esc to stop.",
    "Now fly: hold the right mouse button. Use W A S D.",
    "Tap a wall. See its name in <b>Outliner</b>. See its settings in <b>Details</b>."
   ]
  ],
  [
   "view",
   "Start your own world",
   "A clean, empty place.",
   [
    "Open <b>File</b>. Tap <b>New Level</b>. Pick <b>Basic</b>.",
    "Press Ctrl + S. Name it MyWorld.",
    "Tap <b>Play</b>. Can you walk? If not, add a <b>Player Start</b> from the add button."
   ]
  ],
  [
   [
    "bar",
    "view"
   ],
   "Shape the land",
   "Big shapes first.",
   [
    "Open the mode menu (it says <b>Selection</b>). Tap <b>Landscape</b>. Tap <b>Create</b>.",
    "Pick <b>Sculpt</b>. Drag on the land to make hills. Hold Shift to go down.",
    "Leave a flat path. Then go back to <b>Selection</b>."
   ]
  ],
  [
   [
    "bar",
    "view"
   ],
   "Add places to discover",
   "Each one has a small story.",
   [
    "Tap the add button (a box with +). Tap <b>Shapes</b>. Add cubes, cones and cylinders.",
    "Press W to move, E to turn, R to change the size.",
    "Build {n} or more places. Ask: what happened here?"
   ]
  ],
  [
   [
    "list",
    "look"
   ],
   "Set the light",
   "Light tells the story.",
   [
    "Tap <b>DirectionalLight</b> in <b>Outliner</b>. This is the sun.",
    "Press E. Turn it. Low sun makes long shadows.",
    "In <b>Details</b>, change <b>Light Color</b> and <b>Intensity</b>."
   ]
  ],
  [
   [
    "list",
    "look"
   ],
   "Add fog",
   "Fog makes a place feel deep.",
   [
    "Tap <b>ExponentialHeightFog</b> in <b>Outliner</b>. Not there? Add it from <b>Visual Effects</b>.",
    "In <b>Details</b>, move <b>Fog Density</b> a little.",
    "Tap <b>Volumetric Fog</b>. Look at the light now."
   ]
  ],
  [
   "files",
   "Save your world",
   "Keep it safe. You need it at the end.",
   [
    "Open <b>File</b>. Tap <b>Save All</b>.",
    "Take a screenshot of your best view. Put it in your Google Drive.",
    "Use the same computer next time. Your world is saved on it."
   ]
  ]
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
  "2 materials you made.",
  "A Blueprint: something reacts when you come close.",
  "You can say what each box in your Blueprint does."
 ],
 "up": [
  [
   "files",
   "Make a material",
   "Stone, metal, glass: you choose.",
   [
    "Open <b>Content Drawer</b>. Tap the right mouse button. Tap <b>Material</b>. Name it. Open it.",
    "Hold 3 and tap the empty space. Pick a color. Connect it to <b>Base Color</b>.",
    "Tap <b>Save</b>. Drag your material onto an object."
   ]
  ],
  [
   "files",
   "A light that wakes up: make it",
   "Your first Blueprint.",
   [
    "In <b>Content Drawer</b>, tap the right mouse button. <b>Blueprint Class</b>. <b>Actor</b>. Name it WakeLight. Open it.",
    "Tap <b>Add</b>. Add a <b>Point Light</b>. Add a <b>Box Collision</b>. Make the box big.",
    "Tap <b>Point Light</b>. In <b>Details</b>, turn off <b>Visible</b>."
   ]
  ],
  [
   "look",
   "A light that wakes up: code it",
   "Connect the boxes.",
   [
    "Tap <b>Box</b>. In <b>Details</b>, find <b>On Component Begin Overlap</b>. Tap +.",
    "Drag <b>Point Light</b> into the graph. Pull a line from it. Write <b>Set Visibility</b>. Tick <b>New Visibility</b>.",
    "Connect the white arrows. Tap <b>Compile</b>. Save. Drag WakeLight into your world. Tap <b>Play</b>."
   ]
  ]
 ],
 "upq": [
  [
   "In Unreal, a light, a rock and a camera are all…",
   [
    "Actors",
    "Songs",
    "Maps"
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
