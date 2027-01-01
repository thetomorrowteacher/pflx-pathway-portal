/* Made by scripts/modules/build.mjs. Edit scripts/modules/courses instead. */
window.COURSE={
 "pw": "3D Modeler",
 "id": "3d-asd-map",
 "t": "ASD 3D Map",
 "lead": "Build your school in 3D so new students never get lost.",
 "ic": "map",
 "badge": "Master Collaborator",
 "tab": "3d",
 "save": "world",
 "noun": "3D map",
 "make": "You build a 3D map of your school with {n} or more labeled places.",
 "eg": "A new student can find the library before the first day.",
 "parts": {
  "n": "6 parts of a map",
  "i": [
   [
    "ruler",
    "Scale",
    "A small step here is a big step there",
    "How big is 1 block?",
    [
     "1 meter",
     "2 meters",
     "5 meters"
    ]
   ],
   [
    "navigation",
    "You are here",
    "The place where people start",
    "Where do people start?",
    [
     "The main gate",
     "The front desk",
     "The bus stop"
    ]
   ],
   [
    "tag",
    "Label",
    "The name of a place",
    "Which places need a name?",
    [
     "Library, gym, office",
     "All classrooms",
     "The quiet places"
    ]
   ],
   [
    "landmark",
    "Landmark",
    "A thing everyone knows",
    "What does everyone know?",
    [
     "The big tree",
     "The flag",
     "The field"
    ]
   ],
   [
    "route",
    "Route",
    "The way from A to B",
    "Which way is most important?",
    [
     "Gate to office",
     "Class to lunch",
     "To the safe place outside"
    ]
   ],
   [
    "accessibility",
    "Access",
    "A way for everyone, also with wheels",
    "Where are the ramps and lifts?",
    [
     "At the gate",
     "Next to the stairs",
     "I will find out"
    ]
   ]
  ]
 },
 "sk": [
  "Walk the school. Draw it from above.",
  "Count your steps. Write them down.",
  "Mark the start and 3 landmarks."
 ],
 "order": [
  "Make a map",
  [
   [
    "footprints",
    "Walk and measure"
   ],
   [
    "pencil",
    "Draw it from above"
   ],
   [
    "box",
    "Build the big blocks"
   ],
   [
    "tag",
    "Add labels"
   ],
   [
    "users",
    "Test it with a new person"
   ]
  ]
 ],
 "spot": [
  [
   "The gym is smaller than a classroom on your map.",
   [
    "Check the scale",
    "Add a door",
    "Paint it"
   ]
  ],
  [
   "You want to show the door codes on the map.",
   [
    "Never. Keep it private",
    "Yes, in big letters",
    "Yes, but small"
   ]
  ],
  [
   "A student with a wheelchair uses your map.",
   [
    "Show the ramps and lifts",
    "Show only stairs",
    "Tell them to ask"
   ]
  ],
  [
   "The new student looks at your map. They ask: where am I?",
   [
    "Add “You are here”",
    "Add more rooms",
    "Make it bigger"
   ]
  ]
 ],
 "quiz": [
  [
   "Scale tells you…",
   [
    "How big it is in real life",
    "The color",
    "Who made it"
   ]
  ],
  [
   "A landmark is…",
   [
    "Something easy to see and remember",
    "A secret room",
    "A small label"
   ]
  ],
  [
   "What must you leave out?",
   [
    "Codes, cameras and private rooms",
    "The library",
    "The field"
   ]
  ],
  [
   "Who is the best tester?",
   [
    "A person who is new here",
    "You",
    "Nobody"
   ]
  ]
 ],
 "nx": [
  "new3d",
  [
   "world",
   "Build the big blocks",
   "No details yet.",
   [
    "Tap <b>Cube</b>. Make one block for each building.",
    "Use <b>Scale</b>. Check your numbers.",
    "Use <b>Duplicate</b> for rooms that look the same."
   ]
  ],
  [
   "world",
   "Add paths and places outside",
   "Show how people move.",
   [
    "Open <b>Assets</b>. Tap <b>Structure</b>. Add <b>Floor Panel</b>, <b>Stairs</b> and <b>Ramp</b>.",
    "Tap <b>Nature</b>. Add trees.",
    "Add your landmarks."
   ]
  ],
  [
   "world",
   "Name the places",
   "Short labels. Big letters.",
   [
    "Tap <b>Sign</b>. Write the name.",
    "Label {n} or more places.",
    "Add “You are here”."
   ]
  ],
  "walk3d",
  "view3d"
 ],
 "n": [
  5,
  10,
  18
 ],
 "pro": [
  "{n} or more labeled places.",
  "The sizes match the real school.",
  "A route for wheels, with no stairs.",
  "A tour: 3 saved views or a guide who moves.",
  "No private or safety information.",
  "A flat plan that matches the 3D map."
 ],
 "up": [
  "plan2d",
  "array",
  "prefab"
 ],
 "upq": [
  [
   "A plan from above helps people see…",
   [
    "How rooms connect",
    "What music plays",
    "Who is absent"
   ]
  ]
 ],
 "vid": "model",
 "apps": [
  "tinkercad",
  "sketchup"
 ],
 "test": "Give them one place to find. Say nothing. Time them.",
 "crit": [
  "My map has the right sizes, labels and landmarks.",
  "A new person can use it to find a place."
 ]
};
