/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-home",
 "t": "Home Designer",
 "lead": "Design a 3D home that fits the person who lives there.",
 "ic": "house",
 "badge": "Innovative Creator",
 "tab": "3d",
 "save": "world",
 "noun": "home",
 "make": "You design a home with {n} or more rooms.",
 "eg": "A safe, quiet home for a person who lost theirs.",
 "parts": {
  "n": "6 parts of a good home",
  "i": [
   [
    "layout-grid",
    "Floor plan",
    "The home from above",
    "Which room is in the middle?",
    [
     "The kitchen",
     "The living room",
     "A garden"
    ]
   ],
   [
    "footprints",
    "Flow",
    "How people walk from room to room",
    "What is the main path?",
    [
     "Door to kitchen",
     "Door to living room",
     "Around the garden"
    ]
   ],
   [
    "sun",
    "Light",
    "Sun by day, lamps by night",
    "Where does the sun come in?",
    [
     "The kitchen",
     "The bedroom",
     "Everywhere"
    ]
   ],
   [
    "armchair",
    "Furniture",
    "Things for sitting, sleeping, working",
    "What do they need most?",
    [
     "A big table",
     "A quiet desk",
     "A soft sofa"
    ]
   ],
   [
    "palette",
    "Mood",
    "How the home feels",
    "How does it feel?",
    [
     "Calm",
     "Happy",
     "Strong"
    ]
   ],
   [
    "accessibility",
    "For everyone",
    "Easy to use for old, young and wheels",
    "What makes it easy to use?",
    [
     "Wide doors",
     "No steps",
     "Low shelves"
    ]
   ]
  ]
 },
 "sk": [
  "Draw the rooms from above.",
  "Mark the doors and windows.",
  "Draw the main path with a line."
 ],
 "order": [
  "Design a home",
  [
   [
    "heart",
    "Learn who lives there"
   ],
   [
    "layout-grid",
    "Draw the floor plan"
   ],
   [
    "brick-wall",
    "Build the walls"
   ],
   [
    "armchair",
    "Add furniture"
   ],
   [
    "sun",
    "Add light and color"
   ]
  ]
 ],
 "spot": [
  [
   "You must walk through the bathroom to reach the kitchen.",
   [
    "Change the floor plan",
    "Add a sign",
    "Use nice tiles"
   ]
  ],
  [
   "The sofa blocks the door.",
   [
    "Move it",
    "Paint it",
    "Add one more"
   ]
  ],
  [
   "Your client uses a wheelchair.",
   [
    "Wide doors and a ramp",
    "Stairs with a light",
    "A high shelf"
   ]
  ],
  [
   "The desk is in the darkest corner.",
   [
    "Put it by a window",
    "Put it in the hall",
    "Leave it"
   ]
  ]
 ],
 "quiz": [
  [
   "A floor plan shows the home…",
   [
    "From above",
    "From the street",
    "At night"
   ]
  ],
  [
   "Flow is about…",
   [
    "How people move",
    "Water",
    "Money"
   ]
  ],
  [
   "Who do you design for?",
   [
    "The person who lives there",
    "Yourself only",
    "The builder"
   ]
  ],
  [
   "Which makes a small room feel bigger?",
   [
    "Light colors and a clear path",
    "Dark walls and many chairs",
    "A bigger bed"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the rooms",
   "Walls first.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>. Use <b>Wall</b> and <b>Doorway</b>.",
    "Add a <b>Window Wall</b> for the sun.",
    "Build {n} or more rooms."
   ]
  ],
  [
   "world",
   "Add furniture",
   "Only what they need.",
   [
    "Open <b>Assets</b>. Tap <b>Furniture</b>.",
    "Add a <b>Sofa</b>, a <b>Desk</b> or a <b>Round Table</b>.",
    "Leave space to walk."
   ]
  ],
  [
   "world",
   "Make one thing yourself",
   "Design it for your client.",
   [
    "Use <b>Cube</b>, <b>Sphere</b> and <b>Cylinder</b>.",
    "Build a chair, a bed or a shelf.",
    "Tap <b>Group</b>."
   ]
  ],
  "mat",
  "light3d",
  "walk3d"
 ],
 "n": [
  2,
  4,
  6
 ],
 "pro": [
  "{n} or more rooms with a clear flow.",
  "3 pieces of furniture you made yourself.",
  "Light and color that fit the mood.",
  "Someone in a wheelchair can use it.",
  "A flat plan with room sizes."
 ],
 "up": [
  "plan2d",
  "mlab",
  "soft"
 ],
 "bridge": [
  "SketchUp",
  [
   [
    "layers",
    "Prefab",
    "Component",
    "Change one copy. All copies change."
   ],
   [
    "box",
    "Group",
    "Group",
    "Many parts become one. Same name!"
   ],
   [
    "ruler",
    "Measure a distance",
    "Tape Measure",
    "It tells you how long something is."
   ],
   [
    "palette",
    "Materials",
    "Paint Bucket",
    "It puts color, wood or brick on a part."
   ],
   [
    "camera",
    "Saved view",
    "Scene",
    "A view you can go back to."
   ]
  ]
 ],
 "upq": [
  [
   "Why draw a flat plan first?",
   [
    "To check room sizes early",
    "To pick a song",
    "To hide mistakes"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "sketchup",
  "tinkercad",
  "blender"
 ],
 "test": "Let them walk through it. Then ask: who lives here?",
 "crit": [
  "My home fits the person who lives there.",
  "People can walk through every room with ease."
 ],
 "deck": {
  "title": "dk-3d-home",
  "dept": "dk-3d-dept",
  "deptName": "The Third Dimension",
  "bg": "dk-3d-grid"
 }
};
